"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, Bot, ChevronDown, Cloud, Code2, Headphones,
  Image as ImageIcon, Languages, Menu, Search, ShieldCheck, Sparkles,
  Video, Wallet, X, Zap
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const categories = [
  { id: "all", zh: "全部商品", en: "All products", icon: Sparkles },
  { id: "chat", zh: "AI 聊天", en: "AI chat", icon: Bot },
  { id: "image", zh: "AI 绘画", en: "AI image", icon: ImageIcon },
  { id: "video", zh: "AI 视频", en: "AI video", icon: Video },
  { id: "productivity", zh: "办公效率", en: "Productivity", icon: Zap },
  { id: "developer", zh: "开发工具", en: "Developer tools", icon: Code2 },
  { id: "cloud", zh: "云服务", en: "Cloud services", icon: Cloud },
];

const products = [
  { id: "assistant", category: "chat", name: "AI Assistant Pro", zh: "AI 智能助手", en: "AI assistant tools", icon: Bot, labelZh: "精选", labelEn: "Featured" },
  { id: "creative", category: "image", name: "AI Creative Studio", zh: "AI 创意设计", en: "AI image & design", icon: ImageIcon, labelZh: "创意", labelEn: "Creative" },
  { id: "video", category: "video", name: "AI Video Studio", zh: "AI 视频工具", en: "AI video creation", icon: Video, labelZh: "视频", labelEn: "Video" },
  { id: "cloud", category: "cloud", name: "Cloud Services", zh: "云端服务", en: "Cloud infrastructure", icon: Cloud, labelZh: "云服务", labelEn: "Cloud" },
  { id: "developer", category: "developer", name: "Developer Toolkit", zh: "开发者工具", en: "Developer utilities", icon: Code2, labelZh: "开发", labelEn: "Developer" },
  { id: "work", category: "productivity", name: "Productivity Suite", zh: "效率办公套件", en: "Work & productivity", icon: Zap, labelZh: "效率", labelEn: "Productivity" },
];

export default function HomePage() {
  const { language, setLanguage } = useLanguage();
  const en = language === "en";
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currency, setCurrency] = useState("USD");

  const t = (zh: string, english: string) => en ? english : zh;
  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const term = query.trim().toLowerCase();
    const matchesSearch = !term || [product.name, product.zh, product.en, product.category].some((value) => value.toLowerCase().includes(term));
    return matchesCategory && matchesSearch;
  }), [activeCategory, query]);

  return (
    <main className="min-h-screen">
      <header className="site-header">
        <button className="mobile-menu-button" type="button" aria-label={t("打开菜单", "Open menu")} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={20}/> : <Menu size={20}/>}
        </button>
        <Link className="brand" href="/" aria-label="EVA AI MARKET home">
          <span className="brand-mark">E</span>
          <span>EVA <b>AI MARKET</b><small>GLOBAL DIGITAL MARKETPLACE</small></span>
        </Link>
        <label className="header-search">
          <Search size={17}/>
          <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label={t("搜索商品", "Search products")} placeholder={t("搜索 AI 产品、服务或品牌...", "Search AI products, services or brands...")}/>
          {query && <button type="button" aria-label={t("清除搜索", "Clear search")} onClick={() => setQuery("")}><X size={14}/></button>}
        </label>
        <nav className="header-actions">
          <button className="language-toggle" type="button" onClick={() => setLanguage(en ? "zh" : "en")} aria-label={t("切换到英文", "Switch to Chinese")}><Languages size={15}/>{en ? "中文" : "EN"}</button>
          <label className="currency-select"><span>{currency}</span><ChevronDown size={13}/><select aria-label={t("选择货币", "Select currency")} value={currency} onChange={(event) => setCurrency(event.target.value)}><option>USD</option><option>CNY</option><option>EUR</option><option>GBP</option></select></label>
          <a className="login-link" href="#login">{t("登录", "Log in")}</a>
          <a className="register-btn" href="#register">{t("注册", "Create account")}</a>
        </nav>
      </header>

      {mobileMenuOpen && <button className="mobile-menu-backdrop" aria-label={t("关闭菜单", "Close menu")} onClick={() => setMobileMenuOpen(false)}/>}
      <div className="layout">
        <aside className={`sidebar ${mobileMenuOpen ? "sidebar-open" : ""}`}>
          <p className="side-heading">{t("商品分类", "CATEGORIES")}</p>
          {categories.map(({id, zh, en: categoryEn, icon: Icon}) => (
            <button className={`side-link ${activeCategory === id ? "side-link-active" : ""}`} type="button" key={id} onClick={() => { setActiveCategory(id); setMobileMenuOpen(false); }}>
              <Icon size={17}/><span>{t(zh, categoryEn)}</span>
            </button>
          ))}
          <div className="sidebar-help"><Headphones size={19}/><b>{t("需要帮助？", "Need help?")}</b><span>{t("我们的团队随时为您服务", "Our team is here to help")}</span><a href="#support">{t("联系客服", "Contact support")} <ArrowRight size={13}/></a></div>
        </aside>

        <section className="content">
          <section className="hero">
            <div className="hero-copy">
              <span className="eyebrow"><Sparkles size={14}/> NEXT-GEN DIGITAL MARKETPLACE</span>
              <h1>{t("探索 AI 的", "Explore the")}<br/><em>{t("无限可能", "possibilities of AI")}</em></h1>
              <p>{t("精选全球 AI 工具与数字服务", "Discover selected AI tools and digital services worldwide")}<br/>{t("简单选购，轻松开启数字体验。", "Find the tools you need, all in one place.")}</p>
              <a className="hero-cta" href="#products">{t("探索产品", "Explore products")} <ArrowRight size={16}/></a>
              <div className="hero-assurance"><ShieldCheck size={14}/>{t("清晰信息 · 可靠支持 · 安全体验", "Clear information · Helpful support · Secure experience")}</div>
            </div>
            <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="cloud-core"><Cloud size={76}/><Sparkles className="spark" size={24}/></div><span className="float-chip chip-a">AI POWERED</span><span className="float-chip chip-b">GLOBAL ACCESS</span></div>
          </section>

          <section className="features" aria-label={t("服务优势", "Service benefits")}>
            <div><ShieldCheck/><span><b>{t("信息透明", "Clear information")}</b><small>{t("产品详情清晰", "Detailed product info")}</small></span></div>
            <div><BadgeCheck/><span><b>{t("订单可查", "Trackable orders")}</b><small>{t("订单状态可追踪", "Order status updates")}</small></span></div>
            <div><Headphones/><span><b>{t("客户支持", "Customer support")}</b><small>{t("提供售前售后帮助", "Pre- and post-sale help")}</small></span></div>
            <div><Wallet/><span><b>{t("安全结算", "Secure checkout")}</b><small>{t("付款状态核验", "Payment verification")}</small></span></div>
          </section>

          <section className="products-section" id="products">
            <div className="section-title"><div><span className="eyebrow">HANDPICKED FOR YOU</span><h2>{t("热门产品", "Popular products")} <small>{t("探索数字服务", "Explore digital services")}</small></h2></div><span className="catalog-count">{filteredProducts.length} {t("个类别", "categories")}</span></div>
            <div className="category-chips">
              {categories.map(({id, zh, en: categoryEn}) => <button type="button" key={id} className={`category-chip ${activeCategory === id ? "category-chip-active" : ""}`} onClick={() => setActiveCategory(id)}>{t(zh, categoryEn)}</button>)}
            </div>
            {filteredProducts.length ? <div className="product-grid">{filteredProducts.map(({id, name, zh, en: description, icon: Icon, labelZh, labelEn}) => <article className="product-card" key={id}><div className="product-icon"><Icon size={27}/></div><span className="product-tag">{t(labelZh, labelEn)}</span><h3>{name}</h3><p>{t(zh, description)}</p><div className="product-bottom"><b>{t("价格待公布", "Price to be announced")}</b><span>{t("以商品详情为准", "See product details")}</span></div></article>)}</div> : <div className="empty-results"><Search size={24}/><b>{t("未找到相关商品", "No matching products")}</b><span>{t("请尝试其他关键词或分类。", "Try another search term or category.")}</span><button type="button" onClick={() => {setQuery("");setActiveCategory("all");}}>{t("清除筛选", "Clear filters")}</button></div>}
          </section>

          <section className="bottom-panels">
            <div className="wallet-panel"><div className="wallet-icon"><Wallet/></div><div><b>{t("我的钱包", "My wallet")}</b><p>{t("登录后查看余额与交易记录", "Sign in to view your balance and transactions")}</p><small>{t("账户余额与交易明细将安全显示。", "Your balance and transaction history will appear securely.")}</small></div><a href="#login">{t("登录", "Sign in")} <ArrowRight size={15}/></a></div>
            <div className="trust-panel"><b>{t("为全球用户提供数字服务", "Digital services for customers worldwide")}</b><p>{t("中文与英文界面，方便浏览与选购。", "Browse and shop with Chinese and English support.")}</p><span>{t("清晰 · 可靠 · 便捷", "Clear · Reliable · Convenient")}</span></div>
          </section>
          <footer className="footer"><span>© {new Date().getFullYear()} EVA AI MARKET</span><span>{t("全球数字商品市场", "Global Digital Marketplace")} · 中文 / English</span><a href="#support">{t("帮助与支持", "Help & support")}</a></footer>
        </section>
      </div>
    </main>
  );
}
