import { LogoIntroSection } from "@/components/home/LogoIntroSection";
import { Phase2Showcase } from "@/components/home/Phase2Showcase";
import { InteractiveVillaSection } from "@/components/home/InteractiveVillaSection";
import { SignatureProjectsSection } from "@/components/home/SignatureProjectsSection";
import { SayruoShowroomSection } from "@/components/home/SayruoShowroomSection";
import { MaterialVisualizerSection } from "@/components/home/MaterialVisualizerSection";
import { ContactConsultationSection } from "@/components/home/ContactConsultationSection";
import { LocationMapSection } from "@/components/home/LocationMapSection";
import { CorporateFooter } from "@/components/home/CorporateFooter";

export default function HomePage() {
  return (
    <>
      <LogoIntroSection />
      <Phase2Showcase />
      <InteractiveVillaSection />
      <SignatureProjectsSection />
      <SayruoShowroomSection />
      <MaterialVisualizerSection />
      <ContactConsultationSection />
      <LocationMapSection />
      <CorporateFooter />
    </>
  );
}
