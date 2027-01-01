import { HeroSection } from "@/components/home/HeroSection";
import { Phase2Showcase } from "@/components/home/Phase2Showcase";
import { SignatureProjectsSection } from "@/components/home/SignatureProjectsSection";
import { SayruoShowroomSection } from "@/components/home/SayruoShowroomSection";
import { MaterialVisualizerSection } from "@/components/home/MaterialVisualizerSection";
import { ContactConsultationSection } from "@/components/home/ContactConsultationSection";
import { LocationMapSection } from "@/components/home/LocationMapSection";
import { CorporateFooter } from "@/components/home/CorporateFooter";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Phase2Showcase />
      <SignatureProjectsSection />
      <SayruoShowroomSection />
      <MaterialVisualizerSection />
      <ContactConsultationSection />
      <LocationMapSection />
      <CorporateFooter />
    </>
  );
}
