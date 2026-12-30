"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/language-provider";
import { signOut } from "@/app/auth/actions";
import { LayoutDashboard, Package, Tags, Users, ShoppingCart, BadgeDollarSign, MessageSquareQuote, ShieldCheck, ArrowLeft, LockKeyhole } from "lucide-react";

const nav = [
  { href: "/admin", en: "Overview", zh: "管理概览", Icon: LayoutDashboard },
  { href: "/admin/products", en: "Products", zh: "商品管理", Icon: Package },
  { href: "/admin/pricing", en: "Pricing", zh: "价格管理", Icon: Tags },
  { href: "/admin/customers", en: "Customers", zh: "客户管理", Icon: Users },
  { href: "/admin/orders", en: "Orders", zh: "订单管理", Icon: ShoppingCart },
  { href: "/admin/deposits", en: "Deposits", zh: "充值审核", Icon: BadgeDollarSign },
  { href: "/admin/reviews", en: "Reviews", zh: "评价管理", Icon: MessageSquareQuote },
];

export function AdminShell({ email, children }: { email: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const en = language === "en";
  const t = (zh: string, english: string) => en ? english : zh;
  return <main className="admin-area">
    <header className="admin-topbar">
      <Link href="/" className="admin-brand"><span className="brand-mark">E</span><span>EVA AI MARKET<small>SECURE ADMIN</small></span></Link>
      <div className="admin-top-actions"><span className="admin-secure-label"><LockKeyhole size={13}/>{t("安全管理会话","Verified admin session")}</span><span className="admin-email">{email}</span><button className="admin-language" onClick={() => setLanguage(en ? "zh" : "en")}>{en ? "中文" : "EN"}</button><form action={signOut}><button className="admin-logout">{t("退出","Sign out")}</button></form></div>
    </header>
    <div className="admin-layout">
      <aside className="admin-sidebar"><div className="admin-sidebar-title">{t("管理中心","MANAGEMENT")}</div><nav>{nav.map(({href,en:label,zh,Icon}) => <Link key={href} href={href} className={pathname === href ? "admin-nav-active" : ""}><Icon size={17}/>{t(zh,label)}</Link>)}</nav><Link href="/dashboard" className="admin-back"><ArrowLeft size={15}/>{t("客户中心","Customer center")}</Link><div className="admin-security-note"><ShieldCheck size={18}/><b>{t("受保护的区域","Protected area")}</b><span>{t("仅允许服务器授权的管理员访问。","Only server-authorized administrators can access this area.")}</span></div></aside>
      <section className="admin-content">{children}<footer className="admin-footer">EVA AI MARKET · ADMIN CONSOLE · {new Date().getFullYear()}</footer></section>
    </div>
  </main>;
}
