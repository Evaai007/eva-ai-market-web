"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signIn, signUp, requestPasswordReset, updatePassword, type AuthState } from "@/app/auth/actions";

type Mode = "login" | "register" | "forgot" | "reset";
const actions = { login: signIn, register: signUp, forgot: requestPasswordReset, reset: updatePassword };

export function AuthForm({ mode }: { mode: Mode }) {
  const [state, action, pending] = useActionState<AuthState, FormData>(actions[mode], {});
  const labels = {
    login: { title: "Welcome back", subtitle: "Sign in to your EVA AI MARKET account", button: "Sign in" },
    register: { title: "Create your account", subtitle: "Join EVA AI MARKET", button: "Create account" },
    forgot: { title: "Reset your password", subtitle: "We will email you a secure reset link", button: "Send reset link" },
    reset: { title: "Choose a new password", subtitle: "Use at least 10 characters", button: "Update password" },
  }[mode];
  return <form action={action} className="auth-form">
    <h1>{labels.title}</h1><p>{labels.subtitle}</p>
    {mode !== "reset" && <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label>}
    {(mode === "login" || mode === "register") && <label>Password<input name="password" type="password" minLength={mode === "register" ? 10 : 1} autoComplete={mode === "login" ? "current-password" : "new-password"} required/></label>}
    {mode === "reset" && <label>New password<input name="password" type="password" minLength={10} autoComplete="new-password" required/></label>}
    {state.error && <div className="auth-message auth-error" role="alert">{state.error}</div>}
    {state.success && <div className="auth-message auth-success" role="status">{state.success}</div>}
    <button className="auth-submit" type="submit" disabled={pending}>{pending ? "Please wait…" : labels.button}</button>
    <div className="auth-links">
      {mode === "login" && <><Link href="/forgot-password">Forgot password?</Link><span>New here? <Link href="/register">Create an account</Link></span></>}
      {mode === "register" && <span>Already registered? <Link href="/login">Sign in</Link></span>}
      {(mode === "forgot" || mode === "reset") && <Link href="/login">Back to sign in</Link>}
    </div>
    <small className="auth-terms">By continuing, you agree to the marketplace terms and privacy policy.</small>
  </form>;
}
