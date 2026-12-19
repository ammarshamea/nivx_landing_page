import PageBanner from "@/components/sections/PageBanner";
import ProcessSection from "@/components/sections/ProcessSection";
import PageMore from "@/components/sections/PageMore";
import FAQSection from "@/components/sections/FAQSection";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function ProcessPage() {
  return (
    <>
      <PageBanner page="process" />
      <ProcessSection hideHeader />
      <PageMore page="process" />
      <FAQSection />
      <FinalCTASection />
    </>
  );
}
