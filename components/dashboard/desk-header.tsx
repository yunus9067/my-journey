"use client";

import { useLanguage } from "@/hooks/use-language";

import Link from "next/link";
import { LogOut, Moon, Sun } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import type { Theme } from "@/lib/types";
import { LanguageToggle } from "@/components/language-toggle";
import { displayNickname } from "@/lib/i18n";

export function DeskHeader({ nickname, nicknameIsDefault, theme, onToggleTheme }: {
  nickname: string;
  nicknameIsDefault?: boolean;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const { t, lang } = useLanguage();
  const displayName = displayNickname(lang, nickname, nicknameIsDefault);
  return (
    <header className="desk-header">
      <div className="desk-header-inner">
        <Link href="/dashboard" className="brand-link"><BrandLogo /></Link>
        <div className="desk-header-actions">
          <LanguageToggle />
          <span className="avatar" aria-hidden="true">{displayName.charAt(0).toUpperCase()}</span>
          <span className="header-name">{displayName}</span>
          <button className="icon-button theme-header-button" type="button" onClick={onToggleTheme} aria-label={theme === "dark" ? t("Aktifkan tema siang") : t("Aktifkan tema malam")}>
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link className="exit-button" href="/" aria-label={t("Keluar")}><LogOut size={17} /><span>{t("Keluar")}</span></Link>
        </div>
      </div>
    </header>
  );
}
