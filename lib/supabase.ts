"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let clientPromise: Promise<SupabaseClient> | null = null;

export function getSupabaseClient() {
  if (!clientPromise) {
    clientPromise = fetch("/api/config", { cache: "no-store" })
      .then(async (response) => {
        const config = await response.json();
        if (!response.ok || !config.url || !config.anonKey) {
          throw new Error(config.error || "Account service is not configured for this environment.");
        }
        return createClient(config.url, config.anonKey, {
          auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
        });
      })
      .catch((error) => {
        clientPromise = null;
        throw error;
      });
  }
  return clientPromise;
}
