"use client";

import Link from "next/link";
import { useLanguage } from "./language-provider";

export function SiteHeader() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" href="/" aria-label="EVA AI MARKET home">
          <span className="brand-mark">E</span>
          <span className="brand-copy"><strong>EVA AI MARKET</strong><small>GLOBAL DIGITAL SERVICES</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/">{t("home")}</Link>
          <Link href="/catalog">{t("products")}</Link>
          <a href="https://t.me/evaaimarketshop" target="_blank" rel="noreferrer">{t("support")}</a>
        </nav>
        <div className="nav-actions">
          <div className="language-switch" aria-label="Choose language">
            <button type="button" className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button>
            <button type="button" className={language === "bn" ? "active" : ""} onClick={() => setLanguage("bn")}>বাং</button>
          </div>
          <Link className="button button-small button-outline desktop-login" href="/login">{t("signIn")}</Link>
          <Link className="avatar-link" href="/dashboard" aria-label={t("dashboard")}>↗</Link>
        </div>
      </div>
    </header>
  );
}
