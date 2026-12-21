"use client";

import { useLanguage } from "@/hooks/use-language";
import { useState } from "react";

import type { Theme } from "@/lib/types";

export function DeskLampToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const { t } = useLanguage();
  const [motionKey, setMotionKey] = useState(0);
  const lampOn = theme === "dark";

  function toggleLamp() {
    setMotionKey((key) => key + 1);
    onToggle();
  }

  return (
    <button className={`lamp-control desk-art-button${lampOn ? " lamp-is-on" : " lamp-is-off"}`} type="button" onClick={toggleLamp} title={theme === "dark" ? t("Ubah ke mode terang") : t("Ubah ke Cozy Dark Mode")} aria-label={theme === "dark" ? t("Nyalakan tema siang") : t("Nyalakan tema malam")}>
      <svg className="lamp-art" viewBox="0 0 180 145" aria-hidden="true">
        <defs>
          <linearGradient id="lamp-light" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffe6a0" stopOpacity=".85" />
            <stop offset="1" stopColor="#ffe6a0" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="desk-lamp-pool">
            <stop className="lamp-glow-stop" stopOpacity=".65" />
            <stop offset="1" className="lamp-glow-stop" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="lamp-light-layer">
          <path className="lamp-beam" d="M108 48 170 111 95 83 88 57Z" fill="url(#lamp-light)" />
          <ellipse className="lamp-pool" cx="133" cy="100" rx="42" ry="17" fill="url(#desk-lamp-pool)" />
        </g>
        <ellipse className="desk-contact" cx="53" cy="132" rx="38" ry="5" />
        <g stroke="#756c5e" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <g key={`arm-${motionKey}`} className={motionKey ? "lamp-moving lamp-arm" : "lamp-arm"}>
            <path d="M47 122 29 77 66 36" fill="none" strokeWidth="8" />
            <path d="M47 122 29 77 66 36" fill="none" stroke="#c8bfab" strokeWidth="4" />
            <circle cx="29" cy="77" r="6" fill="#d7ceba" />
            <circle cx="66" cy="36" r="6" fill="#d7ceba" />
          </g>
          <g key={`shade-${motionKey}`} className={motionKey ? "lamp-moving lamp-shade" : "lamp-shade"}>
            <path d="M65 31 Q76 21 89 34 L111 56 Q102 69 83 73 L63 43 Q59 37 65 31Z" fill="#c7bda7" />
            <path d="M83 73 Q97 51 111 56 Q109 68 83 73Z" fill="#f6d995" />
            <ellipse className="lamp-bulb-glow" cx="99" cy="61" rx="5" ry="3" />
          </g>
          <path d="M31 121 Q53 115 71 121 L78 129 H25Z" fill="#b7ad98" />
        </g>
      </svg>
      <span className="art-pill">{t(theme === "dark" ? "Tema (Malam)" : "Tema (Siang)")}</span>
    </button>
  );
}
