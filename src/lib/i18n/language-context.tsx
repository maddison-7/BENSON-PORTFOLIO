"use client";

import { createContext, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { translations, type Lang, type Translations } from "./translations";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "portfolio-lang";

const emptySubscribe = () => () => {};
const getServerSnapshot = (): Lang => "en";
const getStoredSnapshot = (): Lang => {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "en" || stored === "sw" ? stored : "en";
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const storedLang = useSyncExternalStore(emptySubscribe, getStoredSnapshot, getServerSnapshot);
  const [override, setOverride] = useState<Lang | null>(null);
  const lang = override ?? storedLang;

  const setLang = (next: Lang) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    setOverride(next);
  };

  const value = useMemo(() => ({ lang, setLang, t: translations[lang] }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
