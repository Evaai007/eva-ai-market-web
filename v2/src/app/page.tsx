import { ArrowRight, BadgeCheck, Bot, Cloud, Headphones, Search, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { LanguageToggle } from "@/components/language-toggle";

const products = [
  { icon: Bot, name: "AI Assistant Pro", category: "AI 助手 · AI Assistant", price: "—", tag: "精选" },
  { icon: Sparkles, name: "AI Creative Studio", category: "图像与设计 · Creative", price: "—", tag: "新品" },
  { icon: Cloud, name: "Cloud Services", category: "云服务 · Cloud", price: "—", tag: "企业" },
  { icon: ShieldCheck, name: "Developer Tools", category: "开发工具 · Developer", price: "—", tag: "热门" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="site-header">
        <a className="brand" href="/" aria-label="EVA AI MARKET home"><span className="brand-mark">E</span><span>EVA <b>AI MARKET</b><small>GLOBAL DIGITAL MARKETPLACE</small></span></a>
        <div className="header-search"><Search size={17}/><input aria-label="Search products" placeholder="搜索 AI 产品、服务或品牌 / Search products..."/></div>
        <nav className="header-actions"><LanguageToggle/><button className="currency">USD⌄</button><a className="login-link" href="#login">登录 / Login</a><a className="register-btn" href="#register">注册 / Register</a></nav>
      </header>
      <div className="layout">
        <aside className="sidebar">
          <p className="side-heading">商品分类 / CATEGORIES</p>
          {["AI 聊天 · AI Chat","AI 绘画 · AI Image","AI 视频 · AI Video","办公效率 · Productivity","开发工具 · Developer","云服务 · Cloud Services","数字订阅 · Subscriptions"].map((x,i)=><a className="side-link" href="#products" key={x}><span>{["✦","◈","▣","⌘","⌁","☁","◇"][i]}</span>{x}</a>)}
          <div className="sidebar-help"><Headphones size={19}/><b>需要帮助？</b><span>Need assistance?</span><a href="#support">联系客服 <ArrowRight size={13}/></a></div>
        </aside>
        <section className="content">
          <section className="hero">
            <div className="hero-copy"><span className="eyebrow"><Sparkles size={14}/> NEXT-GEN DIGITAL MARKETPLACE</span><h1>探索 AI 的<br/><em>无限可能</em></h1><p>精选全球 AI 工具与数字服务<br/>Discover premium AI tools and digital services worldwide.</p><a className="hero-cta" href="#products">探索产品 / Explore products <ArrowRight size={16}/></a></div>
            <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="cloud-core"><Cloud size={76}/><Sparkles className="spark" size={24}/></div><span className="float-chip chip-a">AI POWERED</span><span className="float-chip chip-b">GLOBAL ACCESS</span></div>
          </section>
          <section className="features">
            <div><ShieldCheck/><span><b>品质保障</b><small>Trusted quality</small></span></div><div><BadgeCheck/><span><b>快速交付</b><small>Fast delivery</small></span></div><div><Headphones/><span><b>专业支持</b><small>Expert support</small></span></div><div><Wallet/><span><b>安全结算</b><small>Secure checkout</small></span></div>
          </section>
          <section className="products-section" id="products"><div className="section-title"><div><span className="eyebrow">HANDPICKED FOR YOU</span><h2>热门产品 <small>Popular products</small></h2></div><a href="#products">查看全部 / View all <ArrowRight size={15}/></a></div><div className="product-grid">{products.map(({icon:Icon,name,category,price,tag})=><article className="product-card" key={name}><div className="product-icon"><Icon size={27}/></div><span className="product-tag">{tag}</span><h3>{name}</h3><p>{category}</p><div className="product-bottom"><b>{price}</b><span>价格待配置 / Price pending</span></div></article>)}</div></section>
          <section className="bottom-panels"><div className="wallet-panel"><div className="wallet-icon"><Wallet/></div><div><b>我的钱包 / My Wallet</b><p>登录后查看余额与交易记录</p><small>Sign in to view your balance and transactions.</small></div><a href="#login">登录 / Login <ArrowRight size={15}/></a></div><div className="trust-panel"><b>为全球用户提供数字服务</b><p>Digital services for customers worldwide.</p><span>中文 · English　|　安全 · 可靠 · 便捷</span></div></section>
          <footer className="footer"><span>© {new Date().getFullYear()} EVA AI MARKET</span><span>Global Digital Marketplace · 中文 / English</span><a href="#support">Support</a></footer>
        </section>
      </div>
    </main>
  );
}
