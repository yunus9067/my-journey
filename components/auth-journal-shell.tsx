"use client";

import { useLanguage } from "@/hooks/use-language";

import { useEffect, useState, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { SeasonPicker } from "./season-picker";
import { LanguageToggle } from "./language-toggle";

export function AuthJournalShell({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === "dark"); }, []);
  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
  }
  return (
    <main className="auth-shell journal-auth" data-theme={dark ? "dark" : "light"}>
      <div className="auth-atmosphere" aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "clip" }}>
        <i className="auth-glow glow-sage" /><i className="auth-glow glow-peach" /><i className="auth-glow glow-lavender" />
        <svg className="auth-doodle doodle-left" width="76" height="55" viewBox="0 0 110 80" fill="none" style={{ position: "absolute" }}><path d="M8 61c21-3 19-34 41-34 17 0 17 22 34 17 10-3 13-15 18-26M92 20l10-4 1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <svg className="auth-doodle doodle-right" width="58" height="51" viewBox="0 0 80 70" fill="none" style={{ position: "absolute" }}><path d="m38 9 4 13 13 4-13 4-4 13-4-13-13-4 13-4 4-13Zm23 33 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
      </div>
      <SeasonPicker compact className="auth-season-picker" />
      <div className="auth-language-toggle"><LanguageToggle /></div>
      <button type="button" className="auth-theme-toggle" aria-label={dark ? t("Aktifkan tema terang") : t("Aktifkan Cozy Dark Mode")} aria-pressed={dark} onClick={toggleTheme}>
        {dark ? <Sun size={19} /> : <Moon size={19} />}
      </button>
      {children}
    </main>
  );
}
