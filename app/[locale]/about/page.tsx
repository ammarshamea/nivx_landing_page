import PageBanner from "@/components/sections/PageBanner";
import AboutSection from "@/components/sections/AboutSection";
import NumbersSection from "@/components/sections/NumbersSection";
import PageMore from "@/components/sections/PageMore";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function AboutPage() {
  return (
    <>
      <PageBanner page="about" />
      <AboutSection />
      <PageMore page="about" />
      <NumbersSection />
      <FinalCTASection />
    </>
  );
}
