"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import {
  SAYRUO_COLLECTIONS,
  SAYRUO_FINISHES,
  SAYRUO_META,
  SAYRUO_STANDARDS,
} from "@/data/sayruoCatalog";

export function SayruoShowroomSection() {
  const [activeFinishIdx, setActiveFinishIdx] = useState(0);
  const finish = SAYRUO_FINISHES[activeFinishIdx] || SAYRUO_FINISHES[0];

  return (
    <section
      id="sayruo-showroom"
      aria-label="SAYRUO Outdoor Collection"
      className="relative z-20 w-full py-14 sm:py-24 lg:py-36 bg-[#EAD9C2]/45 text-[#352219] border-t border-[#352219]/12 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Showroom Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end pb-10 sm:pb-16 border-b border-[#352219]/12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-4 sm:mb-5">
              <span className="text-[11px] tracking-[0.26em] uppercase text-[#79502D] font-medium">
                The Outdoor Collection
              </span>
              <span className="w-12 h-px bg-[#A77B48]/70" />
            </div>

            <h2 className="font-serif text-[clamp(2.8rem,6.5vw,5.8rem)] font-light leading-[0.95] tracking-[0.04em] text-[#352219]">
              {SAYRUO_META.brand}
            </h2>
            <p className="font-serif italic text-xl sm:text-3xl text-[#79502D] mt-2">
              {SAYRUO_META.tagline}
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#352219]/80 leading-relaxed">
              Wood-plastic composite profiles for contemporary outdoor
              architecture — decking, wall cladding, fencing and WPC tubes.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[11px] tracking-[0.18em] uppercase text-[#79502D]">
              <span>{SAYRUO_META.origin}</span>
              <span>UAE Stockist — {SAYRUO_META.stockist}</span>
            </div>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <Link
                href="/sayruo"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#352219] text-[#F8EFE2] text-xs tracking-[0.18em] uppercase hover:bg-[#79502D] transition-colors"
              >
                <span>Explore Collection</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <a
                href={SAYRUO_META.catalogPdf}
                download="SAYRUO-Catalogue.pdf"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-[#352219]/35 text-[#352219] text-xs tracking-[0.18em] uppercase hover:bg-[#F8EFE2] transition-colors"
              >
                <Download className="w-4 h-4" strokeWidth={1.5} />
                <span>Download Catalogue</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4 Main Product Collections (Decking most prominent; 2-col on mobile) */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-12 gap-x-3.5 gap-y-8 sm:gap-8 lg:gap-10">
          {SAYRUO_COLLECTIONS.map((col, idx) => (
            <Link
              key={col.slug}
              href={`/sayruo/${col.slug}`}
              className={`group flex flex-col ${
                idx === 0 ? "col-span-2 lg:col-span-6" : "col-span-1 lg:col-span-2"
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[#EAD9C2] ${
                  idx === 0 ? "aspect-[16/10]" : "aspect-[4/3] lg:aspect-[3/4]"
                }`}
              >
                <img
                  src={col.image}
                  alt={col.imageAlt}
                  loading={idx === 0 ? "eager" : "lazy"}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="pt-3 sm:pt-4 pb-2 border-b border-[#352219]/15 flex items-baseline justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[9px] sm:text-[10px] tracking-[0.18em] text-[#A77B48] block mb-0.5 sm:mb-1 truncate">
                    {col.number} · {col.profileCount} Profiles
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-light text-[#352219] group-hover:text-[#79502D] transition-colors truncate">
                    {col.title}
                  </h3>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#79502D] shrink-0"
                  strokeWidth={1.4}
                />
              </div>
              <p className="mt-2 text-[11px] sm:text-xs text-[#352219]/70 leading-relaxed line-clamp-2 sm:line-clamp-none">
                {col.subtitle}
              </p>
            </Link>
          ))}
        </div>

        {/* Finish Samples + Standards */}
        {finish && (
          <div className="mt-16 pt-12 border-t border-[#352219]/12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#79502D] mb-2">
                Extracted Finish Samples (p. 13)
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#352219]">
                Surface Textures
              </h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {SAYRUO_FINISHES.map((f, idx) => (
                  <button
                    key={f.image}
                    type="button"
                    onClick={() => setActiveFinishIdx(idx)}
                    className={`px-5 py-2.5 text-xs tracking-[0.16em] uppercase border transition-colors ${
                      idx === activeFinishIdx
                        ? "bg-[#352219] text-[#F8EFE2] border-[#352219]"
                        : "bg-transparent text-[#352219] border-[#352219]/25 hover:border-[#79502D]"
                    }`}
                  >
                    {idx === 0 ? "Wood grain" : idx === 1 ? "Fine brushed" : `Sample ${idx + 1}`}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-xs text-[#352219]/65">
                Confirm finish availability per profile with REDFORT.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7 relative aspect-[16/10] w-full overflow-hidden bg-white border border-[#352219]/12">
                <img
                  key={finish.image}
                  src={finish.image}
                  alt={`SAYRUO finish sample ${activeFinishIdx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-5 space-y-4">
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#79502D]">
                  Standards &amp; Assurance (p. 04)
                </p>
                <p className="text-xs text-[#352219]/75 leading-relaxed">
                  {SAYRUO_STANDARDS.management.join(" · ")} /{" "}
                  {SAYRUO_STANDARDS.sourcing.join(" · ")} /{" "}
                  {SAYRUO_STANDARDS.testing.join(" · ")}
                </p>
                <p className="text-[11px] text-[#352219]/65 leading-relaxed pt-3 border-t border-[#352219]/12">
                  {SAYRUO_META.warrantyNote}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
