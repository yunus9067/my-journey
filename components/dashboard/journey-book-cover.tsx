"use client";

import { useLanguage } from "@/hooks/use-language";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";

export function JourneyBookCover({ year }: { year: number | null }) {
  const { t } = useLanguage();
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
      <button className="book-illustration" type="button" onClick={openBook} aria-label={t("Buka buku Journey")}>
        <span className="book-ribbon" />
        <span className="book-pages" />
        <span className="book-cover">
          <span className="book-spine" />
          <span className="book-stars"><Sparkles size={22} fill="#f5d995" /><Sparkles size={13} fill="#f5d995" /></span>
          <span className="book-patch">Journey<br />{year ?? "····"}</span>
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
