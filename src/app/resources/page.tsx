import { PageHeader } from "@/components/PageHeader";
import { FileText } from "lucide-react";

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Technical Centre"
        title="Resources & Documentation."
        description="Prepared for official SAYRUO product brochures, installation guides, maintenance notes, and legal policies."
      />
      <section className="py-20 lg:py-28 bg-ivory text-espresso">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16">
          <div
            id="brochure"
            className="p-8 sm:p-12 bg-ivory-muted border border-espresso/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              <p className="text-[11px] tracking-[0.22em] uppercase text-olive mb-2">
                SAYRUO · Made in Malaysia
              </p>
              <h2 className="font-serif text-3xl font-light text-espresso">
                Official Product Brochure (PDF)
              </h2>
              <p className="mt-2 text-sm text-espresso/70 max-w-xl">
                The official SAYRUO PDF brochure has not yet been uploaded to
                this workspace. Once provided, it will be published here for
                direct download alongside accurate technical specifications and
                warranty conditions.
              </p>
            </div>
            <div className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-espresso/25 text-xs tracking-[0.16em] uppercase text-espresso/60 shrink-0">
              <FileText className="w-4 h-4" strokeWidth={1.5} />
              <span>Pending PDF Upload</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8 border-t border-espresso/10">
            <div id="privacy">
              <h3 className="font-serif text-2xl font-light text-espresso mb-3">
                Privacy Policy
              </h3>
              <p className="text-sm text-espresso/70 leading-relaxed">
                Placeholder route prepared for Redfort&apos;s official privacy
                policy documentation.
              </p>
            </div>
            <div id="terms">
              <h3 className="font-serif text-2xl font-light text-espresso mb-3">
                Terms &amp; Conditions
              </h3>
              <p className="text-sm text-espresso/70 leading-relaxed">
                Placeholder route prepared for Redfort&apos;s official terms and
                conditions documentation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
