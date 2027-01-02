import { PageHeader } from "@/components/PageHeader";
import { ContactConsultationSection } from "@/components/home/ContactConsultationSection";
import { LocationMapSection } from "@/components/home/LocationMapSection";
import { CorporateFooter } from "@/components/home/CorporateFooter";
import { COMPANY_CONTACT } from "@/data/companyContact";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Project Enquiries"
        title="Start a Conversation."
        description={`Reach out to ${COMPANY_CONTACT.legalName} for traditional architectural works, outdoor decking, shade pergolas, and SAYRUO composite product supply.`}
      />
      <ContactConsultationSection />
      <LocationMapSection />
      <CorporateFooter />
    </>
  );
}
