"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut, Moon, Sun } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/hooks/use-language";
import { authClient } from "@/lib/auth-client";
import { flushCloudWrites } from "@/lib/cloud-sync";
import { displayNickname } from "@/lib/i18n";
import { resetCloudSession } from "@/lib/storage";
import type { Theme } from "@/lib/types";

export function DeskHeader({ nickname, nicknameIsDefault, theme, onToggleTheme }: {
  nickname: string;
  nicknameIsDefault?: boolean;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const { t, lang } = useLanguage();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const displayName = displayNickname(lang, nickname, nicknameIsDefault);

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await flushCloudWrites();
      await authClient.signOut();
    } catch {
      // Tetap reset state lokal dan arahkan ke halaman login.
    } finally {
      resetCloudSession();
      router.replace("/");
      router.refresh();
    }
  }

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
          <button className="exit-button" type="button" onClick={handleLogout} disabled={loggingOut} aria-label={t("Keluar")}>
            <LogOut size={17} /><span>{t("Keluar")}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
