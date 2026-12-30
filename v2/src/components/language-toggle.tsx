"use client";
import { Languages } from "lucide-react";
import { useLanguage } from "./language-provider";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  return <button className="language-toggle" type="button" onClick={() => setLanguage(language === "zh" ? "en" : "zh")} aria-label={language === "zh" ? "Switch to English" : "切换到中文"}><Languages size={15}/>{language === "zh" ? "EN" : "中文"}</button>;
}
