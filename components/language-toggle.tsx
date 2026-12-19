"use client";

import { useLanguage } from "@/hooks/use-language";

export function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();
  const label = lang === "id" ? "Ganti ke bahasa Inggris" : "Switch to Indonesian";
  return <button type="button" className="language-toggle" onClick={toggleLang}
    aria-label={label} title={label}>{lang.toUpperCase()}</button>;
}
