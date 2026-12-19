import HeroSection from "@/components/sections/HeroSection";
import NumbersSection from "@/components/sections/NumbersSection";
import ProblemsSection from "@/components/sections/ProblemsSection";
import ProductsSection from "@/components/sections/ProductsSection";
import AcademySection from "@/components/sections/AcademySection";
import ProcessSection from "@/components/sections/ProcessSection";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <NumbersSection />
      <ProblemsSection />
      <ProductsSection showViewAll />
      <AcademySection />
      <ProcessSection />
      <FinalCTASection />
    </>
  );
}
