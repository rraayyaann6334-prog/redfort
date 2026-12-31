import { PageHeader } from "@/components/PageHeader";
import { LEGAL_NAME } from "@/data/site";
import { EnquirySection } from "@/components/home/EnquirySection";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Redfort"
        title="Craftsmanship Rooted in Architecture."
        description={`${LEGAL_NAME} focuses on traditional architectural works, premium outdoor decking, timber and woven shade structures, and SAYRUO wood-plastic composite products stocked in the UAE.`}
        image="/images/intro-dining-pavilion.webp"
        imageAlt="Beachfront hospitality dining pavilion crafted with natural timber and draped fabric"
      />
      <section className="py-20 lg:py-28 bg-ivory text-espresso">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] tracking-[0.22em] uppercase text-walnut">
              Company Overview
            </p>
          </div>
          <div className="lg:col-span-8 space-y-6 text-base text-espresso/80 leading-relaxed max-w-2xl">
            <p>
              Redfort approaches outdoor architecture with respect for natural
              materials, traditional joinery, and quiet spatial proportion.
              Whether executing a curved woven pavilion, a coastal pergola, or a
              continuous beachfront boardwalk, the focus remains on enduring
              craftsmanship.
            </p>
            <p>
              Alongside bespoke timber and woven works, Redfort serves as the
              UAE stockist for SAYRUO wood-plastic composite products made in
              Malaysia, supporting architects, developers, hospitality brands,
              and residential clients.
            </p>
            <p className="text-xs tracking-[0.12em] uppercase text-espresso/50 pt-4 border-t border-espresso/10">
              Additional company history, team profiles, and official contact
              details will be added in the next content phase.
            </p>
          </div>
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
