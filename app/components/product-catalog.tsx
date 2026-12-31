"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "./language-provider";

type StoreProduct = {
  id: string;
  category?: string | null;
  name?: string | null;
  subtitle?: string | null;
  price_usd?: number | string | null;
  stock?: number | null;
  unlimited_stock?: boolean | null;
  warranty_days?: number | null;
  access_label?: string | null;
  official_price_label?: string | null;
  logo_url?: string | null;
  brand_domain?: string | null;
};

function money(value: StoreProduct["price_usd"]) {
  const amount = Number(value ?? 0);
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(amount);
}

function imageUrl(product: StoreProduct) {
  const value = String(product.logo_url || "").trim();
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  return value.startsWith("/") ? value : "/" + value;
}

export function ProductCatalog({ limit }: { limit?: number }) {
  const { language, t } = useLanguage();
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  async function loadProducts() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/store", { cache: "no-store" });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Could not load products.");
      setProducts(Array.isArray(body.products) ? body.products : []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load products.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void loadProducts(); }, []);

  const categories = useMemo(() => ["all", ...Array.from(new Set(products.map((item) => item.category).filter(Boolean) as string[]))], [products]);
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      const matchesQuery = !needle || [item.name, item.subtitle, item.category, item.brand_domain].some((value) => String(value || "").toLowerCase().includes(needle));
      return matchesCategory && matchesQuery;
    }).slice(0, limit);
  }, [products, query, category, limit]);

  return (
    <section className="catalog-section">
      <div className="catalog-toolbar">
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("search")} aria-label={t("search")} />
        </label>
        <span className="product-count">{loading ? "…" : products.length + (language === "bn" ? " টি প্রোডাক্ট" : " products")}</span>
      </div>
      <div className="category-list" aria-label="Product categories">
        {categories.map((item) => (
          <button key={item} type="button" className={category === item ? "category-chip active" : "category-chip"} onClick={() => setCategory(item)}>
            {item === "all" ? t("all") : item}
          </button>
        ))}
      </div>
      {loading && <div className="state-card">{t("loading")}</div>}
      {!loading && error && <div className="state-card state-error"><p>{error}</p><button className="button button-primary" onClick={() => void loadProducts()}>{t("retry")}</button></div>}
      {!loading && !error && filtered.length === 0 && <div className="state-card">{t("empty")}</div>}
      {!loading && !error && filtered.length > 0 && (
        <div className="product-grid">
          {filtered.map((product) => {
            const src = imageUrl(product);
            return (
              <Link className="product-card" href={"/products/" + encodeURIComponent(product.id)} key={product.id}>
                <div className="product-art">
                  {src ? <img src={src} alt="" loading="lazy" /> : <span>{String(product.name || "E").slice(0, 1).toUpperCase()}</span>}
                </div>
                <div className="product-card-body">
                  <span className="product-category">{product.category || "Digital service"}</span>
                  <h3>{product.name || product.id}</h3>
                  <p>{product.subtitle || product.access_label || (language === "bn" ? "ডিজিটাল সার্ভিস" : "Digital service")}</p>
                  <div className="product-card-bottom">
                    <strong>{money(product.price_usd)}</strong>
                    <span>{t("details")} ↗</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
