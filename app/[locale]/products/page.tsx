import PageBanner from "@/components/sections/PageBanner";
import ProductsSection from "@/components/sections/ProductsSection";
import PageMore from "@/components/sections/PageMore";
import ImpactSection from "@/components/sections/ImpactSection";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function ProductsPage() {
  return (
    <>
      <PageBanner page="products" />
      <ProductsSection hideHeader />
      <PageMore page="products" tone="paper" />
      <ImpactSection />
      <FinalCTASection />
    </>
  );
}
