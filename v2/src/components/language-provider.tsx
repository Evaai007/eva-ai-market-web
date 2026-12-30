"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Language = "zh" | "en";
type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void };
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("zh");
  useEffect(() => {
    const saved = window.localStorage.getItem("eva-v2-language");
    if (saved === "zh" || saved === "en") setLanguageState(saved);
  }, []);
  const value = useMemo(() => ({
    language,
    setLanguage(next: Language) {
      window.localStorage.setItem("eva-v2-language", next);
      setLanguageState(next);
      document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
    },
  }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used within LanguageProvider");
  return value;
}
