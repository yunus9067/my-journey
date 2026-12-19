"use client";

import { createContext, useContext } from "react";
import type { Language, TranslationKey, TranslationValues } from "@/lib/i18n";

export type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (key: TranslationKey, values?: TranslationValues) => string;
};
export const LanguageContext = createContext<LanguageContextValue | null>(null);
export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage requires LanguageProvider");
  return value;
}
