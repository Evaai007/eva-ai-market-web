"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "./language-provider";

type Product = {
  id: string; name?: string; subtitle?: string; category?: string; price_usd?: number | string;
  stock?: number; unlimited_stock?: boolean; warranty_days?: number; access_label?: string;
  official_price_label?: string; logo_url?: string;
};

export function ProductDetail({ id }: { id: string }) {
  const { language, t } = useLanguage();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/store", { cache: "no-store" })
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error || t("unavailable"));
        const found = (body.products || []).find((item: Product) => item.id === id);
        if (!found) throw new Error(t("unavailable"));
        if (active) setProduct(found);
      })
      .catch((cause) => { if (active) setError(cause instanceof Error ? cause.message : t("unavailable")); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id, t]);

  if (loading) return <div className="container page-space"><div className="state-card">{t("loading")}</div></div>;
  if (error || !product) return <div className="container page-space"><div className="state-card state-error">{error || t("unavailable")}<p><Link href="/catalog">{t("back")}</Link></p></div></div>;

  const src = product.logo_url ? (/^https?:\/\//i.test(product.logo_url) ? product.logo_url : product.logo_url.startsWith("/") ? product.logo_url : "/" + product.logo_url) : "";
  const price = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(Number(product.price_usd || 0));

  return (
    <div className="container page-space">
      <Link className="back-link" href="/catalog">← {t("back")}</Link>
      <article className="detail-card">
        <div className="detail-top">
          <div className="detail-art">{src ? <img src={src} alt="" /> : <span>{String(product.name || "E").slice(0, 1)}</span>}</div>
          <div>
            <span className="product-category">{product.category || "Digital service"}</span>
            <h1>{product.name || product.id}</h1>
            <p>{product.subtitle || product.access_label || ""}</p>
          </div>
        </div>
        <div className="detail-price"><span>{t("price")}</span><strong>{price}</strong></div>
        <div className="detail-facts">
          <div><span>{t("stock")}</span><b>{product.unlimited_stock || Number(product.stock) > 0 ? t("available") : t("limited")}</b></div>
          {typeof product.warranty_days === "number" && <div><span>Warranty</span><b>{product.warranty_days} days</b></div>}
          {product.official_price_label && <div><span>Plan</span><b>{product.official_price_label}</b></div>}
        </div>
        <div className="detail-note">
          <h2>{t("description")}</h2>
          <p>{product.subtitle || product.access_label || (language === "bn" ? "এই প্রোডাক্টের বিস্তারিত তথ্য শিগগিরই যুক্ত করা হবে।" : "Additional product information will be shown here when available.")}</p>
        </div>
        <a className="button button-primary detail-support" href="https://t.me/evaaimarketshop" target="_blank" rel="noreferrer">{t("contact")}</a>
      </article>
    </div>
  );
}
