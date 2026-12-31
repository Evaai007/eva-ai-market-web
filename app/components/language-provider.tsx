"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Language = "en" | "bn";
type Dictionary = Record<string, { en: string; bn: string }>;

const dictionary: Dictionary = {
  catalog: { en: "Product catalog", bn: "প্রোডাক্ট ক্যাটালগ" },
  explore: { en: "Explore our products", bn: "আমাদের প্রোডাক্ট দেখুন" },
  search: { en: "Search products...", bn: "প্রোডাক্ট খুঁজুন..." },
  all: { en: "All products", bn: "সব প্রোডাক্ট" },
  loading: { en: "Loading products...", bn: "প্রোডাক্ট লোড হচ্ছে..." },
  empty: { en: "No products found", bn: "কোনো প্রোডাক্ট পাওয়া যায়নি" },
  retry: { en: "Try again", bn: "আবার চেষ্টা করুন" },
  details: { en: "View details", bn: "বিস্তারিত দেখুন" },
  from: { en: "From", bn: "শুরু" },
  signIn: { en: "Sign in", bn: "লগইন" },
  createAccount: { en: "Create account", bn: "অ্যাকাউন্ট খুলুন" },
  dashboard: { en: "Dashboard", bn: "ড্যাশবোর্ড" },
  home: { en: "Home", bn: "হোম" },
  products: { en: "Products", bn: "প্রোডাক্ট" },
  support: { en: "Support", bn: "সাপোর্ট" },
  secure: { en: "Secure checkout", bn: "নিরাপদ চেকআউট" },
  unavailable: { en: "Product information is temporarily unavailable.", bn: "প্রোডাক্টের তথ্য সাময়িকভাবে পাওয়া যাচ্ছে না।" },
  back: { en: "Back to products", bn: "প্রোডাক্টে ফিরে যান" },
  description: { en: "Product information", bn: "প্রোডাক্টের তথ্য" },
  price: { en: "Price", bn: "দাম" },
  stock: { en: "Availability", bn: "স্টক" },
  available: { en: "Available", bn: "পাওয়া যাচ্ছে" },
  limited: { en: "Limited stock", bn: "সীমিত স্টক" },
  contact: { en: "Contact support", bn: "সাপোর্টে যোগাযোগ" }
};

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: keyof typeof dictionary) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem("eva-language");
    if (stored === "bn" || stored === "en") setLanguageState(stored);
  }, []);

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    window.localStorage.setItem("eva-language", next);
    document.documentElement.lang = next;
  };

  const value = useMemo(() => ({
    language,
    setLanguage,
    t: (key: keyof typeof dictionary) => dictionary[key]?.[language] ?? key
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
