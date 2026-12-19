import PageBanner from "@/components/sections/PageBanner";
import AcademySection from "@/components/sections/AcademySection";
import PageMore from "@/components/sections/PageMore";
import FAQSection from "@/components/sections/FAQSection";

export default function AcademyPage() {
  return (
    <>
      <PageBanner page="academy" />
      <AcademySection full />
      <PageMore page="academy" />
      <FAQSection />
    </>
  );
}
