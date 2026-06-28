import PageBanner from "@/components/sections/PageBanner";
import ProductsSection from "@/components/sections/ProductsSection";
import PageEnrichment from "@/components/sections/PageEnrichment";
import ImpactSection from "@/components/sections/ImpactSection";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function ProductsPage() {
  return (
    <>
      <PageBanner page="products" />
      <ProductsSection hideHeader />
      <PageEnrichment page="products" />
      <ImpactSection hideHeader />
      <FinalCTASection />
    </>
  );
}
