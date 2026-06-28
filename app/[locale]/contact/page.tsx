import PageBanner from "@/components/sections/PageBanner";
import ContactInfoSection from "@/components/sections/ContactInfoSection";
import PageEnrichment from "@/components/sections/PageEnrichment";
import StartProjectSection from "@/components/sections/StartProjectSection";
import FAQSection from "@/components/sections/FAQSection";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function ContactPage() {
  return (
    <>
      <PageBanner page="contact" />
      <ContactInfoSection hideHeader />
      <PageEnrichment page="contact" />
      <StartProjectSection hideHeader />
      <FAQSection hideHeader />
      <FinalCTASection />
    </>
  );
}
