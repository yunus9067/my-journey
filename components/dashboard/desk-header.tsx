"use client";

import Link from "next/link";
import { LogOut, Moon, Sun } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import type { Theme } from "@/lib/types";

export function DeskHeader({ nickname, theme, onToggleTheme }: {
  nickname: string;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  return (
    <header className="desk-header">
      <div className="desk-header-inner">
        <Link href="/dashboard" className="brand-link"><BrandLogo /></Link>
        <div className="desk-header-actions">
          <span className="avatar" aria-hidden="true">{nickname.charAt(0).toUpperCase()}</span>
          <span className="header-name">{nickname}</span>
          <button className="icon-button theme-header-button" type="button" onClick={onToggleTheme} aria-label={theme === "dark" ? "Aktifkan tema siang" : "Aktifkan tema malam"}>
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link className="exit-button" href="/" aria-label="Keluar"><LogOut size={17} /><span>Keluar</span></Link>
        </div>
      </div>
    </header>
  );
}
