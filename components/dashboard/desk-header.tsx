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
import { disableDailyPush } from "@/lib/push-client";
import { displayNickname } from "@/lib/i18n";
import { resetCloudSession } from "@/lib/storage";
import type { Theme } from "@/lib/types";
import { UserAvatar } from "@/components/user-avatar";

export function DeskHeader({ nickname, nicknameIsDefault, theme, onToggleTheme }: {
  nickname: string;
  nicknameIsDefault?: boolean;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const { t, lang } = useLanguage();
  const { data: authSession } = authClient.useSession();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const displayName = displayNickname(lang, authSession?.user.name || nickname, nicknameIsDefault);

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await flushCloudWrites();
      try { await disableDailyPush(); } catch { /* Logout remains available if push cleanup fails. */ }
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
          <Link href="/settings" className="inline-flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage" aria-label={t("Pengaturan akun")} title={t("Pengaturan akun")}>
            <UserAvatar name={displayName} image={authSession?.user.image} size="sm" className="avatar" />
            <span className="header-name">{displayName}</span>
          </Link>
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
