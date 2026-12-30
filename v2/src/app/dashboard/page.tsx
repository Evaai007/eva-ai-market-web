import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (error || !claims?.sub) redirect("/login");
  const email = typeof claims.email === "string" ? claims.email : "Account";
  return <main className="dashboard-page"><section className="dashboard-card"><span className="eyebrow">EVA AI MARKET · ACCOUNT</span><h1>Welcome to your dashboard</h1><p>Signed in as <b>{email}</b></p><div className="dashboard-links"><Link href="/products">Browse products →</Link><Link href="/">Marketplace home →</Link></div><form action={signOut}><button className="auth-submit" type="submit">Sign out</button></form></section></main>;
}
