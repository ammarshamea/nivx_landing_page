import HeroSection from "@/components/sections/HeroSection";
import ProblemsSection from "@/components/sections/ProblemsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import PageEnrichment from "@/components/sections/PageEnrichment";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemsSection />
      <SkillsSection />
      <PageEnrichment page="home" />
      <FinalCTASection />
    </>
  );
}
