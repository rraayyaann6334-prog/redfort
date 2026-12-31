"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import {
  SAYRUO_COLLECTIONS,
  SAYRUO_INSTALLATION_IMAGES,
  SAYRUO_META,
  SAYRUO_PRODUCTS,
  SayruoCategorySlug,
} from "@/data/sayruoCatalog";
import { ImageLightboxModal } from "./ImageLightboxModal";

export function SayruoCategoryCatalogue({
  slug,
}: {
  slug: SayruoCategorySlug;
}) {
  const collection =
    SAYRUO_COLLECTIONS.find((c) => c.slug === slug) || SAYRUO_COLLECTIONS[0];
  const products = SAYRUO_PRODUCTS.filter((p) => p.category === slug);
  const accessories = SAYRUO_PRODUCTS.filter((p) => p.category === "accessories");
  const groups = [
    "All",
    ...Array.from(new Set(products.map((p) => p.group))),
  ];

  const [filter, setFilter] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const [lightboxVisible, setLightboxVisible] = useState(false);

  const visible =
    filter === "All" ? products : products.filter((p) => p.group === filter);

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
    requestAnimationFrame(() => setLightboxVisible(true));
  };

  const closeLightbox = () => {
    setLightboxVisible(false);
    window.setTimeout(() => setLightboxImage(null), 250);
  };

  return (
    <div className="bg-[#F8EFE2] text-[#352219] min-h-screen">
      {/* Header */}
      <section className="pt-28 sm:pt-32 lg:pt-36 pb-14 border-b border-[#352219]/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/sayruo"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#79502D] hover:text-[#352219] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Back to SAYRUO Showroom</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#A77B48] mb-3">
                SAYRUO / {collection.number} · {collection.pageRange}
              </p>
              <h1 className="font-serif text-[clamp(2.8rem,6vw,5.2rem)] font-light leading-[1.02] text-[#352219]">
                {collection.title}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#352219]/75 max-w-xl leading-relaxed">
                {collection.subtitle} All extracted product photographs, model
                codes, dimensions, and technical cross-section diagrams from the
                official SAYRUO catalogue.
              </p>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <a
                href={SAYRUO_META.catalogPdf}
                download="SAYRUO-Catalogue.pdf"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#352219]/35 text-[#352219] text-xs tracking-[0.18em] uppercase hover:bg-[#352219] hover:text-[#F8EFE2] transition-colors"
              >
                <Download className="w-4 h-4" strokeWidth={1.5} />
                <span>Download Catalogue</span>
              </a>
            </div>
          </div>

          <div className="mt-10 relative aspect-[16/9] lg:aspect-[21/8] w-full overflow-hidden bg-[#EAD9C2]">
            <img
              src={collection.image}
              alt={collection.imageAlt}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Classification Filter & Product Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-2.5 pb-6 sm:pb-8 border-b border-[#352219]/12 mb-8 sm:mb-10 overflow-x-auto touch-pan-x no-scrollbar">
            {groups.map((grp) => {
              const active = grp === filter;
              return (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setFilter(grp)}
                  className={`shrink-0 px-4 py-2 text-[11px] tracking-[0.16em] uppercase border transition-colors ${
                    active
                      ? "bg-[#352219] text-[#F8EFE2] border-[#352219]"
                      : "bg-transparent text-[#352219]/80 border-[#352219]/20 hover:border-[#79502D]"
                  }`}
                >
                  {grp}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
            {visible.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group flex flex-col bg-[#F8EFE2] border border-[#352219]/15 hover:border-[#79502D] transition-colors"
              >
                <div className="aspect-[4/3] w-full bg-white p-3 sm:p-5 flex items-center justify-center overflow-hidden">
                  <img
                    src={product.image}
                    alt={`SAYRUO ${product.code}`}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between border-t border-[#352219]/10">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1 sm:mb-1.5">
                      <span className="text-[9px] sm:text-[10px] tracking-[0.16em] uppercase text-[#A77B48] truncate">
                        {product.group}
                      </span>
                      <span className="text-[9px] sm:text-[10px] text-[#352219]/45 shrink-0">
                        p. {String(product.brochurePage).padStart(2, "0")}
                      </span>
                    </div>
                    <h2 className="font-serif text-xl sm:text-3xl font-normal text-[#352219] truncate">
                      {product.code}
                    </h2>
                    {product.dimensions && (
                      <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-[#79502D] font-medium truncate">
                        {product.dimensions}
                      </p>
                    )}
                  </div>
                  <div className="mt-3 sm:mt-5 pt-2.5 sm:pt-3 border-t border-[#352219]/10 flex items-center justify-between text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[#352219] group-hover:text-[#79502D] transition-colors">
                    <span>View Product</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" strokeWidth={1.5} />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Accessories & Hardware Section */}
          <div className="mt-24 pt-14 border-t border-[#352219]/12">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#79502D] mb-2">
              Technical Resources (pp. 34–35)
            </p>
            <h2 className="font-serif text-4xl font-light text-[#352219] mb-8">
              Accessories &amp; Fixing Hardware
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
              {accessories.map((acc) => (
                <Link
                  key={acc.id}
                  href={`/products/${acc.id}`}
                  className="group bg-[#F8EFE2] border border-[#352219]/12 hover:border-[#79502D] transition-colors flex flex-col"
                >
                  <div className="aspect-square bg-white p-4 flex items-center justify-center">
                    <img
                      src={acc.image}
                      alt={`SAYRUO ${acc.code}`}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-[1.04] transition-transform"
                    />
                  </div>
                  <div className="p-3.5 border-t border-[#352219]/10">
                    <p className="font-serif text-xl text-[#352219]">
                      {acc.code}
                    </p>
                    <p className="text-[10px] tracking-[0.14em] uppercase text-[#79502D]">
                      {acc.group}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Installation Illustrations */}
          {SAYRUO_INSTALLATION_IMAGES.length > 0 && (
            <div className="mt-20 pt-14 border-t border-[#352219]/12">
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#79502D] mb-2">
                Illustrated Guides (pp. 32–33)
              </p>
              <h2 className="font-serif text-4xl font-light text-[#352219] mb-8">
                Installation Illustrations
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                {SAYRUO_INSTALLATION_IMAGES.map((item) => (
                  <button
                    key={item.image}
                    type="button"
                    onClick={() =>
                      openLightbox(
                        item.image,
                        `SAYRUO installation guide p. ${item.brochurePage}`
                      )
                    }
                    className="group bg-white border border-[#352219]/12 p-3 flex items-center justify-center cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={`Installation guide page ${item.brochurePage}`}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-contain group-hover:scale-[1.03] transition-transform"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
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
