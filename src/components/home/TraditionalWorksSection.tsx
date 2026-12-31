"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    number: "01",
    title: "Architectural Forms",
    description:
      "Pergolas, woven pavilions, and coastal shade structures shaped with honest proportions that respond to sun, wind, and horizon.",
    image: "/images/traditional-pergola-dusk.webp",
    alt: "Illuminated traditional pergola pavilion photographed at dusk with rope-bound columns",
    caption: "Traditional Pergola Pavilion — Dusk Elevation",
  },
  {
    number: "02",
    title: "Traditional Craftsmanship",
    description:
      "Hand-layered natural roofing, exposed rough-hewn timber framing, and rope-bound column joints executed with enduring attention to detail.",
    image: "/images/traditional-roof-detail.webp",
    alt: "Underside view of woven traditional timber roofing and coastal lookout columns",
    caption: "Woven Roof Underside & Timber Column Framing",
  },
  {
    number: "03",
    title: "Timeless Outdoor Spaces",
    description:
      "Shaded retreats and waterfront gathering places built to age gracefully alongside the sea, sand, and natural landscape.",
    image: "/images/traditional-mangrove-pergola.webp",
    alt: "Coastal timber pergola with rope-bound columns overlooking mangroves and sea",
    caption: "Coastal Mangrove Lookout Pergola",
  },
];

export function TraditionalWorksSection() {
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: pinSectionRef.current,
        start: "top top",
        end: "+=220%",
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => {
          const idx = Math.min(
            CHAPTERS.length - 1,
            Math.floor(self.progress * CHAPTERS.length)
          );
          setActiveIndex(idx);
        },
      });
    }, pinSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative z-20 bg-espresso text-ivory">
      {/* Desktop Pinned Storytelling Experience */}
      <div
        ref={pinSectionRef}
        className="hidden lg:flex min-h-screen w-full items-center"
      >
        <div className="mx-auto max-w-[1440px] w-full px-12 py-16 grid grid-cols-12 gap-14 items-center">
          {/* Left Narrative */}
          <div className="col-span-5 flex flex-col justify-between h-[560px]">
            <div>
              <p className="text-[11px] tracking-[0.24em] uppercase text-sand mb-4">
                Traditional Works
              </p>
              <h2 className="font-serif text-5xl xl:text-6xl font-light leading-[1.04] text-ivory">
                The Art of Traditional Craftsmanship.
              </h2>
            </div>

            <div className="space-y-7 my-8">
              {CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={chapter.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left pl-5 border-l transition-all duration-500 ${
                      isActive
                        ? "border-sand opacity-100"
                        : "border-ivory/20 opacity-45 hover:opacity-75"
                    }`}
                  >
                    <p className="text-[11px] tracking-[0.22em] uppercase text-sand mb-1.5">
                      {chapter.number} — {chapter.title}
                    </p>
                    <p className="text-sm text-ivory/80 leading-relaxed max-w-md">
                      {chapter.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div>
              <Link
                href="/traditional-works"
                className="group inline-flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-ivory border-b border-sand pb-2 hover:text-sand transition-colors"
              >
                <span>Explore Traditional Works</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </div>

          {/* Right Transitioning Image Frame */}
          <div className="col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso-light">
              {CHAPTERS.map((chapter, idx) => (
                <div
                  key={chapter.number}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                    idx === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={chapter.image}
                    alt={chapter.alt}
                    fill
                    sizes="60vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-ivory/55">
              <span>{CHAPTERS[activeIndex].caption}</span>
              <span>
                {CHAPTERS[activeIndex].number} / 0{CHAPTERS.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Lightweight Vertical Storytelling */}
      <div className="lg:hidden px-5 sm:px-8 py-20 sm:py-24">
        <p className="text-[11px] tracking-[0.24em] uppercase text-sand mb-4">
          Traditional Works
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl font-light leading-[1.05] text-ivory mb-12">
          The Art of Traditional Craftsmanship.
        </h2>

        <div className="space-y-14">
          {CHAPTERS.map((chapter) => (
            <article key={chapter.number} className="space-y-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso-light">
                <Image
                  src={chapter.image}
                  alt={chapter.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-[11px] tracking-[0.22em] uppercase text-sand mb-2">
                  {chapter.number} — {chapter.title}
                </p>
                <p className="text-sm sm:text-base text-ivory/80 leading-relaxed">
                  {chapter.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <Link
            href="/traditional-works"
            className="inline-flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-ivory border-b border-sand pb-2"
          >
            <span>Explore Traditional Works</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
