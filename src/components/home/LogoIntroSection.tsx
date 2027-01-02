"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * SECTION 1 — Full-Screen REDFORT Logo Introduction
 *
 * Luxury brand entrance (~1.85s) using the exact supplied REDFORT WOODWORKS
 * SVG wordmark: bottom-to-top clip reveal on REDFORT (scale 1.06 -> 1.0),
 * followed by a gentle upward fade on WOODWORKS, plus scroll-linked settle
 * into Section 2.
 */
export function LogoIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const redfortRef = useRef<SVGTextElement>(null);
  const woodworksRef = useRef<SVGTextElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const logoWrap = logoWrapRef.current;
    const redfortEl = redfortRef.current;
    const woodworksEl = woodworksRef.current;
    if (!section || !logoWrap) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let tl: gsap.core.Timeline | null = null;

    if (!prefersReduced && redfortEl && woodworksEl) {
      gsap.set(redfortEl, {
        clipPath: "inset(100% 0% 0% 0%)",
        scale: 1.06,
        transformOrigin: "50% 50%",
      });
      gsap.set(woodworksEl, {
        autoAlpha: 0,
        y: 12,
      });

      tl = gsap.timeline({ delay: 0.12 });
      tl.to(redfortEl, {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        duration: 1.15,
        ease: "power3.out",
      }).to(
        woodworksEl,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power2.out",
        },
        0.55
      );
    }

    if (prefersReduced) {
      return () => {
        tl?.kill();
      };
    }

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const rect = section.getBoundingClientRect();
      const h = rect.height || window.innerHeight || 1;
      const progress = Math.max(0, Math.min(1, -rect.top / (h * 0.85)));
      const scale = 1 - progress * 0.14;
      const opacity = 1 - progress * 0.92;
      logoWrap.style.transform = `translate3d(0, ${progress * 28}px, 0) scale(${scale})`;
      logoWrap.style.opacity = String(opacity);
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
      <div
        ref={logoWrapRef}
        className="w-[88vw] max-w-[1160px] flex items-center justify-center will-change-[transform,opacity]"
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
