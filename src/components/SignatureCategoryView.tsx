"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SignatureCategory } from "@/data/signatureProjects";
import { ImageLightboxModal } from "./ImageLightboxModal";

interface SignatureCategoryViewProps {
  category: SignatureCategory;
  nextCategory: SignatureCategory;
}

export function SignatureCategoryView({
  category,
  nextCategory,
}: SignatureCategoryViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [lightboxVisible, setLightboxVisible] = useState(false);

  const openLightbox = (img: { src: string; alt: string }) => {
    setLightboxImage(img);
    requestAnimationFrame(() => setLightboxVisible(true));
  };

  const closeLightbox = () => {
    setLightboxVisible(false);
    window.setTimeout(() => setLightboxImage(null), 250);
  };

  return (
    <div ref={rootRef} className="bg-[#F8EFE2] text-[#352219] min-h-screen">
      {/* Category Hero Banner */}
      <section className="pt-28 sm:pt-32 lg:pt-36 pb-14 lg:pb-20 border-b border-[#352219]/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/#signature-projects"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#79502D] hover:text-[#352219] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Back to All Projects</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#A77B48] mb-3">
                {category.number} — Categorized Collection
              </p>
              <h1 className="font-serif text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[1.02] text-[#352219]">
                {category.title}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-[#352219]/75 leading-relaxed">
                {category.description}
              </p>
            </div>
          </div>

          <div className="relative aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden bg-[#EAD9C2]">
            <img
              src={category.coverImage}
              alt={category.coverAlt}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Continuous Asymmetric Editorial Photo Gallery — All Category Photos */}
      <section className="py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
            {category.images.map((img, idx) => {
              const mod = idx % 6;
              const spanClass =
                mod === 0
                  ? "md:col-span-7 aspect-[16/10]"
                  : mod === 1
                    ? "md:col-span-5 aspect-[4/3]"
                    : mod === 2
                      ? "md:col-span-4 aspect-[4/5]"
                      : mod === 3
                        ? "md:col-span-8 aspect-[16/10]"
                        : mod === 4
                          ? "md:col-span-6 aspect-[4/3]"
                          : "md:col-span-6 aspect-[4/3]";

              return (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => openLightbox(img)}
                  aria-label={`View larger photograph: ${img.alt}`}
                  className={`group relative ${spanClass} w-full overflow-hidden bg-[#EAD9C2] opacity-100 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#79502D]`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading={idx < 2 ? "eager" : "lazy"}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </button>
              );
            })}
          </div>

          {/* Bottom Navigation & Enquiry */}
          <div className="mt-16 pt-12 border-t border-[#352219]/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <Link
              href={`/projects/${nextCategory.slug}`}
              className="group inline-flex flex-col"
            >
              <span className="text-[10px] tracking-[0.22em] uppercase text-[#A77B48] mb-1">
                Next Project Category
              </span>
              <span className="inline-flex items-center gap-3 font-serif text-3xl sm:text-4xl font-light text-[#352219] group-hover:text-[#79502D] transition-colors">
                <span>
                  {nextCategory.number}. {nextCategory.title}
                </span>
                <ArrowRight
                  className="w-5 h-5 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.4}
                />
              </span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#79502D] text-[#F8EFE2] text-xs tracking-[0.18em] uppercase hover:bg-[#352219] transition-colors"
            >
              <span>Project Enquiry</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      <ImageLightboxModal
        image={lightboxImage}
        visible={lightboxVisible}
        onClose={closeLightbox}
      />
    </div>
  );
}
