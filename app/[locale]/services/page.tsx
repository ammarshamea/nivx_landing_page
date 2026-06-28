import PageBanner from "@/components/sections/PageBanner";
import ServicesSection from "@/components/sections/ServicesSection";
import PageEnrichment from "@/components/sections/PageEnrichment";
import ProcessSection from "@/components/sections/ProcessSection";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function ServicesPage() {
  return (
    <>
      <PageBanner page="services" />
      <ServicesSection hideHeader />
      <PageEnrichment page="services" />
      <ProcessSection hideHeader />
      <FinalCTASection />
    </>
  );
}
