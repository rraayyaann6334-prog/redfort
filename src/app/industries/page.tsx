import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { INDUSTRIES } from "@/data/projects";
import { EnquirySection } from "@/components/home/EnquirySection";

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sectors We Serve"
        title="Industries & Collaborations."
        description="Architectural timber, traditional structures, outdoor decking, and SAYRUO composite materials tailored for hospitality, commercial, and residential realms."
      />
      <section className="py-20 lg:py-28 bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {INDUSTRIES.map((industry) => (
            <div key={industry.title} className="space-y-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso/5">
                <Image
                  src={industry.image}
                  alt={industry.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <h2 className="font-serif text-3xl font-light text-espresso pt-2 border-t border-espresso/10">
                {industry.title}
              </h2>
              <p className="text-sm text-espresso/70 leading-relaxed">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
