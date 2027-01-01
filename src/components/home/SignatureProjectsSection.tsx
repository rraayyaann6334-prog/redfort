"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SIGNATURE_CATEGORIES, SignatureCategory } from "@/data/signatureProjects";

export function SignatureProjectsSection() {
  const renderCard = (
    cat: SignatureCategory,
    aspectClass: string,
    colClass: string
  ) => {
    return (
      <Link
        key={cat.slug}
        href={`/projects/${cat.slug}`}
        className={`group relative z-10 ${colClass} flex flex-col opacity-100 cursor-pointer active:scale-[0.99] transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#79502D]`}
      >
        <div
          className={`relative ${aspectClass} w-full overflow-hidden bg-[#EAD9C2]`}
        >
          <img
            src={cat.coverImage}
            alt={cat.coverAlt}
            loading={cat.featured ? "eager" : "lazy"}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#352219]/0 transition-colors duration-500 group-hover:bg-[#352219]/10"
          />
        </div>

        <div className="pt-5 pb-3 border-b border-[#352219]/15 flex items-end justify-between gap-4 relative">
          <div>
            <p className="text-[11px] tracking-[0.22em] text-[#A77B48] mb-1.5">
              {cat.number}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] font-light text-[#352219] leading-tight group-hover:text-[#79502D] transition-colors">
              {cat.title}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-[#79502D] shrink-0">
            <span className="hidden sm:inline">Explore Projects</span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.4}
            />
          </div>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#79502D] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
          />
        </div>
      </Link>
    );
  };

  return (
    <section
      id="signature-projects"
      aria-label="Our Signature Projects"
      className="relative z-20 w-full py-14 sm:py-24 lg:py-36 bg-[#F8EFE2] text-[#352219] border-t border-[#352219]/10 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-10 sm:mb-16 lg:mb-24 opacity-100">
          <div className="inline-flex items-center gap-3 mb-4 sm:mb-5">
            <span className="text-[11px] tracking-[0.26em] uppercase text-[#79502D] font-medium">
              Our Signature Projects
            </span>
            <span className="w-12 h-px bg-[#A77B48]/70" />
          </div>

          <h2 className="font-serif text-[clamp(2.2rem,5.8vw,5rem)] font-light leading-[1.04] text-[#352219]">
            From Vision to Reality.
            <span className="block italic text-[#79502D] mt-1">
              Every Project. A Story.
            </span>
          </h2>

          <p className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-[17px] text-[#352219]/75 leading-relaxed max-w-xl font-light">
            Explore our collection of distinctive wooden structures,
            architectural finishes and outdoor spaces, brought to life through
            craftsmanship.
          </p>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory touch-pan-x no-scrollbar gap-4 pb-2 lg:pb-0 lg:overflow-visible lg:grid lg:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
          {renderCard(SIGNATURE_CATEGORIES[0], "aspect-[4/3] lg:aspect-[16/10]", "shrink-0 w-[82vw] sm:w-[60vw] snap-start lg:w-auto lg:col-span-7")}
          {renderCard(SIGNATURE_CATEGORIES[1], "aspect-[4/3] lg:aspect-[5/4]", "shrink-0 w-[82vw] sm:w-[60vw] snap-start lg:w-auto lg:col-span-5")}

          {renderCard(SIGNATURE_CATEGORIES[2], "aspect-[4/3] lg:aspect-[4/5]", "shrink-0 w-[82vw] sm:w-[60vw] snap-start lg:w-auto lg:col-span-4")}
          {renderCard(SIGNATURE_CATEGORIES[3], "aspect-[4/3] lg:mt-16", "shrink-0 w-[82vw] sm:w-[60vw] snap-start lg:w-auto lg:col-span-4")}
          {renderCard(SIGNATURE_CATEGORIES[4], "aspect-[4/3] lg:aspect-[4/5]", "shrink-0 w-[82vw] sm:w-[60vw] snap-start lg:w-auto lg:col-span-4")}

          {renderCard(SIGNATURE_CATEGORIES[5], "aspect-[4/3] lg:aspect-[16/10]", "shrink-0 w-[82vw] sm:w-[60vw] snap-start lg:w-auto lg:col-span-5")}
          {renderCard(SIGNATURE_CATEGORIES[6], "aspect-[4/3]", "shrink-0 w-[82vw] sm:w-[60vw] snap-start lg:w-auto lg:col-span-3")}
          {renderCard(SIGNATURE_CATEGORIES[7], "aspect-[4/3] lg:aspect-[16/10]", "shrink-0 w-[82vw] sm:w-[60vw] snap-start lg:w-auto lg:col-span-4")}
        </div>
      </div>
    </section>
  );
}
