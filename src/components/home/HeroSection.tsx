"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 180;
const DESKTOP_DIR = "/frames/villa-v4";
const MOBILE_DIR = "/frames/villa-mobile";

/**
 * Dual-Orientation HTML5 Canvas WebP Image-Sequence Hero.
 *
 * - Landscape (desktop / laptop): `/frames/villa-v4/` (16:9, untouched)
 * - Portrait (mobile):            `/frames/villa-mobile/` (dedicated 9:16 video)
 * - Loads ONLY the sequence needed for the current device orientation
 * - Single clean full-screen `object-cover` layer — zero duplicate logo or cropping
 * - Async `img.decode()` eliminates synchronous main-thread decode jank
 * - Single GSAP ScrollTrigger feeding a self-stopping rAF lerp loop (0% CPU when settled)
 */
export function HeroSection() {
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const finalImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    if (!track || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isPortraitDevice = window.innerWidth < window.innerHeight;
    const isMobile = window.innerWidth < 768;
    const baseDir = isPortraitDevice ? MOBILE_DIR : DESKTOP_DIR;
    const framePath = (index: number) =>
      `${baseDir}/frame_${String(index + 1).padStart(3, "0")}.webp`;
    const finalSrc = `${baseDir}/final-1080p.webp`;

    // Point the final 1080p overlay to the exact matching orientation asset
    if (finalImgRef.current) {
      finalImgRef.current.src = finalSrc;
    }

    const frames: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);
    const loaded: boolean[] = new Array(TOTAL_FRAMES).fill(false);

    let isDisposed = false;
    let currentProgress = 0;
    let targetProgress = 0;
    let lastDrawnIndex = -1;
    let rafId: number | null = null;
    let st: ScrollTrigger | null = null;

    // Pure single-layer cover-fit draw for both native 16:9 desktop and 9:16 mobile
    const drawImageCover = (img: HTMLImageElement) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!cw || !ch || !iw || !ih) return;

      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.drawImage(img, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
    };

    const findNearestLoaded = (desired: number): number => {
      if (loaded[desired]) return desired;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        if (desired - offset >= 0 && loaded[desired - offset]) {
          return desired - offset;
        }
        if (desired + offset < TOTAL_FRAMES && loaded[desired + offset]) {
          return desired + offset;
        }
      }
      return -1;
    };

    const renderFrame = (index: number) => {
      const resolved = findNearestLoaded(index);
      if (resolved === -1) return;
      const img = frames[resolved];
      if (!img || resolved === lastDrawnIndex) return;
      drawImageCover(img);
      lastDrawnIndex = resolved;
    };

    const resizeCanvas = () => {
      const mobileNow = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, mobileNow ? 1.5 : 2);
      const rect = canvas.parentElement?.getBoundingClientRect();
      const w = rect?.width || window.innerWidth;
      const h = rect?.height || window.innerHeight;
      const nextW = Math.round(w * dpr);
      const nextH = Math.round(h * dpr);
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
        lastDrawnIndex = -1;
        const desired = Math.round(currentProgress * (TOTAL_FRAMES - 1));
        renderFrame(desired);
      }
    };

    const tick = () => {
      if (isDisposed) return;

      const diff = targetProgress - currentProgress;
      currentProgress += diff * (isMobile ? 0.22 : 0.16);

      if (Math.abs(diff) < 0.0005) {
        currentProgress = targetProgress;
        rafId = null;
      } else {
        rafId = requestAnimationFrame(tick);
      }

      const desiredIndex = Math.max(
        0,
        Math.min(TOTAL_FRAMES - 1, Math.round(currentProgress * (TOTAL_FRAMES - 1)))
      );
      renderFrame(desiredIndex);

      const finalImg = finalImgRef.current;
      if (finalImg) {
        finalImg.style.opacity = currentProgress >= 0.992 ? "1" : "0";
      }
    };

    const scheduleTick = () => {
      if (rafId === null && !isDisposed) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const loadSingleFrame = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        if (isDisposed || loaded[index]) {
          resolve();
          return;
        }
        const img = new window.Image();
        img.decoding = "async";
        img.src = framePath(index);

        const markReady = () => {
          if (isDisposed) {
            resolve();
            return;
          }
          frames[index] = img;
          loaded[index] = true;

          const desired = Math.round(currentProgress * (TOTAL_FRAMES - 1));
          if (
            index === 0 ||
            lastDrawnIndex === -1 ||
            Math.abs(index - desired) < Math.abs(lastDrawnIndex - desired)
          ) {
            lastDrawnIndex = -1;
            renderFrame(desired);
          }
          resolve();
        };

        img.onload = () => {
          if (typeof img.decode === "function") {
            img.decode().then(markReady).catch(markReady);
          } else {
            markReady();
          }
        };
        img.onerror = () => resolve();
      });
    };

    const preloadSequence = async () => {
      await loadSingleFrame(0);
      if (isDisposed || prefersReduced) return;

      const queue: number[] = [];
      const seen = new Set<number>([0]);

      for (let i = 6; i < TOTAL_FRAMES; i += 6) {
        queue.push(i);
        seen.add(i);
      }
      if (!seen.has(TOTAL_FRAMES - 1)) {
        queue.push(TOTAL_FRAMES - 1);
        seen.add(TOTAL_FRAMES - 1);
      }
      for (let i = 1; i < TOTAL_FRAMES; i++) {
        if (!seen.has(i)) queue.push(i);
      }

      const concurrency = isMobile ? 6 : 10;
      let cursor = 0;
      const worker = async () => {
        while (!isDisposed && cursor < queue.length) {
          const nextIndex = queue[cursor++];
          await loadSingleFrame(nextIndex);
        }
      };
      await Promise.all(Array.from({ length: concurrency }, worker));
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.addEventListener("orientationchange", resizeCanvas, { passive: true });

    preloadSequence();

    if (!prefersReduced) {
      st = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          targetProgress = self.progress;
          scheduleTick();
        },
      });
    }

    return () => {
      isDisposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (st) st.kill();
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("orientationchange", resizeCanvas);
    };
  }, []);

  return (
    <section
      ref={trackRef}
      data-hero-track="true"
      aria-label="REDFORT Beachfront Villa Cinematic Showcase"
      className="relative z-10 w-full m-0 p-0 h-[340vh] h-[340dvh] sm:h-[420vh] sm:h-[420dvh] lg:h-[500vh] lg:h-[500dvh] motion-reduce:h-screen motion-reduce:h-[100dvh] bg-espresso"
    >
      <div className="sticky top-0 left-0 right-0 m-0 p-0 w-full h-screen h-[100dvh] min-h-screen min-h-[100dvh] overflow-hidden bg-espresso will-change-transform">
        <canvas
          ref={canvasRef}
          className="block w-full h-full object-cover object-center select-none pointer-events-none will-change-transform [transform:translateZ(0)]"
        />
        <img
          ref={finalImgRef}
          alt=""
          aria-hidden="true"
          decoding="async"
          loading="eager"
          style={{ opacity: 0 }}
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none transition-opacity duration-200 ease-out"
        />
      </div>
    </section>
  );
}
