import PageBanner from "@/components/sections/PageBanner";
import AboutSection from "@/components/sections/AboutSection";
import StatsBar from "@/components/sections/StatsBar";
import PageEnrichment from "@/components/sections/PageEnrichment";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function AboutPage() {
  return (
    <>
      <PageBanner page="about" />
      <AboutSection hideHeader />
      <StatsBar />
      <PageEnrichment page="about" />
      <FinalCTASection />
    </>
  );
}
