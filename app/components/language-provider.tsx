"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export const languageOptions = [
  { code: "en", label: "English", native: "English" },
  { code: "zh", label: "Chinese (Simplified)", native: "简体中文" },
  { code: "ja", label: "Japanese", native: "日本語" },
  { code: "ko", label: "Korean", native: "한국어" },
  { code: "es", label: "Spanish", native: "Español" },
  { code: "fr", label: "French", native: "Français" },
  { code: "de", label: "German", native: "Deutsch" },
  { code: "pt", label: "Portuguese", native: "Português" },
  { code: "ar", label: "Arabic", native: "العربية" },
  { code: "ru", label: "Russian", native: "Русский" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "bn", label: "Bengali", native: "বাংলা" }
] as const;
export type Language = typeof languageOptions[number]["code"];
type Copy = Record<string, Partial<Record<Language, string>>>;
const dictionary: Copy = {
  home: { en: "Home", zh: "首页", ja: "ホーム", ko: "홈", es: "Inicio", fr: "Accueil", de: "Startseite", pt: "Início", ar: "الرئيسية", ru: "Главная", hi: "होम", bn: "হোম" },
  products: { en: "Products", zh: "产品", ja: "商品", ko: "제품", es: "Productos", fr: "Produits", de: "Produkte", pt: "Produtos", ar: "المنتجات", ru: "Товары", hi: "उत्पाद", bn: "প্রোডাক্ট" },
  orders: { en: "Orders", zh: "订单", ja: "订单", ko: "주문", es: "Pedidos", fr: "Commandes", de: "Bestellungen", pt: "Pedidos", ar: "الطلبات", ru: "Заказы", hi: "ऑर्डर", bn: "অর্ডার" },
  support: { en: "Support", zh: "客服支持", ja: "サポート", ko: "고객 지원", es: "Soporte", fr: "Assistance", de: "Support", pt: "Suporte", ar: "الدعم", ru: "Поддержка", hi: "सहायता", bn: "সাপোর্ট" },
  signIn: { en: "Sign in", zh: "登录", ja: "ログイン", ko: "로그인", es: "Iniciar sesión", fr: "Se connecter", de: "Anmelden", pt: "Entrar", ar: "تسجيل الدخول", ru: "Войти", hi: "साइन इन", bn: "লগইন" },
  createAccount: { en: "Create account", zh: "创建账户", ja: "アカウント作成", ko: "계정 만들기", es: "Crear cuenta", fr: "Créer un compte", de: "Konto erstellen", pt: "Criar conta", ar: "إنشاء حساب", ru: "Создать аккаунт", hi: "खाता बनाएं", bn: "অ্যাকাউন্ট খুলুন" },
  dashboard: { en: "Dashboard", zh: "控制面板", ja: "ダッシュボード", ko: "대시보드", es: "Panel", fr: "Tableau de bord", de: "Dashboard", pt: "Painel", ar: "لوحة التحكم", ru: "Панель", hi: "डैशबोर्ड", bn: "ড্যাশবোর্ড" },
  catalog: { en: "Product catalog", zh: "产品目录", ja: "商品カタログ", ko: "제품 카탈로그", es: "Catálogo", fr: "Catalogue", de: "Produktkatalog", pt: "Catálogo", ar: "كتالوج المنتجات", ru: "Каталог товаров", hi: "उत्पाद सूची", bn: "প্রোডাক্ট ক্যাটালগ" },
  explore: { en: "Explore our products", zh: "探索我们的产品", ja: "商品を見る", ko: "제품 둘러보기", es: "Explora nuestros productos", fr: "Découvrez nos produits", de: "Produkte entdecken", pt: "Explore nossos produtos", ar: "اكتشف منتجاتنا", ru: "Изучите наши товары", hi: "हमारे उत्पाद देखें", bn: "আমাদের প্রোডাক্ট দেখুন" },
  search: { en: "Search products...", zh: "搜索产品...", ja: "商品を検索...", ko: "제품 검색...", es: "Buscar productos...", fr: "Rechercher...", de: "Produkte suchen...", pt: "Buscar produtos...", ar: "ابحث عن المنتجات...", ru: "Поиск товаров...", hi: "उत्पाद खोजें...", bn: "প্রোডাক্ট খুঁজুন..." },
  all: { en: "All products", zh: "全部产品", ja: "すべて", ko: "전체 제품", es: "Todos", fr: "Tous les produits", de: "Alle Produkte", pt: "Todos", ar: "كل المنتجات", ru: "Все товары", hi: "सभी उत्पाद", bn: "সব প্রোডাক্ট" },
  loading: { en: "Loading products...", zh: "正在加载产品...", bn: "প্রোডাক্ট লোড হচ্ছে..." },
  empty: { en: "No products found", zh: "未找到产品", bn: "কোনো প্রোডাক্ট পাওয়া যায়নি" },
  retry: { en: "Try again", zh: "重试", bn: "আবার চেষ্টা করুন" },
  details: { en: "View details", zh: "查看详情", bn: "বিস্তারিত দেখুন" },
  unavailable: { en: "Product information is temporarily unavailable.", zh: "产品信息暂时无法获取。", bn: "প্রোডাক্টের তথ্য সাময়িকভাবে পাওয়া যাচ্ছে না।" },
  back: { en: "Back to products", zh: "返回产品列表", bn: "প্রোডাক্টে ফিরে যান" },
  description: { en: "Product information", zh: "产品信息", bn: "প্রোডাক্টের তথ্য" },
  price: { en: "Price", zh: "价格", bn: "দাম" },
  stock: { en: "Availability", zh: "库存状态", bn: "স্টক" },
  available: { en: "Available", zh: "有货", bn: "পাওয়া যাচ্ছে" },
  limited: { en: "Limited stock", zh: "库存有限", bn: "সীমিত স্টক" },
  contact: { en: "Contact support", zh: "联系客服", bn: "সাপোর্টে যোগাযোগ" }
};
type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; t: (key: keyof typeof dictionary) => string };
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  useEffect(() => {
    const stored = window.localStorage.getItem("eva-language");
    if (languageOptions.some(option => option.code === stored)) setLanguageState(stored as Language);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);
  const setLanguage = (next: Language) => {
    setLanguageState(next);
    window.localStorage.setItem("eva-language", next);
  };
  const value = useMemo(() => ({ language, setLanguage, t: (key: keyof typeof dictionary) => dictionary[key]?.[language] ?? dictionary[key]?.en ?? key }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
