import { PageHeader } from "@/components/PageHeader";
import { LEGAL_NAME } from "@/data/site";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Project Enquiries"
        title="Start a Conversation."
        description={`Reach out to ${LEGAL_NAME} for traditional architectural works, outdoor decking, shade pergolas, and SAYRUO composite product supply.`}
      />
      <section className="py-20 lg:py-28 bg-ivory text-espresso">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[11px] tracking-[0.22em] uppercase text-walnut">
              Official Contact Details
            </p>
            <p className="text-base text-espresso/75 leading-relaxed">
              Verified telephone, email, studio address, and social links will
              be published here once provided by Redfort.
            </p>
          </div>
          <div className="lg:col-span-7 p-8 sm:p-10 bg-ivory-muted border border-espresso/12">
            <p className="text-[11px] tracking-[0.22em] uppercase text-walnut mb-3">
              Enquiry Form Foundation
            </p>
            <p className="text-sm text-espresso/75 leading-relaxed">
              This route is ready to be connected to a secure backend enquiry
              handler (email or CRM integration) in the next development phase.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
