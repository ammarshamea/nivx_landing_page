import PageBanner from "@/components/sections/PageBanner";
import ProcessSection from "@/components/sections/ProcessSection";
import PageEnrichment from "@/components/sections/PageEnrichment";
import FAQSection from "@/components/sections/FAQSection";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function ProcessPage() {
  return (
    <>
      <PageBanner page="process" />
      <ProcessSection hideHeader />
      <PageEnrichment page="process" />
      <FAQSection hideHeader />
      <FinalCTASection />
    </>
  );
}
