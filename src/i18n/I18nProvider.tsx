import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { EN } from "./en";

export type Lang = "es" | "en";
const STORAGE_KEY = "lang";

interface I18nValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Translates a Spanish source text; texts without a translation stay in Spanish. */
  tr: (text: string) => string;
}

/** Spanish is the source language: the app works without a provider (tests, isolated components). */
const I18nContext = createContext<I18nValue>({ lang: "es", setLang: () => {}, tr: (text) => text });

export const translate = (lang: Lang, text: string) => (lang === "en" ? EN[text] ?? text : text);

const readStoredLang = (): Lang => {
  try {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "es";
  } catch {
    return "es";
  }
};

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  // Spanish unless the visitor chose English: search engines and first visits always get the Spanish site.
  const [lang, setLangState] = useState<Lang>(readStoredLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // private mode: the choice lasts for this visit only
    }
  }, []);

  const value = useMemo<I18nValue>(() => ({ lang, setLang, tr: (text) => translate(lang, text) }), [lang, setLang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => useContext(I18nContext);
