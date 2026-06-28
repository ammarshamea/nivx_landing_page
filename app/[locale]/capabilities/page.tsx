import PageBanner from "@/components/sections/PageBanner";
import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import SkillsSection from "@/components/sections/SkillsSection";
import PageEnrichment from "@/components/sections/PageEnrichment";
import ImpactSection from "@/components/sections/ImpactSection";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function CapabilitiesPage() {
  return (
    <>
      <PageBanner page="capabilities" />
      <CapabilitiesSection hideHeader />
      <SkillsSection />
      <PageEnrichment page="capabilities" />
      <ImpactSection hideHeader />
      <FinalCTASection />
    </>
  );
}
