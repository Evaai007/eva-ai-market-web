import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type VerifiedAdmin = {
  id: string;
  email: string;
};

function getAdminAllowlist(): Set<string> {
  return new Set(
    (process.env.ADMIN_EMAILS ?? "")
      .split(",")
      .map((value) => value.trim().toLowerCase())
      .filter(Boolean),
  );
}

/**
 * Authorization is based only on a server-controlled environment allowlist.
 * Never replace this with user_metadata or client-provided role values.
 */
export async function requireAdmin(): Promise<VerifiedAdmin> {
  const allowlist = getAdminAllowlist();
  if (allowlist.size === 0) redirect("/dashboard?notice=admin-not-configured");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  const user = data.user;

  if (error || !user) redirect("/login?next=/admin");
  if (!user.email || !user.email_confirmed_at) redirect("/login?next=/admin");
  const email = user.email.trim().toLowerCase();
  if (!allowlist.has(email)) redirect("/dashboard?notice=admin-access-required");

  return { id: user.id, email };
}
