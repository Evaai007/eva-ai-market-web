"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AccountActionState = { error?: string; success?: string };

export async function updateProfile(_prev: AccountActionState, formData: FormData): Promise<AccountActionState> {
  const displayName = String(formData.get("displayName") ?? "").trim();
  if (displayName.length < 2 || displayName.length > 60) return { error: "Name must be between 2 and 60 characters." };
  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) redirect("/login");
  const { error } = await supabase.auth.updateUser({ data: { display_name: displayName } });
  if (error) return { error: "Unable to update your profile. Please try again." };
  return { success: "Your profile has been updated." };
}

export async function updateAccountSettings(_prev: AccountActionState, formData: FormData): Promise<AccountActionState> {
  const password = String(formData.get("password") ?? "");
  const confirmation = String(formData.get("confirmation") ?? "");
  if (!password) return { error: "Enter a new password." };
  if (password.length < 10) return { error: "Use at least 10 characters." };
  if (password !== confirmation) return { error: "Passwords do not match." };
  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) redirect("/login");
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: "Unable to update your password. Please try again." };
  return { success: "Your password has been updated." };
}
