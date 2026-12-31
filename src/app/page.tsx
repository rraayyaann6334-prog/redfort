import { HeroSection } from "@/components/home/HeroSection";
import { Phase2Showcase } from "@/components/home/Phase2Showcase";
import { SignatureProjectsSection } from "@/components/home/SignatureProjectsSection";
import { SayruoShowroomSection } from "@/components/home/SayruoShowroomSection";
import { MaterialVisualizerSection } from "@/components/home/MaterialVisualizerSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Phase2Showcase />
      <SignatureProjectsSection />
      <SayruoShowroomSection />
      <MaterialVisualizerSection />
    </>
  );
}
