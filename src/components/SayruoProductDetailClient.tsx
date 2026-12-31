"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import {
  SAYRUO_COLLECTIONS,
  SAYRUO_META,
  SayruoProduct,
} from "@/data/sayruoCatalog";
import { ImageLightboxModal } from "./ImageLightboxModal";

interface SayruoProductDetailClientProps {
  product: SayruoProduct;
  related: SayruoProduct[];
}

export function SayruoProductDetailClient({
  product,
  related,
}: SayruoProductDetailClientProps) {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const [lightboxVisible, setLightboxVisible] = useState(false);

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
    requestAnimationFrame(() => setLightboxVisible(true));
  };

  const closeLightbox = () => {
    setLightboxVisible(false);
    window.setTimeout(() => setLightboxImage(null), 250);
  };

  const collection = SAYRUO_COLLECTIONS.find((c) => c.slug === product.category);
  const isCoExtruded = product.group.toLowerCase().includes("co-extruded");

  return (
    <div className="bg-[#F8EFE2] text-[#352219] min-h-screen pt-28 sm:pt-32 lg:pt-36 pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Link
          href={
            product.category === "accessories"
              ? "/sayruo"
              : `/sayruo/${product.category}`
          }
          className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#79502D] hover:text-[#352219] transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>
            Back to{" "}
            {collection ? `SAYRUO ${collection.title}` : "SAYRUO Showroom"}
          </span>
        </Link>

        {/* Top: Prominent Product Photograph + Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() =>
                openLightbox(
                  product.image,
                  `SAYRUO ${product.code} product photograph`
                )
              }
              aria-label={`Enlarge ${product.code} product photograph`}
              className="group relative aspect-[4/3] w-full overflow-hidden bg-white border border-[#352219]/12 flex items-center justify-center p-6 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#79502D]"
            >
              <img
                src={product.image}
                alt={`SAYRUO ${product.code}`}
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
            <p className="mt-2.5 text-[11px] tracking-[0.12em] uppercase text-[#352219]/50">
              Click photograph to enlarge · Catalogue page{" "}
              {String(product.brochurePage).padStart(2, "0")}
            </p>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#A77B48] mb-2">
              {collection ? `SAYRUO ${collection.title}` : "SAYRUO Accessories"}{" "}
              · {product.group}
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl font-light text-[#352219] leading-none">
              {product.code}
            </h1>
            {product.dimensions && (
              <p className="mt-3 text-xl text-[#79502D] font-medium">
                {product.dimensions}
              </p>
            )}

            <div className="mt-8 border-t border-[#352219]/15 divide-y divide-[#352219]/10 text-sm">
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[#352219]/60">Model Number</span>
                <span className="font-medium text-[#352219]">
                  {product.code}
                </span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[#352219]/60">Dimensions</span>
                <span className="font-medium text-[#352219]">
                  {product.dimensions || "Refer to brochure page"}
                </span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[#352219]/60">Classification</span>
                <span className="font-medium text-[#352219]">
                  {product.group}
                </span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[#352219]/60">Catalogue Reference</span>
                <span className="font-medium text-[#352219]">
                  Page {String(product.brochurePage).padStart(2, "0")}
                </span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[#352219]/60">Origin</span>
                <span className="font-medium text-[#352219]">
                  {SAYRUO_META.origin}
                </span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[#352219]/60">UAE Stockist</span>
                <span className="font-medium text-[#352219]">
                  {SAYRUO_META.stockist}
                </span>
              </div>
            </div>

            {isCoExtruded && (
              <p className="mt-5 text-xs text-[#465744] bg-[#EAD9C2]/40 border border-[#465744]/20 px-4 py-3">
                {SAYRUO_META.warrantyNote}
              </p>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/contact?product=${encodeURIComponent(product.code)}`}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#79502D] text-[#F8EFE2] text-xs tracking-[0.16em] uppercase hover:bg-[#352219] transition-colors"
              >
                <span>Request Product Information</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <a
                href={`${SAYRUO_META.catalogPdf}#page=${product.brochurePage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#352219]/35 text-[#352219] text-xs tracking-[0.16em] uppercase hover:bg-[#352219] hover:text-[#F8EFE2] transition-colors"
              >
                <Download className="w-4 h-4" strokeWidth={1.5} />
                <span>Catalogue PDF (p. {product.brochurePage})</span>
              </a>
            </div>
          </div>
        </div>

        {/* Technical Cross-Section Diagram */}
        {product.diagram && (
          <div className="mt-16 pt-12 border-t border-[#352219]/12">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#79502D] mb-4">
              Technical Cross-Section Diagram
            </p>
            <button
              type="button"
              onClick={() =>
                openLightbox(
                  product.diagram!,
                  `SAYRUO ${product.code} technical cross-section diagram`
                )
              }
              aria-label={`Enlarge ${product.code} cross-section diagram`}
              className="group w-full max-w-3xl bg-white border border-[#352219]/12 p-8 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#79502D]"
            >
              <img
                src={product.diagram}
                alt={`SAYRUO ${product.code} technical cross-section`}
                className="max-h-72 w-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
            <p className="mt-2 text-[11px] tracking-[0.12em] uppercase text-[#352219]/50">
              Click diagram to enlarge in centered viewer.
            </p>
          </div>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-20 pt-12 border-t border-[#352219]/12">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#79502D] mb-6">
              Related Profiles
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/products/${rel.id}`}
                  className="group flex flex-col bg-[#F8EFE2] border border-[#352219]/12 hover:border-[#79502D] transition-colors"
                >
                  <div className="aspect-[4/3] w-full bg-white p-4 flex items-center justify-center overflow-hidden">
                    <img
                      src={rel.image}
                      alt={`SAYRUO ${rel.code}`}
                      loading="lazy"
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-4 border-t border-[#352219]/10">
                    <span className="text-[10px] tracking-[0.18em] uppercase text-[#A77B48]">
                      {rel.group}
                    </span>
                    <h2 className="font-serif text-2xl text-[#352219] mt-0.5">
                      {rel.code}
                    </h2>
                    {rel.dimensions && (
                      <p className="text-xs text-[#79502D] mt-0.5">
                        {rel.dimensions}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <ImageLightboxModal
        image={lightboxImage}
        visible={lightboxVisible}
        onClose={closeLightbox}
      />
    </div>
  );
}
