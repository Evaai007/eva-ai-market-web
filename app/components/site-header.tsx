"use client";
import Link from "next/link";
import { languageOptions, useLanguage } from "./language-provider";
export function SiteHeader() {
  const { language, setLanguage, t } = useLanguage();
  return <header className="site-header"><div className="container nav-wrap">
    <Link className="brand" href="/" aria-label="EVA AI MARKET home"><span className="brand-mark">E</span><span className="brand-copy"><strong>EVA AI MARKET</strong><small>GLOBAL DIGITAL SERVICES</small></span></Link>
    <nav className="desktop-nav" aria-label="Main navigation"><Link href="/">{t("home")}</Link><Link href="/catalog">{t("products")}</Link><Link href="/orders">{t("orders")}</Link><a href="https://t.me/evaaimarketshop" target="_blank" rel="noreferrer">{t("support")}</a></nav>
    <div className="nav-actions"><Link className="cart-link" href="/cart" aria-label="Shopping cart">🛒</Link>
      <label className="language-picker"><span className="sr-only">Select language</span><select aria-label="Select language" value={language} onChange={event => setLanguage(event.target.value as typeof language)}>{languageOptions.map(option => <option key={option.code} value={option.code}>{option.native}</option>)}</select></label>
      <Link className="button button-small button-outline desktop-login" href="/login">{t("signIn")}</Link><Link className="avatar-link" href="/dashboard" aria-label={t("dashboard")}>↗</Link>
    </div></div></header>;
}
