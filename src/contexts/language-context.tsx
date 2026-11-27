"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { type Lang, ALL_LANGS, isRtl } from "@/config/text/languages";

export type { Lang };

interface LanguageContextValue {
  lang: Lang;
  setLanguage: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLanguage: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const stored = localStorage.getItem("lang") as Lang | null;
    if (stored && ALL_LANGS.includes(stored)) {
      setLang(stored);
    }
  }, []);

  const setLanguage = useCallback((newLang: Lang) => {
    setLang(newLang);
    localStorage.setItem("lang", newLang);
    if (typeof document !== "undefined") {
      document.documentElement.lang = newLang;
      document.documentElement.dir = isRtl(newLang) ? "rtl" : "ltr";
    }
    window.dispatchEvent(new Event("language-changed"));
  }, []);

  useEffect(() => {
    const handler = () => {
      const stored = localStorage.getItem("lang") as Lang | null;
      if (stored && ALL_LANGS.includes(stored)) {
        setLang(stored);
      }
    };
    window.addEventListener("language-changed", handler);
    return () => window.removeEventListener("language-changed", handler);
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useLanguageText<T>(textMap: Record<Lang, T>): T {
  const { lang } = useLanguage();
  return textMap[lang] ?? textMap.en;
}
