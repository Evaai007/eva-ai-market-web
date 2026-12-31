"use client";
import { ProductCatalog } from "@/app/components/product-catalog";
import { useLanguage } from "@/app/components/language-provider";
export default function CatalogPage() {
  const { language, t } = useLanguage();
  const title = language === "zh" ? "产品目录" : language === "bn" ? "প্রোডাক্ট ক্যাটালগ" : t("catalog");
  const intro = language === "zh" ? "浏览可用服务，打开产品查看详细信息。" : language === "bn" ? "উপলব্ধ সার্ভিস দেখুন এবং বিস্তারিত জানতে প্রোডাক্ট খুলুন।" : "Browse available services and open a product to see its information.";
  return <div className="container page-space"><div className="page-heading"><span className="eyebrow">EVA AI MARKET</span><h1>{title}</h1><p>{intro}</p></div><ProductCatalog/></div>;
}
