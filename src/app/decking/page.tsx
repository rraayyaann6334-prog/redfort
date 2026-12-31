import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { DECKING_GALLERY } from "@/data/projects";
import { EnquirySection } from "@/components/home/EnquirySection";

export default function DeckingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Outdoor Decking"
        title="Every Step, Beautifully Crafted."
        description="Premium beachfront boardwalks, resort pool decks, and custom outdoor walkways executed with architectural precision."
        image="/images/decking-curved-boardwalk.webp"
        imageAlt="Sweeping curved beachfront timber boardwalk"
      />
      <section className="py-20 lg:py-28 bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {DECKING_GALLERY.map((item) => (
              <figure key={item.title} className="space-y-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso/5">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-t border-espresso/10 pt-3">
                  <p className="font-serif text-2xl font-light text-espresso">
                    {item.title}
                  </p>
                  <p className="text-sm text-espresso/65 mt-1">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-espresso/10 flex flex-wrap items-center justify-between gap-6">
            <p className="text-sm text-espresso/70 max-w-xl">
              Explore composite decking alternatives stocked by Redfort in the
              UAE through the SAYRUO collection.
            </p>
            <Link
              href="/sayruo/decking"
              className="inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-walnut border-b border-walnut pb-1.5 hover:text-espresso hover:border-espresso transition-colors"
            >
              <span>View SAYRUO Decking</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
