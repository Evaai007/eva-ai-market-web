"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/language-provider";
import { signOut } from "@/app/auth/actions";
import { UserRound, LayoutDashboard, ShoppingBag, Wallet, ArrowDownToLine, Settings, ShieldCheck, CircleHelp } from "lucide-react";

const items = [
  { href: "/dashboard", key: "overview", zh: "账户概览", en: "Overview", Icon: LayoutDashboard },
  { href: "/dashboard/profile", key: "profile", zh: "个人资料", en: "Profile", Icon: UserRound },
  { href: "/dashboard/orders", key: "orders", zh: "我的订单", en: "My orders", Icon: ShoppingBag },
  { href: "/dashboard/wallet", key: "wallet", zh: "我的钱包", en: "My wallet", Icon: Wallet },
  { href: "/dashboard/deposits", key: "deposits", zh: "充值记录", en: "Deposits", Icon: ArrowDownToLine },
  { href: "/dashboard/settings", key: "settings", zh: "账户设置", en: "Settings", Icon: Settings },
];

export function DashboardShell({ email, name, children }: { email: string; name: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const en = language === "en";
  const t = (zh: string, english: string) => en ? english : zh;
  return <main className="account-area">
    <header className="account-topbar"><Link href="/" className="account-brand"><span className="brand-mark">E</span><span>EVA AI MARKET<small> CUSTOMER CENTER</small></span></Link><div className="account-top-actions"><button type="button" className="account-language" onClick={() => setLanguage(en ? "zh" : "en")}>{en ? "中文" : "EN"}</button><span className="account-email">{email}</span><form action={signOut}><button className="account-logout" type="submit">{t("退出登录","Sign out")}</button></form></div></header>
    <div className="account-layout"><aside className="account-sidebar"><div className="account-user"><div className="account-avatar">{(name || email).slice(0,1).toUpperCase()}</div><div><b>{name || t("尊敬的客户","Customer")}</b><small>{email}</small></div></div><p className="account-nav-label">{t("账户中心","ACCOUNT CENTER")}</p><nav>{items.map(({href,key,zh,en:label,Icon}) => <Link key={key} href={href} className={pathname === href ? "account-nav-active" : ""}><Icon size={17}/>{t(zh,label)}</Link>)}</nav><div className="account-help"><CircleHelp size={18}/><b>{t("需要帮助？","Need help?")}</b><span>{t("联系官方客服获取支持。","Contact our official support team.")}</span><a href="https://t.me/evaaimarketshop" target="_blank" rel="noreferrer">{t("联系支持","Contact support")} ↗</a></div></aside><section className="account-content">{children}<footer className="account-footer">© {new Date().getFullYear()} EVA AI MARKET · {t("安全客户中心","Secure customer center")}</footer></section></div>
  </main>;
}
