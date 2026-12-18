"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

type Language = "en" | "ar";

const translations = {
  en: {
    home: "Home",
    games: "Games",
    apps: "Apps",
    categories: "Categories",
    search: "Search apps & games...",
    language: "Language",
    about: "About Us",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    contact: "Contact",
    explore: "Explore Store",
    information: "Information",
    description:
      "Your destination for discovering Android games and useful applications. Explore new experiences, find your next favorite, and enjoy the world of Android.",
    exploreGames: "Explore Games",
    exploreApps: "Explore Apps",
    downloadResponsibly: "Download Responsibly",
    safety:
      "Always review app information and permissions before installing APK files. Only install software you trust.",
    allRights: "All rights reserved.",
    madeWith: "Made with",
    forAndroid: "for Android lovers.",
    backToTop: "Back to Top",
    discover: "DISCOVER · PLAY · ENJOY",
  },
  ar: {
    home: "الرئيسية",
    games: "الألعاب",
    apps: "التطبيقات",
    categories: "التصنيفات",
    search: "ابحث عن التطبيقات والألعاب...",
    language: "اللغة",
    about: "من نحن",
    privacy: "سياسة الخصوصية",
    terms: "شروط الاستخدام",
    contact: "اتصل بنا",
    explore: "استكشف المتجر",
    information: "معلومات",
    description:
      "وجهتك لاكتشاف ألعاب أندرويد والتطبيقات المفيدة. استكشف تجارب جديدة واعثر على تطبيقك المفضل واستمتع بعالم أندرويد.",
    exploreGames: "استكشف الألعاب",
    exploreApps: "استكشف التطبيقات",
    downloadResponsibly: "حمّل بمسؤولية",
    safety:
      "راجع دائمًا معلومات التطبيق والأذونات قبل تثبيت ملفات APK. لا تثبّت إلا البرامج التي تثق بها.",
    allRights: "جميع الحقوق محفوظة.",
    madeWith: "صُنع بـ",
    forAndroid: "لمحبي أندرويد.",
    backToTop: "العودة للأعلى",
    discover: "اكتشف · العب · استمتع",
  },
};

type TranslationKey = keyof typeof translations.en;

type LanguageContextType = {
  lang: Language;
  setLang: (language: Language) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("khabar-store-language");

    if (saved === "ar" || saved === "en") {
      setLangState(saved);
    }

    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    localStorage.setItem("khabar-store-language", lang);
  }, [lang, ready]);

  const setLang = (language: Language) => {
    setLangState(language);
  };

  const t = (key: TranslationKey) => translations[lang][key];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}