"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { getSupabaseClient } from "@/lib/supabase";
import { useLanguage } from "./language-provider";

export function LoginForm() {
  const { language, t } = useLanguage();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const client = await getSupabaseClient();
      if (mode === "login") {
        const { error } = await client.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        const next = new URLSearchParams(window.location.search).get("next") || "/dashboard";
        window.location.assign(next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard");
      } else {
        const { data, error } = await client.auth.signUp({ email: email.trim().toLowerCase(), password });
        if (error) throw error;
        if (!data.session) {
          setMessage(language === "bn" ? "ইমেইল নিশ্চিত করুন, তারপর লগইন করুন।" : "Check your email to confirm your account, then sign in.");
        } else {
          window.location.assign("/dashboard");
        }
      }
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "Authentication failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="auth-card">
      <Link href="/" className="back-link">← {language === "bn" ? "হোমে ফিরে যান" : "Back to home"}</Link>
      <div className="auth-brand"><span className="brand-mark">E</span><span>EVA AI MARKET</span></div>
      <h1>{mode === "login" ? t("signIn") : t("createAccount")}</h1>
      <p className="muted">{language === "bn" ? "আপনার EVA অ্যাকাউন্টে নিরাপদে প্রবেশ করুন।" : "Access your EVA account securely."}</p>
      <div className="auth-tabs">
        <button type="button" className={mode === "login" ? "active" : ""} onClick={() => { setMode("login"); setMessage(""); }}>{t("signIn")}</button>
        <button type="button" className={mode === "signup" ? "active" : ""} onClick={() => { setMode("signup"); setMessage(""); }}>{t("createAccount")}</button>
      </div>
      <form onSubmit={submit}>
        <label>Email address<input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
        <label>Password<input type="password" minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
        <button className="button button-primary auth-submit" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? t("signIn") : t("createAccount")}</button>
      </form>
      {message && <p className="auth-message" role="status">{message}</p>}
      {mode === "login" && <a className="forgot-link" href="/forgot-password.html">Forgot password?</a>}
      <p className="auth-foot">Your existing EVA account is used. No new account database is created.</p>
    </section>
  );
}
