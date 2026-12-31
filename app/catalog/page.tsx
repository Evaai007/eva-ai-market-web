import { ProductCatalog } from "@/app/components/product-catalog";
import { useLanguage } from "@/app/components/language-provider";

export default function CatalogPage() {
  return (
    <div className="container page-space">
      <div className="page-heading">
        <span className="eyebrow">EVA AI MARKET</span>
        <h1>Product catalog</h1>
        <p>Browse available services and open a product to see its information.</p>
      </div>
      <ProductCatalog />
    </div>
  );
}
