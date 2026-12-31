"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 180;
const FRAME_PATH = (index: number) =>
  `/frames/villa/frame_${String(index + 1).padStart(3, "0")}.webp`;

/**
 * High-performance HTML5 Canvas WebP Image-Sequence Hero.
 *
 * Replaces random-access MP4 video seeking with progressive GPU-composited
 * frame rendering for instant, stutter-free forward and reverse scrubbing.
 *
 * - Dedicated 500svh document-flow track with sticky 100svh viewport
 * - Single GSAP ScrollTrigger feeding a self-stopping lerp rAF loop
 * - Zero React re-renders during scroll, 0% CPU when settled
 * - Progressive priority preloading (frame 0 -> keyframes -> fill in batches of 6)
 */
export function HeroSection() {
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    if (!track || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const frames: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);
    const loaded: boolean[] = new Array(TOTAL_FRAMES).fill(false);

    let isDisposed = false;
    let currentProgress = 0;
    let targetProgress = 0;
    let lastDrawnIndex = -1;
    let rafId: number | null = null;
    let st: ScrollTrigger | null = null;

    // Cover-fit image draw matching CSS `object-cover object-center`
    const drawImageCover = (img: HTMLImageElement) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!cw || !ch || !iw || !ih) return;

      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;

      ctx.drawImage(img, dx, dy, dw, dh);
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
      if (!img) return;
      if (resolved === lastDrawnIndex) return;
      drawImageCover(img);
      lastDrawnIndex = resolved;
    };

    const isMobile = window.innerWidth < 768;
    const resizeCanvas = () => {
      const mobileNow = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, mobileNow ? 1.5 : 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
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
      // Slightly snappier response on touch devices; smooth cinematic settling on desktop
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
        img.src = FRAME_PATH(index);
        img.onload = () => {
          if (isDisposed) {
            resolve();
            return;
          }
          frames[index] = img;
          loaded[index] = true;

          // If this is the first frame or closer to current desired frame, redraw immediately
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
        img.onerror = () => resolve();
      });
    };

    const preloadSequence = async () => {
      // 1. Prioritize frame 0 for immediate visual display
      await loadSingleFrame(0);
      if (isDisposed || prefersReduced) return;

      // 2. Build priority order: every 6th keyframe first, then fill gaps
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

      // 3. Load progressively in controlled HTTP/2 concurrent batches
      const concurrency = isMobile ? 8 : 12;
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
      className="relative z-10 w-full h-[340svh] sm:h-[420svh] lg:h-[500svh] motion-reduce:h-[100svh] bg-espresso"
    >
      <div className="sticky top-0 left-0 w-full h-[100svh] overflow-hidden bg-espresso">
        <canvas
          ref={canvasRef}
          className="block w-full h-full object-cover select-none pointer-events-none"
        />
      </div>
    </section>
  );
}
