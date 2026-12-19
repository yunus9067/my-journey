"use client";

import type { Theme } from "@/lib/types";

export function DeskLampToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  return (
    <button className="lamp-control desk-art-button" type="button" onClick={onToggle} aria-label={theme === "dark" ? "Nyalakan tema siang" : "Nyalakan tema malam"}>
      <svg className="lamp-art" viewBox="0 0 180 145" aria-hidden="true">
        <defs>
          <linearGradient id="lamp-light" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffe6a0" stopOpacity=".85" />
            <stop offset="1" stopColor="#ffe6a0" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="lamp-beam" d="M108 48 170 111 95 83 88 57Z" fill="url(#lamp-light)" />
        <ellipse cx="53" cy="132" rx="38" ry="5" fill="#77684e" opacity=".18" />
        <g stroke="#756c5e" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <path d="M47 122 29 77 66 36" fill="none" strokeWidth="8" />
          <path d="M47 122 29 77 66 36" fill="none" stroke="#c8bfab" strokeWidth="4" />
          <circle cx="29" cy="77" r="6" fill="#d7ceba" />
          <circle cx="66" cy="36" r="6" fill="#d7ceba" />
          <path d="M65 31 Q76 21 89 34 L111 56 Q102 69 83 73 L63 43 Q59 37 65 31Z" fill="#c7bda7" />
          <path d="M83 73 Q97 51 111 56 Q109 68 83 73Z" fill="#f6d995" />
          <path d="M31 121 Q53 115 71 121 L78 129 H25Z" fill="#b7ad98" />
        </g>
      </svg>
      <span className="art-pill">Tema ({theme === "dark" ? "Malam" : "Siang"})</span>
    </button>
  );
}
