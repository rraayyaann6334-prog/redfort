"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".intro-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".intro-image-frame", {
        clipPath: "inset(8% 0% 0% 0%)",
        scale: 1.04,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".intro-image-frame",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 py-24 sm:py-32 lg:py-40 bg-ivory text-espresso border-b border-espresso/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 lg:pr-8">
            <p className="intro-reveal text-[11px] tracking-[0.24em] uppercase text-walnut mb-5">
              Philosophy &amp; Practice
            </p>
            <h2 className="intro-reveal font-serif text-4xl sm:text-5xl lg:text-[4.1rem] font-light leading-[1.03] tracking-tight text-espresso">
              Architecture Inspired by Nature.
            </h2>
            <div className="intro-reveal w-16 h-px bg-walnut/50 my-8" />
            <p className="intro-reveal text-base sm:text-lg text-espresso/78 leading-relaxed max-w-xl">
              Redfort brings together heritage timber craftsmanship and modern
              outdoor material systems. From curved woven pavilions and
              traditional coastal pergolas to expansive decking and SAYRUO
              composite surfaces, every structure is shaped to belong naturally
              to its environment.
            </p>
            <p className="intro-reveal mt-5 text-sm sm:text-base text-espresso/65 leading-relaxed max-w-xl">
              Serving hospitality destinations, architects, developers,
              commercial spaces, and private residences across the United Arab
              Emirates.
            </p>
            <div className="intro-reveal mt-10">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-espresso border-b border-espresso pb-2 hover:text-walnut hover:border-walnut transition-colors"
              >
                <span>About Redfort</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </div>

          {/* Asymmetric Project Photograph */}
          <div className="lg:col-span-6">
            <div className="intro-image-frame relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden bg-espresso/5">
              <Image
                src="/images/intro-dining-pavilion.webp"
                alt="Beachfront hospitality dining pavilion with draped fabric ceiling and woven pendant lights"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-[11px] tracking-[0.16em] uppercase text-espresso/50">
              Beachfront Hospitality Pavilion — Draped Shade &amp; Timber Decking
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
