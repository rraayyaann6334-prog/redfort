import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function EnquirySection() {
  return (
    <section className="relative w-full min-h-[78vh] flex items-center overflow-hidden bg-espresso text-ivory">
      <Image
        src="/images/cladding-sunset-pavilion.webp"
        alt="Illuminated vertical exterior timber cladding pavilion framed against a golden sunset"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-espresso/88 via-espresso/65 to-espresso/35"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] w-full px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
        <div className="max-w-3xl">
          <p className="text-[11px] tracking-[0.26em] uppercase text-sand mb-5">
            Project Enquiries
          </p>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.02] text-ivory">
            Let&apos;s Build Something Exceptional.
          </h2>
          <p className="mt-6 text-base sm:text-lg text-ivory/80 leading-relaxed max-w-xl font-light">
            Discuss traditional architectural structures, outdoor decking,
            custom shade pergolas, or SAYRUO composite supply with the Redfort
            team.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-ivory text-espresso text-xs tracking-[0.18em] uppercase hover:bg-sand transition-colors"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
            <Link
              href="/contact?type=consultation"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-ivory/60 text-ivory text-xs tracking-[0.18em] uppercase hover:bg-ivory/10 transition-colors"
            >
              <span>Request a Consultation</span>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 px-4 py-4 text-xs tracking-[0.18em] uppercase text-ivory/85 hover:text-sand transition-colors underline underline-offset-8 decoration-ivory/35"
            >
              <span>Explore Our Portfolio</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
