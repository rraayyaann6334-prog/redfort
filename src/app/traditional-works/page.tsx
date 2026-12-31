import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { EnquirySection } from "@/components/home/EnquirySection";

const SHOWCASE = [
  {
    title: "Curved Woven Architectural Structure",
    image: "/images/hero-woven-pavilion.webp",
    alt: "Large curved woven timber pavilion at sunset",
  },
  {
    title: "Illuminated Traditional Pergola Pavilion",
    image: "/images/traditional-pergola-dusk.webp",
    alt: "Traditional pergola pavilion with woven roof at dusk",
  },
  {
    title: "Mangrove Lookout & Rope-Bound Columns",
    image: "/images/traditional-mangrove-pergola.webp",
    alt: "Coastal pergola overlooking mangroves",
  },
  {
    title: "Beachfront Draped Shade Structures",
    image: "/images/traditional-beach-shade.webp",
    alt: "Timber-framed beach shade structures with fabric sails",
  },
];

export default function TraditionalWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="Traditional Works"
        title="The Art of Traditional Craftsmanship."
        description="Pergolas, woven pavilions, traditional roofing, rope-bound columns, and custom coastal shade structures built from natural architectural materials."
        image="/images/traditional-roof-detail.webp"
        imageAlt="Underside of traditional woven roofing and timber framing"
      />
      <section className="py-20 lg:py-28 bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {SHOWCASE.map((item) => (
            <figure key={item.title} className="space-y-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso/5">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="font-serif text-2xl font-light text-espresso border-t border-espresso/10 pt-3">
                {item.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
