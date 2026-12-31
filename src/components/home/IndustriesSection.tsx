import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/projects";

export function IndustriesSection() {
  return (
    <section className="py-24 sm:py-32 lg:py-36 bg-ivory text-espresso border-b border-espresso/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-[0.24em] uppercase text-walnut mb-4">
              Sectors We Serve
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.04]">
              Designed for Discerning Environments.
            </h2>
          </div>
          <Link
            href="/industries"
            className="group inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-espresso border-b border-espresso pb-2 hover:text-walnut hover:border-walnut transition-colors self-start sm:self-auto"
          >
            <span>Explore Industries</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {INDUSTRIES.map((industry) => (
            <div key={industry.title} className="group flex flex-col">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-espresso/5">
                <Image
                  src={industry.image}
                  alt={industry.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover arch-image-zoom"
                />
              </div>
              <h3 className="mt-5 font-serif text-xl lg:text-2xl font-light text-espresso leading-snug">
                {industry.title}
              </h3>
              <p className="mt-2 text-xs text-espresso/65 leading-relaxed">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
