import PageBanner from "@/components/sections/PageBanner";
import StartProjectSection from "@/components/sections/StartProjectSection";
import ContactInfoSection from "@/components/sections/ContactInfoSection";
import FAQSection from "@/components/sections/FAQSection";

export default function ContactPage() {
  return (
    <>
      <PageBanner page="contact" />
      <StartProjectSection />
      <ContactInfoSection />
      <FAQSection />
    </>
  );
}
