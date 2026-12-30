"use client";

import { useActionState } from "react";
import { useLanguage } from "@/components/language-provider";
import Link from "next/link";
import { signIn, signUp, requestPasswordReset, updatePassword, type AuthState } from "@/app/auth/actions";

type Mode = "login" | "register" | "forgot" | "reset";
const actions = { login: signIn, register: signUp, forgot: requestPasswordReset, reset: updatePassword };

export function AuthForm({ mode }: { mode: Mode }) {
  const { language } = useLanguage();
  const en = language === "en";
  const [state, action, pending] = useActionState<AuthState, FormData>(actions[mode], {});
  const labels = {
    login: { title: "Welcome back", subtitle: "Sign in to your EVA AI MARKET account", button: "Sign in" },
    register: { title: "Create your account", subtitle: "Join EVA AI MARKET", button: "Create account" },
    forgot: { title: "Reset your password", subtitle: "We will email you a secure reset link", button: "Send reset link" },
    reset: { title: "Choose a new password", subtitle: "Use at least 10 characters", button: "Update password" },
  }[mode];
  const text = (zh: string, english: string) => en ? english : zh;
  return <form action={action} className="auth-form">
    <h1>{text(({login:"欢迎回来",register:"创建账户",forgot:"重置密码",reset:"设置新密码"})[mode], labels.title)}</h1><p>{text(({login:"登录您的 EVA AI MARKET 账户",register:"加入 EVA AI MARKET",forgot:"我们将向您发送安全重置链接",reset:"新密码至少需要 10 个字符"})[mode], labels.subtitle)}</p>
    {mode !== "reset" && <label>{text("电子邮箱", "Email address")}<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label>}
    {(mode === "login" || mode === "register") && <label>{text("密码", "Password")}<input name="password" type="password" minLength={mode === "register" ? 10 : 1} autoComplete={mode === "login" ? "current-password" : "new-password"} required/></label>}
    {mode === "reset" && <label>{text("新密码", "New password")}<input name="password" type="password" minLength={10} autoComplete="new-password" required/></label>}
    {state.error && <div className="auth-message auth-error" role="alert">{state.error}</div>}
    {state.success && <div className="auth-message auth-success" role="status">{state.success}</div>}
    <button className="auth-submit" type="submit" disabled={pending}>{pending ? text("请稍候…", "Please wait…") : text(({login:"登录",register:"创建账户",forgot:"发送重置链接",reset:"更新密码"})[mode], labels.button)}</button>
    <div className="auth-links">
      {mode === "login" && <><Link href="/forgot-password">{text("忘记密码？", "Forgot password?")}</Link><span>{text("还没有账户？", "New here?")} <Link href="/register">{text("创建账户", "Create an account")}</Link></span></>}
      {mode === "register" && <span>{text("已有账户？", "Already registered?")} <Link href="/login">{text("登录", "Sign in")}</Link></span>}
      {(mode === "forgot" || mode === "reset") && <Link href="/login">{text("返回登录", "Back to sign in")}</Link>}
    </div>
    <small className="auth-terms">{text("继续即表示您同意商城服务条款与隐私政策。", "By continuing, you agree to the marketplace terms and privacy policy.")}</small>
  </form>;
}
