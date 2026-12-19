"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";

export function JourneyBookCover({ year }: { year: number | null }) {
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
      <button className="book-illustration" type="button" onClick={openBook} aria-label="Buka buku Journey">
        <span className="book-ribbon" />
        <span className="book-pages" />
        <span className="book-cover">
          <span className="book-spine" />
          <span className="book-stars"><Sparkles size={22} fill="#f5d995" /><Sparkles size={13} fill="#f5d995" /></span>
          <span className="book-patch">Journey<br />{year ?? "····"}</span>
          <span className="book-elastic" />
        </span>
      </button>
      <button className="desk-primary book-open-button" type="button" onClick={openBook}>Buka Buku <ArrowRight size={17} /></button>
    </div>
  );
}
