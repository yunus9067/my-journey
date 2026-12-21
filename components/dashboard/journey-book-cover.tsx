"use client";

import { useLanguage } from "@/hooks/use-language";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import type { BookColor, BookSticker } from "@/lib/desk-preferences";
import { useDeskCustomization } from "@/hooks/use-desk-customization";
import { Cloud, Flame, Star, Coffee, Flower2, Snowflake, Moon, BookOpen, Leaf, Ribbon } from "lucide-react";

const coverPalette: Record<BookColor, { cover: string; light: string; dark: string; ribbon: string }> = {
  slate: { cover: "#607d8b", light: "#829aa5", dark: "#455f6d", ribbon: "#405766" }, sage: { cover: "#718a70", light: "#92a78f", dark: "#526b51", ribbon: "#496148" },
  lavender: { cover: "#9284a9", light: "#b0a4c0", dark: "#716382", ribbon: "#685b7c" }, "dusty-rose": { cover: "#b47d83", light: "#c99a9e", dark: "#925f66", ribbon: "#87585e" },
  terracotta: { cover: "#aa7057", light: "#c08b73", dark: "#85523e", ribbon: "#784a37" }, sand: { cover: "#c6ad77", light: "#d7c391", dark: "#a18b59", ribbon: "#927a49" },
};
const stickerIcons = { cloud: Cloud, flame: Flame, star: Star, coffee: Coffee, flower: Flower2, snow: Snowflake, moon: Moon, book: BookOpen, leaf: Leaf, ribbon: Ribbon };

export function JourneyBookCover({ year }: { year: number | null }) {
  const { t } = useLanguage();
  const { preferences } = useDeskCustomization();
  const palette = coverPalette[preferences.bookColor];
  const router = useRouter();
  const [opening, setOpening] = useState(false);
  const timeout = useRef<number | null>(null);

  useEffect(() => () => { if (timeout.current !== null) window.clearTimeout(timeout.current); }, []);

  function openBook() {
    if (opening) return;
    setOpening(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timeout.current = window.setTimeout(() => router.push("/journey"), reduced ? 0 : 520);
  }

  return (
    <div className={"book-area" + (opening ? " book-opening" : "")}>
      <button className="book-illustration" type="button" onClick={openBook} aria-label={t("Buka buku Journey")}
        style={{ "--user-book-cover": palette.cover, "--user-book-light": palette.light, "--user-book-dark": palette.dark, "--user-book-ribbon": palette.ribbon } as CSSProperties}>
        <span className="book-ribbon" />
        <span className="book-pages" />
        <span className="book-cover">
          <span className="book-spine" />
          <span className="book-stars"><Sparkles size={22} fill="#f5d995" /><Sparkles size={13} fill="#f5d995" /></span>
          <span className="book-patch">Journey<br />{year ?? "····"}</span>
          {preferences.bookStickers.map((sticker: BookSticker) => { const Icon = stickerIcons[sticker.id]; return <span className={`book-user-sticker slot-${sticker.slot}`} key={sticker.id}><Icon size={16} strokeWidth={2.2} /></span>; })}
          <span className="book-elastic" />
        </span>
      </button>
      <button className="desk-primary book-open-button" type="button" onClick={openBook}>{t("Buka Buku")} <ArrowRight size={17} /></button>
      <svg className="desk-pencil" viewBox="0 0 100 26" aria-hidden="true">
        <path className="pencil-body" d="M16 7H85V19H16L3 13Z" />
        <path className="pencil-wood" d="M16 7 3 13 16 19Z" />
        <path className="pencil-tip" d="M3 13 8 10.5V15.5Z" />
        <path className="pencil-eraser" d="M85 7H93Q98 7 98 13T93 19H85Z" />
        <path className="pencil-line" d="M18 11H82M83 7V19" />
      </svg>
    </div>
  );
}
