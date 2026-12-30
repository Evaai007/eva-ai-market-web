"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";
import { categories, catalogProducts } from "@/lib/catalog";
import { useLanguage } from "@/components/language-provider";

export default function ProductsPage() {
  const { language } = useLanguage();
  const en = language === "en";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = catalogProducts.filter((p) =>
      (category === "all" || p.category === category) &&
      (!term || [p.name, p.zh, p.description, p.descriptionZh].some((v) => v.toLowerCase().includes(term)))
    );
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [query, category, sort]);

  return <main className="catalog-page">
    <div className="catalog-breadcrumb"><Link href="/">{en ? "Home" : "首页"}</Link><span>/</span>{en ? "Products" : "全部商品"}</div>
    <section className="catalog-heading"><div><span className="eyebrow">EVA AI MARKETPLACE</span><h1>{en ? "Explore products" : "探索数字商品"}</h1><p>{en ? "Browse digital services and product categories." : "浏览数字服务与商品分类。"}</p></div><span className="catalog-total">{results.length} {en ? "items" : "个分类商品"}</span></section>
    <section className="catalog-toolbar">
      <label className="catalog-search"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder={en ? "Search products..." : "搜索商品..."}/>{query && <button onClick={() => setQuery("")} aria-label="Clear search"><X size={15}/></button>}</label>
      <label className="catalog-sort"><SlidersHorizontal size={15}/><select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">{en ? "Featured" : "推荐排序"}</option><option value="name">{en ? "Name A–Z" : "名称 A–Z"}</option></select></label>
    </section>
    <div className="catalog-layout">
      <aside className="catalog-filters"><h2>{en ? "Categories" : "商品分类"}</h2>{categories.map(c => <button key={c.id} className={category === c.id ? "filter-active" : ""} onClick={() => setCategory(c.id)}>{en ? c.en : c.zh}<span>{c.id === "all" ? catalogProducts.length : catalogProducts.filter(p => p.category === c.id).length}</span></button>)}</aside>
      <section className="catalog-results"><div className="catalog-results-head"><b>{en ? "Available categories" : "商品类别"}</b><span>{en ? "Prices and availability are confirmed on each live listing." : "具体价格与库存以正式商品信息为准。"}</span></div>
        {results.length ? <div className="catalog-product-grid">{results.map(p => { const Icon = p.Icon; return <Link className="catalog-product-card" href={"/products/" + p.slug} key={p.slug}><div className="catalog-product-icon"><Icon size={27}/></div><span className="catalog-product-badge">{en ? p.badge : p.badgeZh}</span><h3>{p.name}</h3><p>{en ? p.description : p.descriptionZh}</p><div className="catalog-card-bottom"><span>{en ? "View details" : "查看详情"}</span><ArrowRight size={16}/></div></Link>; })}</div> : <div className="catalog-empty"><Search size={28}/><b>{en ? "No matching products" : "没有找到相关商品"}</b><p>{en ? "Try another keyword or category." : "请尝试其他关键词或分类。"}</p><button onClick={() => {setQuery("");setCategory("all");}}>{en ? "Clear filters" : "清除筛选"}</button></div>}
      </section>
    </div>
    <p className="catalog-disclaimer">{en ? "Illustrative category listings only. No live inventory, prices, or purchase availability are represented until connected to verified marketplace data." : "当前为分类展示示例。连接并验证真实商城数据前，不代表实际库存、价格或可购买状态。"}</p>
  </main>;
}
