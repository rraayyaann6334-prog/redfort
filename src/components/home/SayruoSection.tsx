import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { SAYRUO_CATEGORIES } from "@/data/sayruo";

export function SayruoSection() {
  return (
    <section className="py-24 sm:py-32 lg:py-36 bg-ivory-muted text-espresso border-b border-espresso/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-14 border-b border-espresso/12">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.24em] uppercase text-olive mb-4">
              SAYRUO Collection · Made in Malaysia
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.04] text-espresso">
              Modern Composite Materials, Stocked in the UAE.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-espresso/75 leading-relaxed">
              Redfort is the UAE stockist of SAYRUO wood-plastic composite
              products made in Malaysia. Explore the four core architectural
              categories below. Official brochure specifications and warranty
              conditions apply upon publication of the product PDF.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/sayruo"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-espresso text-ivory text-xs tracking-[0.16em] uppercase hover:bg-walnut transition-colors"
              >
                <span>Explore the Collection</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/resources#brochure"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-espresso/30 text-espresso text-xs tracking-[0.16em] uppercase hover:border-espresso transition-colors"
              >
                <FileText className="w-4 h-4" strokeWidth={1.5} />
                <span>Download Brochure</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Category Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SAYRUO_CATEGORIES.map((category, idx) => (
            <Link
              key={category.slug}
              href={`/sayruo/${category.slug}`}
              className="group flex flex-col"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-espresso/5">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover arch-image-zoom"
                />
              </div>
              <div className="pt-5 pb-2 border-b border-espresso/15 flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-2xl font-light text-espresso group-hover:text-walnut transition-colors">
                  {category.shortTitle}
                </h3>
                <span className="text-[11px] tracking-[0.18em] text-olive">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-espresso/68 leading-relaxed">
                {category.subtitle}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
