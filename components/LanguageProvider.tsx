"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { LanguageContext } from "@/hooks/use-language";
import { LANGUAGE_STORAGE_KEY, translate, type Language, type TranslationKey, type TranslationValues } from "@/lib/i18n";

function readLanguage(): Language {
  try { return localStorage.getItem(LANGUAGE_STORAGE_KEY) === "en" ? "en" : "id"; }
  catch { return "id"; }
}
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, updateLang] = useState<Language>("id");
  useEffect(() => {
    const sync = () => updateLang(readLanguage());
    sync();
    function storage(event: StorageEvent) {
      if (event.key === LANGUAGE_STORAGE_KEY || event.key === null) sync();
    }
    window.addEventListener("storage", storage);
    return () => window.removeEventListener("storage", storage);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = useCallback((next: Language) => {
    updateLang(next);
    try { localStorage.setItem(LANGUAGE_STORAGE_KEY, next); } catch { /* Storage may be unavailable. */ }
  }, []);
  const toggleLang = useCallback(() => {
    setLang(lang === "id" ? "en" : "id");
  }, [lang, setLang]);
  const value = useMemo(() => ({
    lang, setLang, toggleLang,
    t: (key: TranslationKey, values?: TranslationValues) => translate(lang, key, values),
  }), [lang, setLang, toggleLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
