"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { DECKING_GALLERY } from "@/data/projects";

export function DeckingSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: "prev" | "next") => {
    if (!scrollRef.current) return;
    const distance = Math.max(320, scrollRef.current.clientWidth * 0.6);
    scrollRef.current.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-24 sm:py-32 lg:py-36 bg-ivory text-espresso overflow-hidden border-b border-espresso/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-[0.24em] uppercase text-walnut mb-4">
              Premium Decking
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.04] text-espresso">
              Every Step, Beautifully Crafted.
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollByCard("prev")}
                aria-label="Scroll gallery left"
                className="w-11 h-11 border border-espresso/25 flex items-center justify-center text-espresso hover:bg-espresso hover:text-ivory transition-colors"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard("next")}
                aria-label="Scroll gallery right"
                className="w-11 h-11 border border-espresso/25 flex items-center justify-center text-espresso hover:bg-espresso hover:text-ivory transition-colors"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Gallery */}
      <div
        ref={scrollRef}
        className="flex gap-5 sm:gap-7 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 sm:px-8 lg:px-12 pb-4"
      >
        {DECKING_GALLERY.map((item, idx) => (
          <figure
            key={item.title}
            className={`group shrink-0 snap-start ${
              idx % 2 === 0
                ? "w-[82vw] sm:w-[60vw] lg:w-[46vw]"
                : "w-[78vw] sm:w-[50vw] lg:w-[34vw]"
            }`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso/5">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 85vw, 46vw"
                className="object-cover arch-image-zoom"
              />
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-espresso/10 pt-3">
              <div>
                <p className="font-serif text-xl text-espresso">{item.title}</p>
                <p className="text-xs sm:text-sm text-espresso/65 mt-1">
                  {item.caption}
                </p>
              </div>
              <span className="text-[11px] tracking-[0.18em] text-walnut shrink-0">
                0{idx + 1}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Footer Links */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 mt-12 flex flex-wrap items-center gap-8">
        <Link
          href="/decking"
          className="group inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-espresso border-b border-espresso pb-2 hover:text-walnut hover:border-walnut transition-colors"
        >
          <span>Explore Outdoor Decking</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
        </Link>
        <Link
          href="/sayruo/decking"
          className="group inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-walnut border-b border-walnut/50 pb-2 hover:text-espresso hover:border-espresso transition-colors"
        >
          <span>SAYRUO Composite Decking</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  );
}
