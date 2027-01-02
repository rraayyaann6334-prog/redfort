"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * SECTION 1 — Signature Luxury REDFORT Logo Introduction
 *
 * - Warm ivory (#F4F0E7) canvas with subtle drifting pergola & palm-leaf sunlight shadows
 * - Centre-outward animated clip reveal on REDFORT (scale 1.06 -> 1.0)
 * - Delayed refined fade on WOODWORKS (~1.6s total entrance)
 * - Ultra-subtle desktop cursor parallax on background shadows only (disabled on mobile)
 * - Smooth rAF scroll-linked scale-down and fade into Section 2
 * - Zero buttons, extra text, particles, glow, or scroll locking
 */
export function LogoIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shadowLayerRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const redfortRef = useRef<SVGTextElement>(null);
  const woodworksRef = useRef<SVGTextElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const shadowLayer = shadowLayerRef.current;
    const logoWrap = logoWrapRef.current;
    const redfortEl = redfortRef.current;
    const woodworksEl = woodworksRef.current;
    if (!section || !logoWrap) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    let tl: gsap.core.Timeline | null = null;
    let driftTween: gsap.core.Tween | null = null;

    if (!prefersReduced && redfortEl && woodworksEl) {
      gsap.set(redfortEl, {
        clipPath: "inset(0% 50% 0% 50%)",
        scale: 1.06,
        transformOrigin: "50% 50%",
      });
      gsap.set(woodworksEl, {
        autoAlpha: 0,
        y: 10,
      });

      tl = gsap.timeline({ delay: 0.1 });
      tl.to(redfortEl, {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        duration: 1.25,
        ease: "power3.out",
      }).to(
        woodworksEl,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power2.out",
        },
        0.58
      );

      // Slow natural sunlight drift on pergola & palm shadows
      if (shadowLayer) {
        driftTween = gsap.to(shadowLayer, {
          xPercent: 2.2,
          yPercent: 1.4,
          duration: 16,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }
    }

    if (prefersReduced) {
      return () => {
        tl?.kill();
        driftTween?.kill();
      };
    }

    // Subtle desktop-only cursor parallax on shadow layer
    const onPointerMove = (e: MouseEvent) => {
      if (!shadowLayer || !isFinePointer) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * -18;
      const ny = (e.clientY / window.innerHeight - 0.5) * -12;
      gsap.to(shadowLayer, {
        x: nx,
        y: ny,
        duration: 1.6,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    if (isFinePointer) {
      window.addEventListener("mousemove", onPointerMove, { passive: true });
    }

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const rect = section.getBoundingClientRect();
      const h = rect.height || window.innerHeight || 1;
      const progress = Math.max(0, Math.min(1, -rect.top / (h * 0.85)));
      const scale = 1 - progress * 0.14;
      const opacity = 1 - progress * 0.94;
      logoWrap.style.transform = `translate3d(0, ${progress * 26}px, 0) scale(${scale})`;
      logoWrap.style.opacity = String(opacity);
      if (shadowLayer) {
        shadowLayer.style.opacity = String(Math.max(0, 1 - progress * 1.15));
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      tl?.kill();
      driftTween?.kill();
      if (isFinePointer) {
        window.removeEventListener("mousemove", onPointerMove);
      }
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-hero-track="true"
      aria-label="REDFORT Woodworks"
      className="relative z-10 w-full h-screen h-[100dvh] min-h-screen min-h-[100dvh] m-0 p-0 bg-[#F4F0E7] flex items-center justify-center overflow-hidden"
    >
      {/* Subtle architectural pergola & date palm leaf sunlight shadows */}
      <div
        ref={shadowLayerRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute -inset-12 will-change-transform"
        style={{
          backgroundImage: [
            // Soft diagonal pergola beam shadows
            "linear-gradient(122deg, rgba(53,34,25,0.045) 0%, rgba(53,34,25,0.045) 6%, rgba(53,34,25,0) 6.5%, rgba(53,34,25,0) 18%, rgba(53,34,25,0.035) 18.5%, rgba(53,34,25,0.035) 23%, rgba(53,34,25,0) 23.5%, rgba(53,34,25,0) 42%, rgba(53,34,25,0.03) 42.5%, rgba(53,34,25,0.03) 47%, rgba(53,34,25,0) 47.5%)",
            // Gentle palm-frond elliptical shadows top-right & bottom-left
            "radial-gradient(ellipse 46% 14% at 88% 12%, rgba(53,34,25,0.055) 0%, rgba(53,34,25,0) 70%)",
            "radial-gradient(ellipse 38% 12% at 78% 22%, rgba(53,34,25,0.04) 0%, rgba(53,34,25,0) 72%)",
            "radial-gradient(ellipse 42% 13% at 14% 88%, rgba(53,34,25,0.045) 0%, rgba(53,34,25,0) 72%)",
            "radial-gradient(ellipse 28% 10% at 24% 78%, rgba(53,34,25,0.03) 0%, rgba(53,34,25,0) 70%)",
          ].join(", "),
        }}
      />

      {/* Exact REDFORT WOODWORKS Wordmark */}
      <div
        ref={logoWrapRef}
        className="relative z-10 w-[88vw] max-w-[1160px] flex items-center justify-center will-change-[transform,opacity]"
      >
        <svg
          viewBox="0 0 650 180"
          role="img"
          aria-label="REDFORT WOODWORKS"
          className="block w-full h-auto select-none pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <text
            ref={redfortRef}
            x="325"
            y="105"
            fontFamily="Times New Roman, serif"
            fontSize="94"
            letterSpacing="4"
            textAnchor="middle"
            fill="#211F1B"
          >
            REDFORT
          </text>
          <text
            ref={woodworksRef}
            x="325"
            y="142"
            fontFamily="Arial, sans-serif"
            fontSize="17"
            letterSpacing="8"
            textAnchor="middle"
            fill="#211F1B"
          >
            WOODWORKS
          </text>
        </svg>
      </div>
    </section>
  );
}
