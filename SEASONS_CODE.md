# Kode lengkap Tema Musim

## lib/seasons.ts
```typescript
export type SeasonId = "winter" | "spring" | "summer" | "fall";
export type SeasonPreference = "auto" | SeasonId;

export const SEASON_STORAGE_KEY = "aturharimu_season_pref";
export const MONTH_SEASONS: readonly SeasonId[] = [
  "winter", "winter", "spring", "spring", "spring", "summer",
  "summer", "summer", "fall", "fall", "fall", "winter",
];

export const SEASONS: Record<SeasonId, { name: string; range: string; symbol: string }> = {
  winter: { name: "Winter", range: "Des–Feb", symbol: "snowflake" },
  spring: { name: "Spring", range: "Mar–Mei", symbol: "flower" },
  summer: { name: "Summer", range: "Jun–Agu", symbol: "sun" },
  fall: { name: "Fall", range: "Sep–Nov", symbol: "leaf" },
};

export function isSeasonPreference(value: unknown): value is SeasonPreference {
  return value === "auto" || value === "winter" || value === "spring" || value === "summer" || value === "fall";
}

export function resolveSeason(pref: SeasonPreference, date: Date): SeasonId {
  return pref === "auto" ? MONTH_SEASONS[date.getMonth()] ?? "spring" : pref;
}

// Dijalankan sebelum paint. Peta bulan dan key memakai konstanta yang sama dengan hook.
export const seasonBootstrap = `(function(){try{
  var p=localStorage.getItem(${JSON.stringify(SEASON_STORAGE_KEY)});
  var ids=${JSON.stringify(MONTH_SEASONS)};
  var valid=p==="winter"||p==="spring"||p==="summer"||p==="fall";
  document.documentElement.dataset.season=valid?p:ids[new Date().getMonth()];
  try {
    var desk=JSON.parse(localStorage.getItem("aturharimu-desk-v1")||"{}");
    document.documentElement.dataset.theme=desk && desk.theme==="dark"?"dark":"light";
  } catch(e) { document.documentElement.dataset.theme="light"; }
}catch(e){document.documentElement.dataset.season=${JSON.stringify(MONTH_SEASONS)}[new Date().getMonth()];
document.documentElement.dataset.theme="light";}})();`;

```

## hooks/use-season.ts
```typescript
"use client";

import { createContext, useContext } from "react";
import type { SeasonId, SeasonPreference } from "@/lib/seasons";

export type SeasonContextValue = {
  season: SeasonId;
  preference: SeasonPreference;
  setPreference: (preference: SeasonPreference) => void;
};

export const SeasonContext = createContext<SeasonContextValue>({
  season: "spring", preference: "auto", setPreference: () => {},
});

export function useSeason() { return useContext(SeasonContext); }

```

## components/season-provider.tsx
```tsx
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { SeasonContext } from "@/hooks/use-season";
import { isSeasonPreference, resolveSeason, SEASON_STORAGE_KEY, type SeasonPreference } from "@/lib/seasons";

export function SeasonProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<SeasonPreference>("auto");
  const [season, setSeason] = useState<ReturnType<typeof resolveSeason>>("spring");

  useEffect(() => {
    let current: SeasonPreference = "auto";
    function apply() {
      const resolved = resolveSeason(current, new Date());
      document.documentElement.dataset.season = resolved;
      setSeason(resolved);
      setPreferenceState(current);
    }
    function read() {
      try {
        const saved = window.localStorage.getItem(SEASON_STORAGE_KEY);
        current = isSeasonPreference(saved) ? saved : "auto";
      } catch { /* Tetap gunakan preferensi dalam memori. */ }
      apply();
    }
    function onPreference(event: Event) {
      current = (event as CustomEvent<SeasonPreference>).detail;
      apply();
    }
    function onStorage(event: StorageEvent) { if (event.key === SEASON_STORAGE_KEY || event.key === null) read(); }
    read();
    const timer = window.setInterval(apply, 60000);
    window.addEventListener("focus", apply);
    document.addEventListener("visibilitychange", apply);
    window.addEventListener("storage", onStorage);
    window.addEventListener("aturharimu-season-change", onPreference);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", apply);
      document.removeEventListener("visibilitychange", apply);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("aturharimu-season-change", onPreference);
    };
  }, []);

  function setPreference(next: SeasonPreference) {
    try { window.localStorage.setItem(SEASON_STORAGE_KEY, next); } catch { /* Tetap gunakan pilihan dalam memori. */ }
    window.dispatchEvent(new CustomEvent("aturharimu-season-change", { detail: next }));
  }
  return <SeasonContext.Provider value={{ season, preference, setPreference }}>{children}</SeasonContext.Provider>;
}

```

## components/season-picker.tsx
```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Leaf, Snowflake, Sun, Flower2, Palette } from "lucide-react";
import { useSeason } from "@/hooks/use-season";
import { SEASONS, type SeasonId, type SeasonPreference } from "@/lib/seasons";

const icons = { winter: Snowflake, spring: Flower2, summer: Sun, fall: Leaf };
const choices: SeasonPreference[] = ["auto", "winter", "spring", "summer", "fall"];

export function SeasonPicker({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  const { season, preference, setPreference } = useSeason();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const Icon = icons[season];
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) { if (!root.current?.contains(event.target as Node)) setOpen(false); }
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return <div ref={root} className={"season-picker " + className}>
    <button ref={trigger} type="button" className="season-trigger" aria-label={"Pilih tema musim, saat ini " + SEASONS[season].name}
      aria-expanded={open} onClick={() => setOpen(!open)}>
      <Icon size={15} aria-hidden="true" />{!compact && <span>{SEASONS[season].name} · {SEASONS[season].range}</span>}
    </button>
    {open && <div className="season-menu" role="group" aria-label="Pilihan tema musim">
      {choices.map(choice => {
        const ChoiceIcon = choice === "auto" ? Palette : icons[choice as SeasonId];
        return <button key={choice} type="button" aria-pressed={preference === choice} onClick={() => {
          setPreference(choice); setOpen(false); trigger.current?.focus();
        }}><ChoiceIcon size={16} aria-hidden="true" /><span>{choice === "auto" ? "Otomatis (Ikut Bulan)" : SEASONS[choice].name}</span>
          {preference === choice && <Check size={15} aria-hidden="true" />}</button>;
      })}
    </div>}
  </div>;
}

```

## components/SeasonalDecor.tsx
```tsx
import type { SeasonId } from "@/lib/seasons";

type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

function Snowflake({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} className="art-snow-line">
    {[0, 60, 120].map(angle => <g key={angle} transform={`rotate(${angle} 12 12)`}>
      <path d="M12 1V23M8 4l4 4 4-4M8 20l4-4 4 4" />
    </g>)}
  </g>;
}
function Pine({ transform = "" }: { transform?: string }) {
  return <g transform={transform} className="art-pine">
    <path d="M4 41Q27 27 53 5" className="art-stem" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${9 + i * 5} ${38 - i * 4}l-5 -12m5 12 12 -2`} />)}
  </g>;
}
function Flower({ x = 0, y = 0, scale = 1, sunflower = false }: { x?: number; y?: number; scale?: number; sunflower?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} className={sunflower ? "art-sunflower" : "art-flower"}>
    {Array.from({ length: sunflower ? 10 : 5 }, (_, i) => <ellipse key={i} cx="15" cy="7" rx={sunflower ? 3.6 : 5.8} ry="7" transform={`rotate(${i * (sunflower ? 36 : 72)} 15 15)`} />)}
    <circle cx="15" cy="15" r="4.5" className="art-center" />
  </g>;
}
function Leaf({ transform = "", maple = false }: { transform?: string; maple?: boolean }) {
  return <g transform={transform} className={maple ? "art-maple" : "art-leaf"}>
    <path d={maple ? "M19 31 5 25 11 20 2 11 14 14 18 2 23 14 34 10 28 21 36 25 21 31Z" : "M3 27Q6 4 32 3 31 24 3 27Z"} />
    <path d="M1 34 20 15M12 24l-1-8m7 2 9 1" className="art-vein" />
  </g>;
}
function SunArt() {
  return <g className="art-sun"><circle cx="35" cy="35" r="16" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d="M35 6v8" transform={`rotate(${i * 36} 35 35)`} />)}
  </g>;
}
function Pot({ flower = false }: { flower?: boolean }) {
  return <g>
    <path d="M34 61Q39 38 46 25M40 48Q22 46 21 34M41 43Q56 42 64 31" className="art-stem" />
    <Leaf transform="translate(12 24) rotate(24 18 18) scale(.7)" />
    <Leaf transform="translate(47 23) rotate(-12 18 18) scale(.7)" />
    {flower ? <Flower x={29} y={7} scale={1.05} sunflower /> : <Leaf transform="translate(33 12) rotate(-35 18 18) scale(.8)" />}
    <path className="art-clay" d="M23 60h38l-5 26H29Z" /><rect className="art-clay" x="20" y="55" width="44" height="8" rx="3" />
  </g>;
}
function WinterArt({ corner }: { corner: Corner }) {
  if (corner === "top-left" || corner === "top-right") return <>
    <path className="art-snow" d="M5 43Q12 30 25 35 34 22 46 33 57 24 66 36 80 31 94 43L94 49H5Z" />
    <g className="season-floater"><Snowflake x={12} y={5} scale={.65} /><Snowflake x={51} y={1} scale={.5} /></g>
    {corner === "top-right" && <Pine transform="translate(42 18) scale(.9)" />}
  </>;
  if (corner === "bottom-left") return <>
    <ellipse className="art-ground" cx="46" cy="88" rx="32" ry="5" />
    <circle className="art-snow" cx="46" cy="64" r="21" /><circle className="art-snow" cx="46" cy="34" r="15" />
    <path className="art-hat" d="M30 23q14-24 31 0l-1 5H31Z" /><path className="art-scarf" d="M29 44q16 7 33 0l-2 8-10 1 4 14-9 1-4-15-11-2Z" />
    <g className="art-eye"><circle cx="41" cy="33" r="1.6" /><circle cx="51" cy="33" r="1.6" /><circle cx="47" cy="73" r="2" /></g>
    <path className="art-clay" d="m46 36 10 3-10 2Z" />
  </>;
  return <>
    <Pine transform="translate(42 51) scale(.9)" />
    <rect className="art-scarf" x="13" y="46" width="43" height="36" rx="4" />
    <rect className="art-hat" x="10" y="39" width="49" height="10" rx="3" />
    <path className="art-ribbon" d="M31 40v42h7V40m-4 0q-21-3-15-12 8-6 15 12 9-19 17-12 6 9-17 12Z" />
    <g className="art-berry"><circle cx="72" cy="68" r="4" /><circle cx="80" cy="72" r="4" /><circle cx="75" cy="78" r="3" /></g>
  </>;
}
function SpringArt({ corner }: { corner: Corner }) {
  if (corner === "top-left") return <>
    <path className="art-stem" d="M8 65Q27 34 66 24" /><Leaf transform="translate(8 40) scale(.7)" />
    <Flower x={13} y={17} scale={.9} /><Flower x={42} y={10} scale={1.05} />
    <g className="season-floater art-butterfly"><path d="M75 22q-14-18-17-5 0 10 16 10-12 3-9 9 5 5 11-8m1-6q14-18 17-5 0 10-16 10 12 3 9 9-5 5-11-8" /></g>
  </>;
  if (corner === "top-right") return <>
    <path className="art-stem" d="M6 56Q42 50 83 16" />
    <Leaf transform="translate(12 30) rotate(15 18 18) scale(.8)" /><Leaf transform="translate(40 10) rotate(8 18 18)" />
    <g className="season-floater"><Flower x={64} y={22} scale={.65} /><path className="art-snow-line" d="m83 4 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" /></g>
  </>;
  if (corner === "bottom-left") return <><Pot /><Flower x={67} y={70} scale={.55} /></>;
  return <>
    <path className="art-stem" d="M48 75Q66 53 88 38" /><Leaf transform="translate(61 35) scale(.8)" />
    <path className="art-hat" d="M15 52h35l-3 25q-15 9-29 0Z M49 58l19-12 4 6-24 18Z" />
    <path className="art-vein" d="M17 56Q3 45 7 62q2 8 11 9" /><path className="art-hat" d="m66 44 9 4-3 7-7-4Z" />
    <Flower x={65} y={62} scale={.65} />
  </>;
}
function SummerArt({ corner }: { corner: Corner }) {
  if (corner === "top-left" || corner === "top-right") return <>
    <g className="season-floater" transform="translate(4 1)"><SunArt /></g>
    <g className="art-palm"><path d="M61 68Q74 43 77 25M77 25Q61 10 48 23q18-3 29 2-17 1-22 16 14-10 22-16 13-18 24-10-12 2-24 10 18-5 24 8-14-6-24-8Z" /></g>
  </>;
  if (corner === "bottom-left") return <>
    <Pot flower /><g className="art-sun" transform="translate(64 64)"><circle cx="13" cy="13" r="12" /><path d="M13 2v22M2 13h22M5 5l16 16M21 5 5 21" /></g>
  </>;
  return <>
    <path className="art-scarf" d="M5 40Q16 8 46 9 75 12 85 40 73 34 62 40 51 34 43 40 31 34 21 40 12 35 5 40Z" />
    <path className="art-vein" d="M45 9Q28 19 21 40M45 9Q59 22 62 40M45 9v69" />
    <g className="art-hat"><circle cx="43" cy="79" r="10" /><circle cx="68" cy="79" r="10" /></g>
    <path className="art-vein" d="M53 78q3-4 5 0M33 76l-8-4m53 4 7-4" />
  </>;
}
function FallArt({ corner }: { corner: Corner }) {
  if (corner === "top-left" || corner === "top-right") return <g className="season-floater">
    <Leaf maple transform="translate(5 10) rotate(-18 18 18) scale(1.15)" />
    <Leaf maple transform="translate(43 25) rotate(24 18 18) scale(.85)" />
    <Leaf transform="translate(61 4) rotate(18 18 18) scale(.75)" />
  </g>;
  if (corner === "bottom-left") return <>
    <ellipse className="art-ground" cx="42" cy="84" rx="31" ry="5" />
    <g className="art-maple"><ellipse cx="42" cy="62" rx="28" ry="22" /><ellipse cx="42" cy="62" rx="14" ry="22" /></g>
    <path className="art-pine" d="M38 41q-1-10 8-13l4 4-7 10Z" /><Leaf maple transform="translate(64 61) rotate(20 18 18) scale(.7)" />
  </>;
  return <>
    <Leaf maple transform="translate(1 20) rotate(-24 18 18) scale(1.1)" />
    <Leaf maple transform="translate(27 43) rotate(24 18 18) scale(.9)" />
    <path className="art-clay" d="M54 59q-8 16 7 24 17-7 11-24Z" />
    <path className="art-pine" d="M52 60q1-14 12-14 11 3 11 14Z" />
    <g className="art-clay"><ellipse cx="81" cy="51" rx="9" ry="15" /><path className="art-vein" d="m74 44 13 7-13 5 12 6m-11-22 10 4" /></g>
  </>;
}

const art = { winter: WinterArt, spring: SpringArt, summer: SummerArt, fall: FallArt };
const corners: Corner[] = ["top-left", "top-right", "bottom-left", "bottom-right"];

export function SeasonalDecor({ season, variant }: { season: SeasonId; variant: "desk" }) {
  // Semua ilustrasi tersedia saat SSR agar pilihan bootstrap langsung cocok sebelum hydration.
  return <div className={"seasonal-decor decor-" + variant} data-resolved-season={season} aria-hidden="true">
    {(Object.keys(art) as SeasonId[]).map(id => {
      const Art = art[id];
      return <div key={id} className="season-art-set" data-art-season={id}>
        {corners.map(corner => <svg key={corner} className={"season-corner corner-" + corner} viewBox="0 0 100 100" focusable="false">
          <Art corner={corner} />
        </svg>)}
      </div>;
    })}
  </div>;
}

```

## app/layout.tsx
```tsx
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { APP_NAME } from "@/config/constants";
import { seasonBootstrap } from "@/lib/seasons";
import { SeasonProvider } from "@/components/season-provider";
import "./globals.css";
import "./desk.css";
import "./journey.css";
import "./seasons.css";

const jakarta = localFont({
  src: [
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff2", weight: "500" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff2", weight: "600" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2", weight: "700" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff2", weight: "800" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: APP_NAME,
  description: "Buku journey untuk kegiatan, jadwal belajar, dan catatan harianmu.",
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#FAF9F6" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: seasonBootstrap }} /></head>
    <body className={jakarta.className}><SeasonProvider>{children}</SeasonProvider></body></html>;
}

```

## app/globals.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --paper: #faf9f6;
  --surface: #fffdf9;
  --white: #ffffff;
  --line: #e6e0d6;
  --ink: #2d2c2a;
  --muted: #6e6a63;
  --sage: #8ea88a;
  --sage-hover: #7c9678;
  --sage-deep: #526e50;
  --sage-deep-hover: #435d41;
  --sage-light: #e4eddf;
  --peach: #f6d5c3;
  --lavender: #e3daf0;
  --butter: #fbf0b4;
  --error: #a33f37;
  --soft-shadow: 0 3px 10px rgb(65 51 32 / 5%);
}

* { box-sizing: border-box; }
body {
  margin: 0;
  color: var(--ink);
  background-color: var(--paper);
  background-image: radial-gradient(rgb(111 98 78 / 22%) 0.9px, transparent 0.9px);
  background-size: 19px 19px;
}
button, input { font: inherit; }
button, a, input { -webkit-tap-highlight-color: transparent; }
button { cursor: pointer; }
button:disabled { cursor: wait; opacity: .75; }
:focus-visible { outline: 3px solid #587651; outline-offset: 3px; }

.auth-shell {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 24px 16px calc(24px + env(safe-area-inset-bottom, 0px));
}
.auth-layout {
  width: 100%;
  max-width: 440px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr);
  grid-template-areas: "brand preview" "intro preview" "form preview";
  grid-template-rows: auto auto auto;
  column-gap: clamp(2rem, 4.5vw, 5rem);
  align-items: center;
}
.brand-area { grid-area: brand; margin-bottom: 39px; }
.brand-logo { display: inline-flex; align-items: center; gap: 11px; font-weight: 800; font-size: clamp(19px, 1.6vw, 24px); letter-spacing: -.9px; }
.brand-mark {
  display: grid; place-items: center; width: 43px; height: 43px;
  background: var(--peach); border: 1px solid #e8c2ad; border-radius: 14px;
  color: #624638; box-shadow: var(--soft-shadow); transform: rotate(-5deg);
}
.intro-area { grid-area: intro; margin-bottom: 28px; }
.eyebrow { display: flex; align-items: center; gap: 8px; font-size: 10px; font-weight: 800; letter-spacing: 2px; color: #64765c; margin-bottom: 12px; }
.eyebrow span, .preview-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--sage); }
h1, h2, p { margin: 0; }
.intro-area h1 { font-size: clamp(2rem, 3.6vw, 3.35rem); line-height: 1.08; letter-spacing: -.045em; font-weight: 800; }
.heading-end { white-space: nowrap; }
.heading-sparkle { display: inline-block; color: #b88247; vertical-align: 3px; margin-left: 3px; }
.intro-area p { color: var(--muted); line-height: 1.7; font-size: clamp(14px, 1.15vw, 17px); margin-top: 14px; max-width: 440px; }
.form-area { grid-area: form; min-width: 0; }
.auth-controls { width: 100%; max-width: 460px; }
.google-button, .primary-button {
  width: 100%; min-height: 48px; display: flex; align-items: center; justify-content: center;
  gap: 10px; border-radius: 13px; font-weight: 700; font-size: 14px;
  transition: background .18s ease, transform .18s ease, box-shadow .18s ease;
}
.google-button { border: 1px solid var(--line); background: var(--white); color: var(--ink); box-shadow: var(--soft-shadow); }
.google-button:hover { background: var(--surface); box-shadow: 0 4px 12px rgb(65 51 32 / 10%); }
.primary-button { border: 1px solid var(--sage-deep); background: var(--sage-deep); color: #fff; text-decoration: none; box-shadow: 0 3px 8px rgb(58 82 53 / 20%); }
.primary-button:hover { background: var(--sage-deep-hover); }
.google-button:active, .primary-button:active { transform: translateY(1px); }
.divider { display: flex; align-items: center; gap: 13px; color: var(--muted); font-size: 12px; margin: 19px 0; white-space: nowrap; }
.divider::before, .divider::after { content: ""; height: 1px; flex: 1; background: var(--line); }
.mobile-divider { display: none; }
.form-fields { display: grid; gap: 15px; animation: appear .22s ease both; }
.field { display: grid; gap: 6px; }
.field label { font-size: 13px; font-weight: 700; }
.optional { color: var(--muted); font-weight: 500; }
.field input:not([type="checkbox"]) {
  width: 100%; min-width: 0; height: 47px; padding: 0 14px; border: 1px solid var(--line);
  border-radius: 12px; background: var(--white); color: var(--ink); font-size: 14px;
}
.field input::placeholder { color: #827c73; opacity: 1; }
.field input[aria-invalid="true"] { border-color: var(--error); }
.password-wrap { position: relative; }
.password-wrap input { padding-right: 48px !important; }
.eye-button { position: absolute; top: 3px; right: 4px; height: 41px; width: 40px; display: grid; place-items: center; color: var(--muted); border: 0; background: transparent; border-radius: 9px; }
.eye-button:hover { background: var(--paper); }
.field-error { font-size: 12px; color: var(--error); }
form > .primary-button { margin-top: 21px; }
.mode-switch { text-align: center; font-size: 13px; color: var(--muted); margin-top: 18px; }
.mode-switch button { border: 0; background: none; color: #476340; font-weight: 800; text-decoration: underline; text-underline-offset: 3px; padding: 2px; }
.spin { animation: spin 1s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes appear { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }

.preview-area { grid-area: preview; align-self: center; min-width: 0; }
.preview-frame {
  position: relative; padding: clamp(20px, 2.6vw, 44px); border-radius: 32px;
  border: 1px solid #e4d8d8; box-shadow: 0 12px 35px rgb(79 58 65 / 8%);
  background-image: radial-gradient(rgb(110 86 106 / 17%) .8px, transparent .8px), linear-gradient(135deg, #e9e1f3 0%, #f8e9df 70%, #f7dccc 100%);
  background-size: 17px 17px, 100% 100%;
}
.preview-heading { display: flex; align-items: center; gap: 9px; font-size: 14px; font-weight: 800; letter-spacing: -.3px; margin-bottom: 20px; }
.preview-heading svg { margin-left: auto; color: #94718b; }
.preview-dot { background: #a18bb8; }
.bento-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.preview-card { background: var(--surface); border: 1px solid var(--line); border-radius: 20px; padding: clamp(14px, 1.5vw, 24px); min-width: 0; box-shadow: var(--soft-shadow); }
.preview-card h2 { font-size: 16px; line-height: 1.3; font-weight: 800; letter-spacing: -.5px; margin-bottom: 13px; }
.progress-row { display: flex; align-items: center; gap: 8px; color: var(--muted); font-size: 11px; font-weight: 700; margin-bottom: 12px; }
.progress-track { height: 9px; flex: 1; overflow: hidden; background: #e9e7e0; border-radius: 20px; }
.progress-fill { background: var(--sage); height: 100%; border-radius: inherit; transition: width .25s ease; }
.task-list { display: grid; gap: 8px; }
.task { display: flex; align-items: center; gap: 7px; font-size: 12px; font-weight: 600; cursor: pointer; }
.task input { width: 16px; height: 16px; flex-shrink: 0; accent-color: #718b69; cursor: pointer; }
.task input:checked + span { color: var(--muted); text-decoration: line-through; }
.schedule-slot { display: grid; gap: 3px; border: 1px solid rgb(82 72 54 / 10%); border-radius: 11px; padding: 8px 10px; }
.schedule-slot + .schedule-slot { margin-top: 7px; }
.schedule-slot small { font-size: 10px; color: #514b43; }
.schedule-slot strong { font-size: 13px; }
.sage-slot { background: var(--sage-light); }
.peach-slot { background: var(--peach); }
.note-card h2 { display: flex; align-items: center; gap: 6px; }
.sticky-note { position: relative; margin-top: 15px; background: var(--butter); border: 1px solid #e9d989; border-radius: 5px 5px 12px 5px; padding: 15px 12px 10px; transform: rotate(-3deg); box-shadow: 1px 3px 5px rgb(90 70 20 / 10%); }
.sticky-note svg { color: #786641; }
.note-pin { position: absolute; top: -9px; left: 50%; transform: translateX(-50%) rotate(12deg); fill: #e2c990; }
.sticky-note p { font-size: 12px; line-height: 1.5; font-weight: 600; }
.streak-value { display: flex; align-items: center; gap: 10px; margin-top: 19px; }
.streak-value strong { font-size: 20px; letter-spacing: -.8px; white-space: nowrap; }
.flame-icon { color: #db8758; display: grid; place-items: center; width: 49px; height: 49px; border-radius: 16px; background: #fbe4d3; }
.streak-days { display: flex; justify-content: space-between; gap: 3px; margin-top: 13px; }
.streak-day { display: grid; justify-items: center; gap: 4px; color: var(--muted); }
.streak-day i { display: block; width: 10px; height: 10px; border-radius: 50%; background: #e7e2d9; }
.streak-day.active i { background: #789471; }
.streak-day small { font-size: 9px; line-height: 1; }

.dashboard-page { min-height: 100vh; padding: 32px; display: flex; flex-direction: column; align-items: flex-start; }
.dashboard-card { margin: auto; width: min(100%, 460px); padding: 36px; text-align: center; background: var(--surface); border: 1px solid var(--line); border-radius: 28px; box-shadow: var(--soft-shadow); }
.dashboard-icon { display: inline-grid; place-items: center; width: 62px; height: 62px; background: var(--lavender); border-radius: 20px; margin-bottom: 16px; }
.dashboard-card h1 { font-size: 30px; font-weight: 800; letter-spacing: -1.4px; }
.dashboard-card p { margin: 10px 0 24px; color: var(--muted); line-height: 1.6; }

@media (min-width: 640px) {
  .auth-shell { padding: 40px 24px calc(40px + env(safe-area-inset-bottom, 0px)); }
  .auth-layout { max-width: 520px; }
}
@media (min-width: 1024px) {
  .auth-shell { padding-inline: 40px; }
  .auth-layout { max-width: 1024px; }
}
@media (min-width: 1280px) {
  .auth-layout { max-width: 1152px; }
}
@media (min-width: 1536px) {
  .auth-layout { max-width: 1320px; }
}
@media (max-width: 1023px) {
  .auth-layout { display: flex; flex-direction: column; align-items: stretch; }
  .brand-area { margin-bottom: 24px; }
  .intro-area { margin-bottom: 18px; }
  .heading-break { display: none; }
  .heading-sparkle { width: 23px; height: 23px; }
  .intro-area p { font-size: 14px; margin-top: 8px; color: #59554f; }
  .eyebrow { margin-bottom: 7px; }
  .preview-area { width: 100%; margin-bottom: 20px; }
  .brand-area { order: 0; }
  .intro-area { order: 1; }
  .preview-area { order: 2; }
  .form-area { order: 3; }
  .preview-frame { padding: 12px; border-radius: 18px; }
  .preview-heading { font-size: 11px; margin-bottom: 8px; }
  .preview-heading svg { width: 14px; height: 14px; }
  .bento-grid { grid-template-columns: minmax(0, 1fr) auto; gap: 0; background: var(--surface); border: 1px solid var(--line); border-radius: 13px; }
  .preview-card { border: 0; border-radius: 0; box-shadow: none; padding: 10px 12px; background: transparent; }
  .preview-card h2 { font-size: 13px; margin-bottom: 6px; }
  .schedule-card, .note-card { display: none; }
  .progress-row { margin-bottom: 5px; }
  .task-list { gap: 3px; }
  .task { font-size: 11px; }
  .task input { width: 14px; height: 14px; }
  .streak-card { border-left: 1px solid var(--line); align-self: center; padding: 10px 8px; }
  .streak-value { margin-top: 5px; gap: 4px; flex-direction: column; }
  .streak-value strong { font-size: 15px; }
  .flame-icon { width: 34px; height: 34px; border-radius: 11px; }
  .flame-icon svg { width: 22px; height: 22px; }
  .streak-days { gap: 3px; margin-top: 7px; }
  .streak-day i { width: 7px; height: 7px; }
  .streak-day small { font-size: 8px; }
  .auth-controls { max-width: none; }
  .desktop-divider { display: none; }
  .mobile-divider { display: inline; }
  .divider { margin: 13px 0; }
  .divider { align-items: center; }
  .mobile-divider { display: inline-flex; align-items: center; line-height: 1; }
  .form-fields { gap: 12px; }
  form > .primary-button { margin-top: 16px; }
  .mode-switch { margin-top: 13px; }
}
@media (max-width: 379px) {
  .preview-frame { padding: 10px; }
  .preview-card { padding-inline: 7px; }
  .streak-card { padding-inline: 5px; min-width: 0; }
  .streak-card .streak-days { gap: 1px; }
  .streak-card .streak-day small { font-size: 8px; }
  .bento-grid { grid-template-columns: minmax(0, 1fr) minmax(0, .9fr); }
  .task { gap: 4px; }
}

@media (min-width: 1024px) and (max-height: 780px) {
  .auth-shell { padding-block: clamp(12px, 2.5vh, 20px); }
  .brand-area { margin-bottom: clamp(12px, 2.3vh, 18px); }
  .brand-area .brand-mark { width: 38px; height: 38px; }
  .intro-area { margin-bottom: clamp(12px, 2.3vh, 18px); }
  .eyebrow { margin-bottom: 7px; }
  .intro-area h1 { font-size: clamp(2rem, 6.2vh, 3rem); }
  .intro-area p { margin-top: 8px; line-height: 1.5; font-size: clamp(14px, 2.3vh, 16px); }
  .google-button, .primary-button { min-height: 44px; }
  .divider { margin-block: 11px; }
  .form-fields { gap: 9px; }
  .field { gap: 3px; }
  .field input:not([type="checkbox"]) { height: 42px; }
  .eye-button { top: 1px; height: 40px; }
  form > .primary-button { margin-top: 12px; }
  .mode-switch { margin-top: 9px; }
  .preview-frame { padding-block: clamp(16px, 3vh, 24px); }
  .preview-heading { margin-bottom: 12px; }
  .preview-card { padding-block: clamp(10px, 2vh, 16px); }
  .preview-card h2 { margin-bottom: 8px; }
  .task-list { gap: 5px; }
  .progress-row { margin-bottom: 8px; }
  .schedule-slot { padding-block: 5px; }
  .sticky-note { margin-top: 11px; padding-block: 12px 8px; }
  .streak-value { margin-top: 10px; }
}
@media (min-width: 1024px) and (max-height: 680px) {
  .auth-layout:has(#nickname) .brand-area,
  .auth-layout:has(#nickname) .intro-area { margin-bottom: 8px; }
  .auth-layout:has(#nickname) .intro-area h1 { font-size: clamp(2rem, 5.4vh, 2.4rem); }
  .auth-layout:has(#nickname) .form-fields { gap: 6px; }
  .auth-layout:has(#nickname) .field input:not([type="checkbox"]) { height: 40px; }
  .auth-layout:has(#nickname) .eye-button { height: 38px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}

/* Journal atmosphere stays within the login page. */
.journal-auth {
  --auth-dot: rgb(111 98 78 / 30%);
  --auth-highlight: rgb(221 207 126 / 53%);
  --auth-glow-sage: #a9c6a0;
  --auth-glow-peach: #efb895;
  --auth-glow-lavender: #c6b1df;
  position: relative; isolation: isolate; overflow-x: clip;
  color: var(--ink);
  background-color: var(--paper);
  background-image: radial-gradient(var(--auth-dot) .9px, transparent .9px);
  background-size: 19px 19px;
}
.journal-auth[data-theme="dark"] {
  color-scheme: dark;
  --paper: #1e1d1b; --surface: #2a2825; --white: #2a2825; --line: #3b3833;
  --ink: #f4efe6; --muted: #b5aea2; --sage-light: #39483a; --peach: #503b32;
  --lavender: #453b50; --butter: #594b2b; --error: #f2a79b;
  --auth-dot: rgb(205 185 152 / 21%); --auth-highlight: rgb(153 143 75 / 45%);
  --auth-glow-sage: #587452; --auth-glow-peach: #805541; --auth-glow-lavender: #67547e;
}
.auth-atmosphere { position: absolute; inset: 0; z-index: -1; pointer-events: none; overflow: clip; }
.auth-glow { position: absolute; display: block; width: min(34vw, 470px); aspect-ratio: 1; border-radius: 50%; filter: blur(65px); opacity: .17; }
.glow-sage { background: var(--auth-glow-sage); left: 5%; top: 18%; }
.glow-peach { background: var(--auth-glow-peach); right: 5%; bottom: 7%; }
.glow-lavender { background: var(--auth-glow-lavender); right: 20%; top: 6%; opacity: .13; }
.auth-doodle { position: absolute; width: 76px; color: var(--muted); opacity: .24; }
.doodle-left { left: 2%; bottom: 14%; }
.doodle-right { right: 2%; top: 15%; width: 58px; }
.auth-theme-toggle {
  position: absolute; top: max(14px, env(safe-area-inset-top, 0px)); right: max(18px, 2.5vw);
  width: 38px; height: 38px; display: grid; place-items: center; border-radius: 50%;
  border: 1px solid var(--line); color: var(--ink); background: var(--surface); box-shadow: var(--soft-shadow);
}
.auth-theme-toggle:hover { background: var(--sage-light); }
.heading-highlight { position: relative; isolation: isolate; }
.heading-highlight::after {
  content: ""; position: absolute; z-index: -1; left: -3%; right: -3%; bottom: 2%; height: 29%;
  background: var(--auth-highlight); border-radius: 45% 20% 35% 25%; transform: rotate(-2deg);
}
.journal-auth .preview-frame { isolation: isolate; }
.preview-card-heading { display: flex; align-items: flex-start; gap: 6px; justify-content: space-between; }
.preview-hint { color: var(--sage-deep); border: 1px solid var(--line); background: var(--surface); border-radius: 20px; padding: 2px 5px; font-size: 9px; white-space: nowrap; }
.preview-complete { color: #b88247; flex: none; }
.preview-tape { position: absolute; top: -5px; left: 35%; width: 64px; height: 13px; transform: rotate(-6deg); background: var(--auth-highlight); border-radius: 2px; pointer-events: none; }
.sticky-note::before { content: ""; position: absolute; top: -5px; left: 9px; width: 25px; height: 9px; transform: rotate(-10deg); background: var(--auth-highlight); pointer-events: none; }
.preview-float {
  position: absolute; z-index: 2; display: none; align-items: center; gap: 5px; padding: 5px 9px;
  border: 1px solid var(--line); border-radius: 20px; background: var(--surface); color: var(--ink);
  font-size: 11px; font-weight: 700; box-shadow: var(--soft-shadow); text-decoration: none;
}
.float-focus { right: 12px; top: -16px; }
.float-mood { left: 12px; bottom: -15px; }
.journal-auth[data-theme="dark"] .preview-frame { background: linear-gradient(135deg, #35303c, #3d3029); border-color: var(--line); }
.journal-auth[data-theme="dark"] .sticky-note, .journal-auth[data-theme="dark"] .flame-icon { border-color: var(--line); background: var(--butter); }
.journal-auth[data-theme="dark"] .sticky-note svg, .journal-auth[data-theme="dark"] .schedule-slot small { color: var(--muted); }
.journal-auth[data-theme="dark"] .progress-track { background: var(--line); }
.journal-auth[data-theme="dark"] .intro-area p, .journal-auth[data-theme="dark"] .mode-switch button, .journal-auth[data-theme="dark"] .eyebrow { color: var(--muted); }
.journal-auth[data-theme="dark"] .preview-hint { color: var(--ink); }
.journal-auth[data-theme="dark"] .brand-mark { color: #624638; }
@media (min-width: 1024px) {
  .preview-float { display: inline-flex; }
  .preview-card:nth-child(2) { transform: rotate(.5deg); }
}
@media (max-width: 1023px) {
  .auth-glow, .auth-doodle, .preview-tape { display: none; }
  .auth-theme-toggle { top: 10px; right: 12px; width: 34px; height: 34px; }
}
@media (prefers-reduced-motion: no-preference) {
  .auth-glow { animation: auth-drift 15s ease-in-out infinite alternate; }
  .glow-peach { animation-delay: -5s; }
  .glow-lavender { animation-delay: -9s; }
  .heading-sparkle { animation: auth-sparkle 5s ease-in-out infinite; transform-origin: center; }
  .auth-layout > .brand-area, .auth-layout > .intro-area, .auth-layout > .preview-area, .auth-layout > .form-area { animation: auth-enter .5s ease-out both; }
  .auth-layout > .intro-area { animation-delay: .06s; }
  .auth-layout > .preview-area { animation-delay: .12s; }
  .auth-layout > .form-area { animation-delay: .16s; }
  .preview-float { animation: auth-float 6s ease-in-out infinite; }
  .float-mood { animation-delay: -3s; }
  .preview-card { transition: transform .2s ease, box-shadow .2s ease; }
  .preview-card:hover, .preview-card:nth-child(2):hover { transform: translateY(-4px); box-shadow: 0 8px 18px rgb(65 51 32 / 12%); }
  .sticky-note { transition: transform .2s ease; }
  .note-card:hover .sticky-note { transform: rotate(0) translateY(-2px); }
  .preview-complete { animation: auth-pop .35s ease-out both; }
  .preview-hint { animation: auth-hint 3s ease-in-out infinite; }
  .google-button:hover, .primary-button:hover { transform: translateY(-2px); }
  .google-button:active, .primary-button:active { transform: translateY(1px); }
  @keyframes auth-drift { to { transform: translate(18px, -12px) scale(1.08); } }
  @keyframes auth-sparkle { 0%, 75%, 100% { transform: rotate(0); } 82% { transform: rotate(-9deg) scale(1.08); } 90% { transform: rotate(7deg); } }
  @keyframes auth-enter { from { opacity: 0; transform: translateY(9px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes auth-float { 50% { transform: translateY(-4px); } }
  @keyframes auth-pop { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: scale(1); } }
  @keyframes auth-hint { 50% { box-shadow: 0 0 0 3px rgb(142 168 138 / 15%); } }
}

/* Palet musim mengikuti bulan lokal atau pilihan pengguna. */
html[data-season] {
  --season-bg: #faf9f6;
  --season-dot: #85755f;
  --season-desk: #f3ece1;
  --season-accent: #566b53;
  --season-accent-hover: #43563f;
  --season-accent-soft: #e4eddf;
  --season-action: #566b53;
  --season-action-hover: #43563f;
  --season-glow-1: #f5d6dc;
  --season-glow-2: #f6e6a9;
  --season-highlight: #f5d6dc;
  --season-lamp-beam: #f5cf80;
  --season-holiday: #984732;
  --season-cover: #70886a;
}
html[data-season="winter"] {
  --season-bg: #f4f7fa; --season-dot: #6f8393; --season-desk: #e6edf3;
  --season-accent: #476072; --season-accent-hover: #354b5c; --season-accent-soft: #dce8ef;
  --season-action: #476072; --season-action-hover: #354b5c;
  --season-glow-1: #cfe0eb; --season-glow-2: #f3d8a8; --season-highlight: #cfe0eb;
  --season-lamp-beam: #f3d8a8; --season-holiday: #954632; --season-cover: #627f92;
}
html[data-season="summer"] {
  --season-bg: #fcf9f1; --season-dot: #887b59; --season-desk: #f4ead3;
  --season-accent: #646d38; --season-accent-hover: #50592b; --season-accent-soft: #e7eacb;
  --season-action: #646d38; --season-action-hover: #50592b;
  --season-glow-1: #f5dc93; --season-glow-2: #f5d1b8; --season-highlight: #f5dc93;
  --season-lamp-beam: #f5dc93; --season-holiday: #984732; --season-cover: #79834c;
}
html[data-season="fall"] {
  --season-bg: #faf5ef; --season-dot: #896d58; --season-desk: #f1e3d4;
  --season-accent: #8e523e; --season-accent-hover: #743f2e; --season-accent-soft: #f0dfd5;
  --season-action: #8e523e; --season-action-hover: #743f2e;
  --season-glow-1: #f2cfa6; --season-glow-2: #e0d5eb; --season-highlight: #f2cfa6;
  --season-lamp-beam: #efbd78; --season-holiday: #b5384b; --season-cover: #a86d51;
}
html[data-season][data-theme="dark"] {
  --season-bg: #1e1d1b; --season-dot: #b9aa93; --season-desk: #252320;
  --season-accent: #7e9a7a; --season-accent-hover: #91ad8d; --season-accent-soft: #39483a;
  --season-action: #496445; --season-action-hover: #3c5339;
  --season-highlight: #5a414a; --season-lamp-beam: #d9ac60;
  --season-holiday: #e6a08a; --season-cover: #485848;
}
html[data-season="winter"][data-theme="dark"] {
  --season-bg: #191d21; --season-dot: #a7b8c5; --season-desk: #232b31;
  --season-accent: #7b9eb5; --season-accent-hover: #91b2c7; --season-accent-soft: #344651;
  --season-action: #45667d; --season-action-hover: #385469;
  --season-highlight: #344b5b; --season-lamp-beam: #e5ba73;
  --season-holiday: #f0a28a; --season-cover: #405562;
}
html[data-season="summer"][data-theme="dark"] {
  --season-bg: #201d18; --season-dot: #b7a77d; --season-desk: #2b281e;
  --season-accent: #99a362; --season-accent-hover: #acb778; --season-accent-soft: #42482c;
  --season-action: #515b29; --season-action-hover: #41491f;
  --season-highlight: #514729; --season-lamp-beam: #e6b85d;
  --season-holiday: #e6a08a; --season-cover: #505735;
}
html[data-season="fall"][data-theme="dark"] {
  --season-bg: #201b18; --season-dot: #bf9d85; --season-desk: #2c231f;
  --season-accent: #c4836b; --season-accent-hover: #d49780; --season-accent-soft: #50382f;
  --season-action: #884b36; --season-action-hover: #733d2b;
  --season-highlight: #593c2a; --season-lamp-beam: #dba15d;
  --season-holiday: #e07a86; --season-cover: #64483c;
}

```

## app/seasons.css
```css
/* Sambungkan token musim ke komponen yang sudah memakai token tema. */
html[data-season] body {
  background-color: var(--season-bg);
  background-image: radial-gradient(color-mix(in srgb, var(--season-dot) 30%, transparent) .9px, transparent .9px);
}
html[data-season] .desk-root, html[data-season] .journal-auth {
  --paper: var(--season-bg);
  --sage: var(--season-accent);
  --sage-hover: var(--season-accent-hover);
  --sage-deep: var(--season-action);
  --sage-deep-hover: var(--season-action-hover);
  --sage-light: var(--season-accent-soft);
  background-color: var(--season-bg);
  background-image: radial-gradient(color-mix(in srgb, var(--season-dot) 30%, transparent) 1px, transparent 1px);
}
html[data-season][data-theme="dark"] .desk-root,
html[data-season][data-theme="dark"] .journal-auth {
  color-scheme: dark;
  --surface: color-mix(in srgb, var(--season-bg) 93%, white);
  --white: var(--surface);
  --line: color-mix(in srgb, var(--season-bg) 83%, white);
  --ink: #f4efe6; --muted: #b5aea2;
}
html[data-season] .desk-root {
  --desk: var(--season-desk);
  --desk-line: color-mix(in srgb, var(--season-accent) 22%, var(--season-desk));
  --desk-pill: color-mix(in srgb, var(--season-desk) 70%, var(--surface));
}
html[data-season] .journey-root {
  --journal-cover: var(--season-cover);
  --holiday-national: var(--season-holiday);
}
html[data-season] .learning-desk {
  --glow-sage: color-mix(in srgb, var(--season-glow-1) 25%, transparent);
  --glow-peach: color-mix(in srgb, var(--season-glow-2) 23%, transparent);
  --lamp-warm: var(--season-lamp-beam);
}
html[data-season] .journal-auth {
  --auth-dot: var(--season-dot);
  --auth-highlight: color-mix(in srgb, var(--season-highlight) 65%, transparent);
  --auth-glow-sage: var(--season-glow-1);
  --auth-glow-peach: var(--season-glow-2);
}
html[data-season] .desk-root .book-cover {
  background-image: repeating-linear-gradient(90deg, #ffffff08 0 1px, transparent 1px 3px),
    repeating-linear-gradient(0deg, #263b2710 0 1px, transparent 1px 4px),
    linear-gradient(115deg, color-mix(in srgb, var(--season-cover) 80%, white), var(--season-cover) 65%, color-mix(in srgb, var(--season-cover) 82%, #242923));
  border-color: color-mix(in srgb, var(--season-cover) 75%, #242923);
}
html[data-season] .book-elastic, html[data-season] .book-ribbon, html[data-season] .journey-ribbon {
  background: var(--season-action);
}
html[data-season] #lamp-light stop, html[data-season] .lamp-glow-stop { stop-color: var(--season-lamp-beam); }
html[data-season] .avatar { background: var(--season-accent-soft); }
html[data-season] .desk-streak .streak-day.active i,
html[data-season] .streak-day.active i { background: var(--season-accent); }
.season-greeting { position: relative; isolation: isolate; }
.season-greeting::after {
  content: ""; position: absolute; z-index: -1; left: -2%; right: -2%; bottom: 2%; height: 25%;
  border-radius: 40% 20% 35% 25%; transform: rotate(-1deg);
  background: color-mix(in srgb, var(--season-highlight) 70%, transparent);
}

.season-picker { position: relative; display: inline-flex; z-index: 12; flex: none; }
.season-trigger {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 30px; padding: 4px 9px; border: 1px solid var(--line); border-radius: 999px;
  background: var(--season-accent-soft); color: var(--ink); font-size: 11px; font-weight: 700;
}
.season-trigger:hover { border-color: var(--season-accent); }
.season-menu {
  position: absolute; top: calc(100% + 6px); left: 0; width: 190px; padding: 5px;
  background: var(--surface); color: var(--ink); border: 1px solid var(--line);
  border-radius: 13px; box-shadow: 0 8px 22px rgb(40 32 20 / 17%);
}
.season-menu button {
  display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px;
  border: 0; border-radius: 8px; color: inherit; background: transparent; font-size: 12px; font-weight: 600; text-align: left;
}
.season-menu button span { flex: 1; }
.season-menu button:hover, .season-menu button[aria-pressed="true"] { background: var(--season-accent-soft); }
.auth-season-picker { position: absolute; top: max(14px, env(safe-area-inset-top, 0px)); right: calc(max(18px, 2.5vw) + 46px); }
.auth-season-picker .season-menu, .journey-header-actions .season-menu { left: auto; right: 0; }
.auth-season-picker .season-trigger { width: 38px; height: 38px; padding: 0; }
.desk-title-row { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 15px; }
.desk-title-row .desk-surface-title { margin-bottom: 0; }
.desk-frame { position: relative; min-width: 0; }
.seasonal-decor { position: absolute; inset: 0; pointer-events: none; user-select: none; }
.season-art-set { display: none; }
html[data-season="winter"] .season-art-set[data-art-season="winter"],
html[data-season="spring"] .season-art-set[data-art-season="spring"],
html[data-season="summer"] .season-art-set[data-art-season="summer"],
html[data-season="fall"] .season-art-set[data-art-season="fall"] { display: block; }
.season-corner {
  position: absolute; width: clamp(44px, 5vw, 82px); height: auto;
  stroke: #806e5a; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round;
}
.corner-top-left { right: calc(100% + 4px); top: 0; }
.corner-top-right { left: calc(100% + 4px); top: 0; }
.corner-bottom-left { right: calc(100% + 4px); bottom: 0; }
.corner-bottom-right { left: calc(100% + 4px); bottom: 0; }
.art-snow { fill: #e4eff5; stroke: #93acba; }
.art-snow-line { fill: none; stroke: #8caabd; }
.art-pine { fill: #8ca587; stroke: #597458; }
g.art-pine { fill: none; }
.art-stem, .art-vein { fill: none; stroke: #718565; }
.art-hat { fill: #b3a4c9; stroke: #827594; }
.art-scarf { fill: #e6ad91; stroke: #a56e57; }
.art-ribbon { fill: #e8cb87; stroke: #a58c50; }
.art-eye { fill: #61584c; stroke: none; }
.art-berry { fill: #c96f70; stroke: #965151; }
.art-ground { fill: #c1ae91; opacity: .25; stroke: none; }
.art-flower { fill: #efbdcc; stroke: #b97e93; }
.art-center { fill: #eac477; stroke: #a68a52; }
.art-sunflower, .art-sun { fill: #edce78; stroke: #a78b47; }
.art-leaf { fill: #a3bd91; stroke: #698360; }
.art-maple { fill: #d89555; stroke: #a56d3d; }
.art-clay { fill: #c98c6c; stroke: #986348; }
.art-butterfly { fill: #e8c8e1; stroke: #a982a3; }
.art-palm { fill: none; stroke: #92a482; }
html[data-theme="dark"] .season-corner { opacity: .76; }
@media (min-width: 1024px) {
  .learning-desk .desk-main { padding-inline: clamp(66px, 6.5vw, 110px); }
  .desk-title-row { margin-bottom: clamp(8px, 1.5vh, 15px); }
}
@media (max-width: 1023px) {
  .seasonal-decor { display: none; }
  .desk-title-row { margin-bottom: 10px; }
  .desk-title-row .desk-surface-title { display: block; font-size: 13px; }
  .auth-season-picker { top: 10px; right: 54px; }
  .auth-season-picker .season-trigger { width: 34px; height: 34px; min-height: 34px; }
  .journey-header-actions { gap: 5px; }
  .journey-header-actions .season-trigger { width: 32px; height: 32px; padding: 0; }
}
@media (prefers-reduced-motion: no-preference) {
  .season-floater { transform-box: fill-box; transform-origin: center; animation: season-sway 9s ease-in-out infinite; }
  @keyframes season-sway {
    0%, 100% { transform: translate(0, 0) rotate(0); }
    50% { transform: translate(1px, -2px) rotate(2deg); }
  }
}

```

## lib/use-desk.ts
```typescript
"use client";

import { useEffect, useState } from "react";
import { getStreakStats, loadDeskData, mutateDeskData, saveDeskData, subscribeDesk } from "./storage";
import type { DeskData } from "./types";

export function useDesk() {
  const [data, setData] = useState<DeskData | null>(null);
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const current = new Date();
    setNow(current);
    const initial = loadDeskData(current);
    saveDeskData(initial);
    setData(initial);
    const unsubscribe = subscribeDesk(() => setData(loadDeskData(new Date())));
    const interval = window.setInterval(() => setNow(new Date()), 15000);
    return () => { unsubscribe(); window.clearInterval(interval); };
  }, []);
  useEffect(() => {
    if (data) document.documentElement.dataset.theme = data.theme;
  }, [data]);
  function updateData(patch: Partial<DeskData>) {
    mutateDeskData(previous => ({ ...previous, ...patch }));
  }
  const streakStats = data && now ? getStreakStats(data, now) : { currentStreak: 0, weekActiveDays: Array<boolean>(7).fill(false) };
  return { data, now, updateData, streakStats };
}

```

## components/auth-journal-shell.tsx
```tsx
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { SeasonPicker } from "./season-picker";

export function AuthJournalShell({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === "dark"); }, []);
  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
  }
  return (
    <main className="auth-shell journal-auth" data-theme={dark ? "dark" : "light"}>
      <div className="auth-atmosphere" aria-hidden="true">
        <i className="auth-glow glow-sage" /><i className="auth-glow glow-peach" /><i className="auth-glow glow-lavender" />
        <svg className="auth-doodle doodle-left" viewBox="0 0 110 80" fill="none"><path d="M8 61c21-3 19-34 41-34 17 0 17 22 34 17 10-3 13-15 18-26M92 20l10-4 1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <svg className="auth-doodle doodle-right" viewBox="0 0 80 70" fill="none"><path d="m38 9 4 13 13 4-13 4-4 13-4-13-13-4 13-4 4-13Zm23 33 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
      </div>
      <SeasonPicker compact className="auth-season-picker" />
      <button type="button" className="auth-theme-toggle" aria-label={dark ? "Aktifkan tema terang" : "Aktifkan Cozy Dark Mode"} aria-pressed={dark} onClick={toggleTheme}>
        {dark ? <Sun size={19} /> : <Moon size={19} />}
      </button>
      {children}
    </main>
  );
}

```

## components/dashboard/learning-desk.tsx
```tsx
"use client";

import { useState } from "react";
import { Plus, Sparkles } from "lucide-react";
import { useDesk } from "@/lib/use-desk";
import { localDate } from "@/lib/mock-data";
import type { QuickItem } from "@/lib/types";
import { addTask, newId, saveSchedule, updateDeskNote } from "@/lib/journal-actions";
import { DeskHeader } from "./desk-header";
import { DeskLampToggle } from "./desk-lamp-toggle";
import { FocusCoffeeTimer } from "./focus-coffee-timer";
import { JourneyBookCover } from "./journey-book-cover";
import { NearestScheduleCard } from "./nearest-schedule-card";
import { QuickStickyNote } from "./quick-sticky-note";
import { StreakCard } from "./streak-card";
import { QuickAddModal } from "./quick-add-modal";
import { useSeason } from "@/hooks/use-season";
import { SeasonalDecor } from "@/components/SeasonalDecor";
import { SeasonPicker } from "@/components/season-picker";

function greeting(hour: number) {
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}

export function LearningDesk() {
  const { season } = useSeason();
  const { data, now, updateData, streakStats } = useDesk();
  const [adding, setAdding] = useState<QuickItem["kind"] | null>(null);
  const theme = data?.theme ?? "light";
  const today = now ? localDate(now) : "";
  const remaining = data?.tasks.filter(task => task.date === today && !task.done).length ?? 0;
  const dateLabel = now ? new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "short", year: "numeric" }).format(now) : "";

  function toggleTheme() {
    updateData({ theme: theme === "light" ? "dark" : "light" });
  }

  function addItem(item: QuickItem) {
    if (!data || !now) return;
    const id = newId();
    const date = localDate(now);
    if (item.kind === "task") {
      addTask(date, item.title);
    } else {
      const [hour, minute] = item.time.split(":").map(Number);
      const endTime = String(Math.min(23, hour + 1)).padStart(2, "0") + ":" + String(hour >= 23 ? 59 : minute).padStart(2, "0");
      saveSchedule({ id, title: item.title, date, startTime: item.time, endTime, color: item.color });
    }
    setAdding(null);
  }

  return (
    <div className="desk-root learning-desk" data-theme={theme}>
      <div className="desk-atmosphere" aria-hidden="true"><span /><span /></div>
      <DeskHeader nickname={data?.nickname || "Teman"} theme={theme} onToggleTheme={toggleTheme} />
      <main className="desk-main">
        <section className="desk-welcome">
          <h1><span className="season-greeting">{now ? greeting(now.getHours()) : "Meja Belajar"}</span> <Sparkles size={25} aria-hidden="true" /></h1>
          <p>{dateLabel || "Memuat tanggal..."} {now && <> · {remaining} kegiatan tersisa hari ini</>}</p>
        </section>
        <div className="desk-frame">
        <SeasonalDecor season={season} variant="desk" />
        <section className="desk-surface" aria-label="Meja Belajar">
          <div className="desk-title-row"><h2 className="desk-surface-title">Meja Belajar</h2><SeasonPicker /></div>
          <div className="desk-grid">
            <DeskLampToggle theme={theme} onToggle={toggleTheme} />
            <FocusCoffeeTimer />
            <JourneyBookCover year={now?.getFullYear() ?? null} />
            <NearestScheduleCard schedules={data?.schedules ?? []} now={now} onAdd={() => setAdding("schedule")} />
            <QuickStickyNote note={data?.notes.find(note => note.pinnedToDesk)?.content ?? ""} onChange={updateDeskNote} />
            <StreakCard streak={streakStats.currentStreak} weekActiveDays={streakStats.weekActiveDays} />
          </div>
        </section>
        </div>
        <div className="desk-add-wrap">
          <button className="desk-add-button" type="button" onClick={() => setAdding("task")} disabled={!data}><Plus size={18} /> Tambah</button>
        </div>
      </main>
      {adding && <QuickAddModal initialKind={adding} onClose={() => setAdding(null)} onAdd={addItem} />}
    </div>
  );
}

```

## components/journey/journey-shell.tsx
```tsx
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, BookOpen, NotebookPen, Archive, Moon, Sun } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useDesk } from "@/lib/use-desk";
import { formatDate, localDate, monthStart, shiftMonth } from "@/lib/mock-data";
import type { JourneyTab } from "@/lib/types";
import { JourneyCalendar } from "./journey-calendar";
import { DayDetailPanel } from "./day-detail-panel";
import { ScheduleBoardTab } from "./schedule-board-tab";
import { NotesBoardTab } from "./notes-board-tab";
import { ArchiveSummaryTab } from "./archive-summary-tab";
import { JourneyPageTurn, type PageTurn } from "./journey-page-turn";
import { MobilePocketCalendar, MobileDayView } from "./mobile-pocket-page";
import { HolidayPreferencesProvider } from "./holiday-preferences";
import { SeasonPicker } from "@/components/season-picker";

const tabs = [
  { id: "hari-ini", label: "Hari Ini", icon: CalendarDays },
  { id: "jadwal", label: "Jadwal", icon: BookOpen },
  { id: "catatan", label: "Catatan", icon: NotebookPen },
  { id: "arsip", label: "Arsip", icon: Archive },
] as const;

function readTab(): JourneyTab {
  const value = new URLSearchParams(window.location.search).get("tab");
  return tabs.find(tab => tab.id === value)?.id ?? "hari-ini";
}

export function JourneyShell() {
  const { data, now, updateData, streakStats } = useDesk();
  const [tab, setTab] = useState<JourneyTab>("hari-ini");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [month, setMonth] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<"date" | "today">("today");
  const [turn, setTurn] = useState<PageTurn | null>(null);
  const turnRef = useRef<PageTurn | null>(null);
  const turnTimer = useRef<number | null>(null);
  const turnId = useRef(0);
  const commitDate = useCallback((date: string) => {
    setSelectedDate(date);
    setMonth(monthStart(date));
  }, []);
  const finishTurn = useCallback((id?: number) => {
    const pending = turnRef.current;
    if (!pending || (id !== undefined && pending.id !== id)) return;
    if (turnTimer.current !== null) window.clearTimeout(turnTimer.current);
    turnTimer.current = null;
    turnRef.current = null;
    commitDate(pending.toDate);
    setTurn(null);
  }, [commitDate]);
  useEffect(() => {
    const sync = () => { finishTurn(); setTab(readTab()); };
    sync();
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      if (turnTimer.current !== null) window.clearTimeout(turnTimer.current);
      turnRef.current = null;
    };
  }, [finishTurn]);

  function changeTab(next: JourneyTab) {
    finishTurn();
    setTab(next);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", next);
    window.history.pushState(null, "", url);
  }
  const today = now ? localDate(now) : "";
  const selected = selectedDate ?? today;
  const activeMonth = month ?? (selected ? monthStart(selected) : "");
  function selectDate(date: string) {
    finishTurn();
    commitDate(date);
  }
  function navigateTo(date: string) {
    const fromDate = turnRef.current?.toDate ?? selected;
    const fromMonth = monthStart(fromDate);
    const toMonth = monthStart(date);
    // Complete the previous turn before starting the next one on rapid clicks.
    finishTurn();
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fromDate || fromMonth === toMonth || !desktop || reduced || tab !== "hari-ini") {
      commitDate(date);
      return;
    }
    const nextTurn: PageTurn = {
      id: ++turnId.current, fromMonth, fromDate, toMonth, toDate: date,
      direction: toMonth > fromMonth ? "next" : "prev",
    };
    turnRef.current = nextTurn;
    setTurn(nextTurn);
    turnTimer.current = window.setTimeout(() => finishTurn(nextTurn.id), 650);
  }
  function navigateMonth(target: string, step: -1 | 1) {
    const destination = turnRef.current ? shiftMonth(turnRef.current.toMonth, step) : target;
    navigateTo(destination);
  }
  function goToday() {
    if (!today) return;
    if (tab === "hari-ini") navigateTo(today);
    else selectDate(today);
    setMobileView("today");
    if (tab !== "hari-ini") changeTab("hari-ini");
  }
  function openDay(date: string) {
    selectDate(date);
    setMobileView("today");
    changeTab("hari-ini");
  }
  return (
    <HolidayPreferencesProvider>
    <div className="desk-root journey-root" data-theme={data?.theme ?? "light"}>
      <header className="desk-header journey-header">
        <div className="journey-header-inner">
          <div className="journey-header-left">
            <Link className="journey-pill back-desk" href="/dashboard"><ArrowLeft size={16} /><span>Meja Belajar</span><span className="short-back">Meja</span></Link>
            <Link className="brand-link journey-brand" href="/dashboard"><BrandLogo /></Link>
          </div>
          <strong className="mobile-month">{activeMonth ? formatDate(activeMonth, { month: "short", year: "numeric" }) : "Journey"}</strong>
          <div className="journey-header-actions">
            <SeasonPicker compact />
            <button className="journey-pill today-link" type="button" onClick={goToday}><CalendarDays size={16} /> Hari Ini</button>
            <button className="journey-icon" type="button" aria-label={data?.theme === "dark" ? "Aktifkan tema siang" : "Aktifkan tema malam"}
              onClick={() => updateData({ theme: data?.theme === "dark" ? "light" : "dark" })}>{data?.theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
            <span className="avatar" aria-hidden="true">{(data?.nickname || "Teman").charAt(0).toUpperCase()}</span>
            <span className="header-name">{data?.nickname || "Teman"}</span>
          </div>
        </div>
      </header>
      <main className="journey-workspace">
        {!data || !selected ? <div className="journey-loading" aria-label="Memuat buku journey">Menyiapkan buku journey...</div> :
          <div className="journey-volume-wrap">
            <div className="journey-volume">
              <div className="journey-paper">
                {tab === "hari-ini" && <button className="journey-ribbon" type="button" onClick={goToday} aria-label="Lompat ke hari ini" title="Hari Ini" />}
                {tab === "hari-ini" ? <>
                  <div className={"journey-spread" + (turn ? " is-turning" : "")}>
                    <div className="paper-page calendar-page"><JourneyCalendar
                      selected={turn ? (turn.direction === "next" ? turn.fromDate : turn.toDate) : selected}
                      month={turn ? (turn.direction === "next" ? turn.fromMonth : turn.toMonth) : activeMonth} today={today} data={data}
                      onSelect={selectDate} onMonth={navigateMonth} onToday={() => navigateTo(today)} locked={!!turn} /></div>
                    <div className="paper-page detail-page" inert={!!turn}><DayDetailPanel
                      date={turn ? (turn.direction === "next" ? turn.toDate : turn.fromDate) : selected}
                      data={data} streak={streakStats.currentStreak} /></div>
                    {turn && <JourneyPageTurn key={turn.id} turn={turn} today={today} data={data}
                      streak={streakStats.currentStreak} onFinish={finishTurn} />}
                  </div>
                  <div className="mobile-day-view">
                    <div className="segmented-view">
                      <button type="button" aria-pressed={mobileView === "date"} onClick={() => setMobileView("date")}>Tanggal</button>
                      <button type="button" aria-pressed={mobileView === "today"} onClick={() => setMobileView("today")}>Hari Ini</button>
                    </div>
                    {mobileView === "date"
                      ? <MobilePocketCalendar date={selected} today={today} data={data} onNavigate={selectDate}
                        onSelect={date => { selectDate(date); setMobileView("today"); }} />
                      : <MobileDayView date={selected} today={today} data={data} streak={streakStats.currentStreak} onNavigate={selectDate} />}
                  </div>
                </> : <div className={"paper-page wide-page" + (tab === "jadwal" ? " schedule-page" : "")} key={tab}>
                  {tab === "jadwal" && <ScheduleBoardTab selected={selected} today={today} data={data} onSelect={openDay} />}
                  {tab === "catatan" && <NotesBoardTab notes={data.notes} date={selected} />}
                  {tab === "arsip" && <ArchiveSummaryTab data={data} onMonth={date => { openDay(date); setMobileView("date"); }} />}
                </div>}
              </div>
            </div>
            <nav className="journey-side-tabs" aria-label="Tab buku Journey">
              {tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" className={"journey-tab tab-" + id}
                aria-current={tab === id ? "page" : undefined} onClick={() => changeTab(id)}><Icon size={15} /><span>{label}</span></button>)}
            </nav>
          </div>}
      </main>
      <nav className="journey-bottom-nav" aria-label="Tab buku Journey">
        {tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" aria-current={tab === id ? "page" : undefined}
          onClick={() => changeTab(id)}><Icon size={19} /><span>{label}</span></button>)}
      </nav>
    </div>
    </HolidayPreferencesProvider>
  );
}

```

## tests/seasons.test.cjs
```javascript
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  module._compile(output, filename);
};

const { resolveSeason, isSeasonPreference } = require("../lib/seasons.ts");

test("musim otomatis mengikuti dua belas bulan lokal", () => {
  const expected = ["winter", "winter", "spring", "spring", "spring", "summer",
    "summer", "summer", "fall", "fall", "fall", "winter"];
  assert.deepEqual(expected.map((_, month) => resolveSeason("auto", new Date(2026, month, 15))), expected);
});

test("pilihan manual mengalahkan bulan dan nilai asing ditolak", () => {
  assert.equal(resolveSeason("fall", new Date(2026, 0, 1)), "fall");
  assert.equal(isSeasonPreference("auto"), true);
  assert.equal(isSeasonPreference("unknown"), false);
});

```
