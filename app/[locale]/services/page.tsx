import PageBanner from "@/components/sections/PageBanner";
import ServicesSection from "@/components/sections/ServicesSection";
import PageMore from "@/components/sections/PageMore";
import ProcessSection from "@/components/sections/ProcessSection";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function ServicesPage() {
  return (
    <>
      <PageBanner page="services" />
      <ServicesSection hideHeader />
      <PageMore page="services" />
      <ProcessSection />
      <FinalCTASection />
    </>
  );
}
