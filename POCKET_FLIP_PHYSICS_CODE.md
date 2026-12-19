# Kode lengkap Pocket Flip Mobile

## components/journey/mobile-pocket-page.tsx

```tsx
"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, formatDate, monthStart, shiftMonth } from "@/lib/mock-data";
import type { DeskData } from "@/lib/types";
import { CalendarNavigation, JourneyCalendar, WeekStrip } from "./journey-calendar";
import { DayDetailPanel } from "./day-detail-panel";

type PocketTurn = { id: number; fromDate: string; toDate: string; direction: "next" | "prev" };

function usePocketTurn(date: string, onNavigate: (date: string) => void) {
  const [turn, setTurn] = useState<PocketTurn | null>(null);
  const pending = useRef<PocketTurn | null>(null);
  const timer = useRef<number | null>(null);
  const sequence = useRef(0);
  const navigateRef = useRef(onNavigate);
  navigateRef.current = onNavigate;

  const finish = useCallback((id?: number) => {
    const current = pending.current;
    if (!current || (id !== undefined && id !== current.id)) return;
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    pending.current = null;
    navigateRef.current(current.toDate);
    setTurn(null);
  }, []);
  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    pending.current = null;
  }, []);

  function currentDate() { return pending.current?.toDate ?? date; }
  function go(destination: string) {
    const fromDate = currentDate();
    finish();
    if (monthStart(fromDate) === monthStart(destination) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      navigateRef.current(destination);
      return;
    }
    const next: PocketTurn = { id: ++sequence.current, fromDate, toDate: destination, direction: destination > fromDate ? "next" : "prev" };
    pending.current = next;
    setTurn(next);
    timer.current = window.setTimeout(() => finish(next.id), 550);
  }
  return { turn, finish, go,
    stepMonth: (step: -1 | 1) => go(shiftMonth(monthStart(currentDate()), step)) };
}

function PocketSheet({ turn, date, renderPage, onFinish, swipe }: {
  turn: PocketTurn | null; date: string; renderPage: (date: string) => ReactNode;
  onFinish: (id: number) => void; swipe?: (step: -1 | 1) => void;
}) {
  const touch = useRef<{ x: number; y: number } | null>(null);
  function touchStart(event: TouchEvent) {
    const target = event.target as Element;
    if (!swipe || target.closest("input, textarea, button, select, [contenteditable]") || event.touches.length !== 1) { touch.current = null; return; }
    touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }
  function touchEnd(event: TouchEvent) {
    const start = touch.current;
    touch.current = null;
    if (!start || !swipe || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) swipe(dx < 0 ? 1 : -1);
  }
  const baseDate = turn ? (turn.direction === "next" ? turn.toDate : turn.fromDate) : date;
  const leafDate = turn ? (turn.direction === "next" ? turn.fromDate : turn.toDate) : date;
  return <div className="pocket-sheet-viewport" onTouchStart={touchStart} onTouchEnd={touchEnd} onTouchCancel={() => { touch.current = null; }}>
    <div key={"base-" + (turn?.id ?? "idle")} className={"pocket-base" + (turn ? " base-" + turn.direction : "")} inert={!!turn}>{renderPage(baseDate)}</div>
    {turn && <>
      <div key={"shade-" + turn.id} className={"pocket-under-shadow pocket-" + turn.direction} aria-hidden="true" />
      <div key={turn.id} className={"pocket-leaf pocket-" + turn.direction} inert aria-hidden="true"
        onAnimationEnd={event => { if (event.target === event.currentTarget) onFinish(turn.id); }}>
        {renderPage(leafDate)}
        <span className="pocket-leaf-shade" aria-hidden="true" />
      </div>
    </>}
  </div>;
}

export function MobilePocketCalendar({ date, today, data, onNavigate, onSelect }: {
  date: string; today: string; data: DeskData; onNavigate: (date: string) => void; onSelect: (date: string) => void;
}) {
  const pocket = usePocketTurn(date, onNavigate);
  const headingMonth = pocket.turn?.direction === "next" ? pocket.turn.toDate : pocket.turn?.fromDate ?? date;
  return <section className="pocket-calendar" aria-label="Kalender bulanan mobile">
    <CalendarNavigation month={headingMonth} onMonth={(_, step) => pocket.stepMonth(step)} onToday={() => pocket.go(today)} />
    <PocketSheet turn={pocket.turn} date={date} onFinish={pocket.finish} swipe={step => pocket.stepMonth(step)} renderPage={pageDate =>
      <JourneyCalendar selected={pageDate} month={monthStart(pageDate)} today={today} data={data} hideNavigation
        onSelect={onSelect} onMonth={(_, step) => pocket.stepMonth(step)} />} />
  </section>;
}

export function MobileDayView({ date, today, data, streak, onNavigate }: {
  date: string; today: string; data: DeskData; streak: number; onNavigate: (date: string) => void;
}) {
  return <section className="mobile-day-panel">
    <div className="mobile-week-controls">
      <button className="journey-icon" type="button" aria-label="Minggu sebelumnya" onClick={() => onNavigate(addDays(date, -7))}><ChevronLeft size={16} /></button>
      <span>{formatDate(date, { month: "long", year: "numeric" })}</span>
      <button className="journey-icon" type="button" aria-label="Minggu berikutnya" onClick={() => onNavigate(addDays(date, 7))}><ChevronRight size={16} /></button>
    </div>
    <WeekStrip selected={date} today={today} data={data} onSelect={onNavigate} />
    <DayDetailPanel date={date} data={data} streak={streak} />
  </section>;
}
```

## app/journey.css

```css
.journey-root {
  --book-turn-ease: cubic-bezier(.645, .045, .355, 1);
  --journal-paper: #fffdf7;
  --journal-cover: #70886a;
  --journal-edge: #daceb5;
  --journal-rule: #e4ddcf;
  --journal-dot: rgb(111 98 78 / 19%);
  --journal-yellow: #f7e8a9;
  --calendar-fold: rgb(80 65 43 / 13%);
}
.journey-root[data-theme="dark"] {
  --journal-paper: #2b2925;
  --journal-cover: #485848;
  --journal-edge: #776e5c;
  --journal-rule: #454039;
  --journal-dot: rgb(205 185 152 / 15%);
  --journal-yellow: #594b2b;
  --calendar-fold: rgb(205 185 152 / 12%);
  --butter: #594b2b;
}
.journey-header { flex: none; }
.journey-header-inner {
  width: 100%; max-width: 1024px; min-height: 56px; margin: auto;
  padding: 7px clamp(12px, 3vw, 40px); display: flex; align-items: center; justify-content: space-between; gap: 10px;
}
.journey-header-left, .journey-header-actions, .board-controls { display: flex; align-items: center; gap: 10px; }
.journey-header .brand-logo { font-size: 18px; gap: 8px; }
.journey-header .brand-mark { width: 34px; height: 34px; border-radius: 11px; background: #f6d5c3; }
.journey-header .brand-mark svg { width: 19px; height: 19px; }
.journey-pill, .journey-icon {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  border: 1px solid var(--line); background: var(--surface); color: var(--ink);
  border-radius: 999px; font-weight: 700; font-size: 12px; text-decoration: none;
}
.journey-pill { min-height: 32px; padding: 0 11px; }
.journey-icon { width: 32px; height: 32px; flex: none; }
.journey-pill:hover, .journey-icon:hover { background: var(--desk-pill); }
.short-back, .mobile-month { display: none; }
.journey-workspace {
  flex: 1; min-height: 0; width: 100%; max-width: 1024px; margin: 0 auto;
  padding: clamp(12px, 2vh, 22px) clamp(12px, 3vw, 40px) calc(clamp(14px, 2vh, 24px) + env(safe-area-inset-bottom, 0px));
  display: flex; flex-direction: column; justify-content: center;
}
.journey-volume-wrap { position: relative; padding-right: 30px; min-width: 0; }
.journey-volume {
  height: clamp(500px, calc(100dvh - 96px), 780px);
  padding: clamp(7px, 1vh, 12px); border-radius: 19px 23px 23px 19px;
  background-color: var(--journal-cover);
  background-image: repeating-linear-gradient(90deg, #ffffff0a 0 1px, transparent 1px 4px);
  box-shadow: 0 6px 16px rgb(45 36 24 / 15%), inset 0 0 0 1px rgb(43 54 38 / 25%);
}
.journey-paper {
  position: relative; height: 100%; min-height: 0; border-radius: 12px 15px 15px 12px;
  border-inline: 4px double var(--journal-edge);
  background-color: var(--journal-paper);
  background-image: radial-gradient(var(--journal-dot) .85px, transparent .85px);
  background-size: 18px 18px;
  box-shadow: 3px 0 0 var(--journal-edge), -3px 0 0 var(--journal-edge);
}
.journey-spread {
  position: relative; height: 100%; min-height: 0; display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); perspective: 2200px; transform-style: preserve-3d;
}
.paper-page {
  min-width: 0; min-height: 0; overflow-y: auto; overscroll-behavior: contain;
  scrollbar-width: thin; scrollbar-color: var(--journal-edge) transparent;
  padding: clamp(16px, min(2vw, 3vh), 32px) clamp(16px, 2.2vw, 36px);
}
.paper-page::-webkit-scrollbar { width: 5px; }
.paper-page::-webkit-scrollbar-thumb { background: var(--journal-edge); border-radius: 9px; }
.calendar-page { border-right: 1px solid var(--journal-rule); }
.detail-page { background: linear-gradient(90deg, rgb(80 65 43 / 7%), transparent 15px); }
.journey-ribbon {
  position: absolute; z-index: 2; top: -3px; left: calc(50% - 7px); width: 14px; height: 40px;
  background: #506b50; border: 0; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 83%, 0 100%);
}
.journey-ribbon:focus-visible { background: #8ea88a; }
.journey-side-tabs { position: absolute; right: 0; top: 17%; display: flex; flex-direction: column; gap: 5px; }
.journey-tab {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
  width: 30px; min-height: 68px; padding: 7px 3px;
  border: 1px solid var(--journal-rule); border-radius: 0 9px 9px 0;
  color: var(--ink); font-size: 12px; font-weight: 800; background: var(--sage-light);
}
.journey-tab > span { writing-mode: vertical-rl; line-height: 1; }
.tab-jadwal { background: var(--peach); }
.tab-catatan { background: var(--lavender); }
.tab-arsip { background: var(--butter); }
.journey-tab[aria-current="page"] { background: var(--sage-deep); color: white; }
.mobile-day-view, .journey-bottom-nav { display: none; }
.wide-page { height: 100%; padding-top: clamp(24px, 4vh, 40px); }
.journey-loading { padding: 30px; text-align: center; color: var(--muted); }
@media (prefers-reduced-motion: no-preference) {
  .journey-volume-wrap { animation: journal-enter .35s ease both; }
  @keyframes journal-enter {
    from { opacity: 0; transform: scale(.985); }
    to { opacity: 1; transform: scale(1); }
  }
}

.journey-calendar { min-height: 0; height: 100%; display: flex; flex-direction: column; justify-content: flex-start; }
.calendar-heading, .detail-heading, .board-heading {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
}
.calendar-heading {
  display: grid; grid-template-columns: 32px minmax(0, 1fr) 32px; align-self: center;
  width: min(100%, clamp(230px, 22vw, 300px)); flex-shrink: 0;
}
.calendar-heading h2 { text-align: center; font-variant-numeric: tabular-nums; }
.calendar-title-window { min-width: 0; overflow: hidden; display: grid; place-items: center; }
.calendar-heading .journey-icon, .board-controls .journey-icon, .mobile-week-controls .journey-icon { flex-shrink: 0; }
.calendar-weekdays, .month-today, .calendar-legend { flex-shrink: 0; }
.calendar-content { display: flex; flex-direction: column; flex: 1; min-height: 0; }
.board-controls { flex-shrink: 0; }
.calendar-heading h2, .detail-heading h2, .board-heading h2, .journey-board > h2 {
  font-size: clamp(17px, min(1.8vw, 3.2vh), 26px); font-weight: 800; letter-spacing: -.045em; line-height: 1.2;
}
.month-today { align-self: center; margin: 5px 0 10px; }
.calendar-weekdays, .calendar-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); }
.calendar-weekdays {
  background: rgb(131 117 92 / 8%); border-radius: 8px; color: var(--muted);
  text-align: center; font-size: 11px; padding: 7px 0; font-weight: 700;
}
.calendar-sheet-window { flex: 1; min-height: 0; overflow: hidden; display: flex; }
.calendar-grid { position: relative; flex: 1; grid-template-rows: repeat(6, minmax(32px, 1fr)); min-height: 0; }
.calendar-grid .day-cell:focus-visible { outline-offset: -3px; }
.flipping-leaf, .turn-cast-shadow { pointer-events: none; position: absolute; inset-block: 0; }
.flipping-leaf { z-index: 3; width: 50%; transform-style: preserve-3d; }
.leaf-next { left: 50%; transform-origin: left center; }
.leaf-prev { left: 0; transform-origin: right center; }
.leaf-face {
  position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden;
  background-color: var(--journal-paper);
  background-image: radial-gradient(var(--journal-dot) .85px, transparent .85px);
  background-size: 18px 18px;
}
.leaf-face.detail-page {
  background-image: linear-gradient(90deg, rgb(80 65 43 / 7%), transparent 15px), radial-gradient(var(--journal-dot) .85px, transparent .85px);
  background-size: 100% 100%, 18px 18px;
}
.leaf-face .paper-page { height: 100%; overflow: hidden; }
.leaf-back { transform: rotateY(180deg); }
.leaf-next .leaf-front, .leaf-prev .leaf-back { border-radius: 0 12px 12px 0; }
.leaf-prev .leaf-front, .leaf-next .leaf-back { border-radius: 12px 0 0 12px; }
.leaf-face::after {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0;
  background: linear-gradient(90deg, rgb(38 29 17 / 20%), transparent 45%, rgb(38 29 17 / 9%));
}
.turn-cast-shadow {
  z-index: 1; left: 0; width: 100%; opacity: 0;
  background: linear-gradient(90deg, transparent 27%, rgb(38 29 17 / 20%) 50%, transparent 73%);
}
@media (min-width: 1024px) and (prefers-reduced-motion: no-preference) {
  /* Clip outside the perspective context so the turning leaf cannot enlarge the document. */
  .journey-volume { overflow: clip; }
  .flipping-leaf { animation: leaf-next .52s cubic-bezier(.645, .045, .355, 1) both; }
  .flipping-leaf.leaf-prev { animation-name: leaf-prev; }
  .leaf-face::after { animation: leaf-shade .52s cubic-bezier(.645, .045, .355, 1) both; }
  .turn-cast-shadow { animation: cast-shade .52s cubic-bezier(.645, .045, .355, 1) both; }
  @keyframes leaf-next { from { transform: rotateY(0); } to { transform: rotateY(-180deg); } }
  @keyframes leaf-prev { from { transform: rotateY(0); } to { transform: rotateY(180deg); } }
  @keyframes leaf-shade { 0%, 100% { opacity: 0; } 50% { opacity: 1; } }
  @keyframes cast-shade { 0%, 100% { opacity: 0; } 50% { opacity: .8; } }
}
@media (max-width: 1023px) {
  .pocket-calendar { overflow-x: clip; display: flex; flex-direction: column; min-width: 0; }
  .mobile-day-panel { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
  .pocket-sheet-viewport { position: relative; perspective: 2000px; transform-style: preserve-3d; min-width: 0; }
  .pocket-calendar .pocket-sheet-viewport { touch-action: pan-y; }
  .pocket-base, .pocket-leaf {
    background-color: var(--journal-paper);
    background-image: radial-gradient(var(--journal-dot) .85px, transparent .85px);
    background-size: 18px 18px;
  }
  .pocket-leaf, .pocket-under-shadow { position: absolute; inset: 0; pointer-events: none; }
  .pocket-leaf {
    z-index: 2; transform-origin: left center; backface-visibility: hidden; -webkit-backface-visibility: hidden;
    will-change: transform; transform: translateZ(0);
  }
  .pocket-under-shadow {
    z-index: 1; opacity: 0;
    background: linear-gradient(90deg, var(--pocket-shadow), transparent 72%);
  }
  .pocket-leaf-shade {
    position: absolute; inset: 0; pointer-events: none; opacity: 0;
    will-change: opacity; transform: translateZ(0); backface-visibility: hidden;
    background: linear-gradient(90deg, transparent 65%, var(--pocket-shadow));
  }
  .journey-root { --pocket-shadow: #41301d; }
  .journey-root[data-theme="dark"] { --pocket-shadow: #000; }
}
@media (max-width: 1023px) and (prefers-reduced-motion: no-preference) {
  .pocket-leaf.pocket-next { animation: pocket-leave .46s var(--book-turn-ease) both; }
  .pocket-leaf.pocket-prev { animation: pocket-arrive .46s var(--book-turn-ease) both; }
  .pocket-base { transform-origin: left center; }
  .pocket-base.base-next { animation: pocket-base-reveal .46s var(--book-turn-ease) both; }
  .pocket-base.base-prev { animation: pocket-base-settle .46s var(--book-turn-ease) both; }
  .pocket-under-shadow, .pocket-leaf-shade { transform: translateZ(0); will-change: opacity; }
  .pocket-under-shadow.pocket-next { animation: pocket-base-shadow-out .46s var(--book-turn-ease) both; }
  .pocket-under-shadow.pocket-prev { animation: pocket-base-shadow-in .46s var(--book-turn-ease) both; }
  .pocket-leaf.pocket-prev .pocket-leaf-shade { animation: pocket-shade-out .46s var(--book-turn-ease) both; }
  .pocket-leaf.pocket-next .pocket-leaf-shade { animation: pocket-shade-in .46s var(--book-turn-ease) both; }
  @keyframes pocket-leave {
    from { transform: translateZ(0) rotateY(0deg); }
    to { transform: translateZ(0) rotateY(-90deg); }
  }
  @keyframes pocket-arrive {
    from { transform: translateZ(0) rotateY(-90deg); }
    to { transform: translateZ(0) rotateY(0deg); }
  }
  @keyframes pocket-base-reveal { from { transform: scale(.985); } to { transform: scale(1); } }
  @keyframes pocket-base-settle { from { transform: scale(1); } to { transform: scale(.985); } }
  @keyframes pocket-base-shadow-out { from { opacity: .22; } to { opacity: 0; } }
  @keyframes pocket-base-shadow-in { from { opacity: 0; } to { opacity: .22; } }
  @keyframes pocket-shade-out { from { opacity: .28; } to { opacity: 0; } }
  @keyframes pocket-shade-in { from { opacity: 0; } to { opacity: .28; } }
}
@media (max-width: 1023px) and (prefers-reduced-motion: reduce) {
  .pocket-leaf, .pocket-under-shadow { display: none; }
}
@media (max-width: 1023px), (prefers-reduced-motion: reduce) {
  .flipping-leaf, .turn-cast-shadow { display: none; }
}
.day-cell {
  position: relative; min-width: 0; min-height: 32px; display: flex; flex-direction: column;
  align-items: center; justify-content: center; border: 0; background: transparent; color: var(--ink);
  border-radius: 9px; font-size: clamp(13px, min(1.3vw, 2.3vh), 19px); font-weight: 700;
}
.day-cell::before {
  content: ""; position: absolute; width: 73%; height: 38%; top: 27%; border-radius: 4px;
  transform: rotate(-4deg); background: transparent;
}
.day-cell.highlight-yellow::before, .legend-highlight, .highlight-yellow.marker-color { background: var(--butter); }
.day-cell.highlight-peach::before, .highlight-peach.marker-color { background: var(--peach); }
.day-cell.highlight-lavender::before, .highlight-lavender.marker-color { background: var(--lavender); }
.day-cell.highlight-sage::before, .highlight-sage.marker-color { background: var(--sage-light); }
.day-number { position: relative; display: grid; place-items: center; width: clamp(24px, 3.9vh, 38px); height: clamp(24px, 3.9vh, 38px); border-radius: 50%; }
.day-cell.selected .day-number { background: var(--sage-deep); color: #fff; }
.day-cell.today:not(.selected) .day-number { box-shadow: inset 0 0 0 1px var(--sage); }
.day-cell:hover { background: rgb(131 117 92 / 9%); }
.day-indicators { position: relative; min-height: 10px; display: flex; align-items: center; justify-content: center; gap: 2px; color: var(--sage-deep); }
[data-theme="dark"] .day-indicators { color: var(--sage); }
.day-star { color: #c38e36; }
.mood-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; flex: none; }
.happy { --mood: #e7b862; }
.focused { --mood: #ab94c8; }
.calm { --mood: #87aa91; }
.tired { --mood: #d99b83; }
.mood-dot, .mood-summary b { background: var(--mood); }
.calendar-legend {
  display: flex; justify-content: center; flex-wrap: wrap; gap: 7px 12px;
  border: 1px solid var(--journal-rule); border-radius: 10px; padding: 6px; margin-top: 8px;
  color: var(--muted); font-size: 10px; font-weight: 700;
}
.calendar-legend span { display: inline-flex; align-items: center; gap: 4px; }
.legend-highlight { width: 12px; height: 9px; border-radius: 3px; }

.day-detail { display: flex; flex-direction: column; gap: clamp(8px, min(1.2vw, 1.8vh), 18px); }
.journey-streak-badge { border-radius: 999px; background: var(--peach); padding: 4px 8px; font-size: 10px; font-weight: 700; white-space: nowrap; }
.marker-bar, .marker-group { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; }
.marker-group, .marker-star { border: 1px solid var(--journal-rule); border-radius: 9px; padding: 4px 6px; }
.marker-group > span { font-size: 11px; color: var(--muted); font-weight: 700; }
.highlight-group > span { margin-right: 5px; }
.marker-color, .mood-button, .marker-star {
  display: grid; place-items: center; width: 25px; height: 25px;
  border: 1px solid var(--journal-rule); border-radius: 50%; background: transparent; color: var(--muted);
}
.marker-color { width: 18px; height: 18px; }
.marker-color.highlight-none { background: var(--journal-paper); }
.marker-color[aria-pressed="true"], .mood-button[aria-pressed="true"], .marker-star[aria-pressed="true"] {
  outline: 2px solid var(--sage); outline-offset: 1px;
}
.mood-button { color: var(--mood); border: 0; }
.marker-star { border-radius: 8px; width: 31px; height: 31px; color: #c38e36; }
.journey-section { border-top: 1px solid var(--journal-rule); padding-top: 9px; }
.journey-section h3, .archive-heading { font-size: 14px; font-weight: 800; margin-bottom: 6px; }
.journey-progress { display: flex; align-items: center; gap: 8px; margin-bottom: 7px; }
.journey-progress > div { flex: 1; height: 8px; background: var(--journal-rule); border-radius: 99px; overflow: hidden; }
.journey-progress i { display: block; height: 100%; background: var(--sage); border-radius: inherit; transition: width .25s ease; }
.journey-progress strong { border-radius: 99px; background: var(--sage-deep); color: white; padding: 2px 6px; font-size: 10px; }
.checklist-items { display: grid; gap: 3px; }
.checklist-row, .checklist-row label, .inline-add { display: flex; align-items: center; gap: 6px; }
.checklist-row { justify-content: space-between; min-width: 0; font-size: 13px; }
.checklist-row label { min-width: 0; cursor: pointer; }
.checklist-row label span { overflow-wrap: anywhere; }
.checklist-row input, .pin-checkbox input { accent-color: var(--sage-deep); flex: none; }
.checklist-row .done span { text-decoration: line-through; color: var(--muted); }
.row-action, .text-action {
  display: inline-flex; align-items: center; gap: 4px; border: 0; background: transparent;
  color: var(--muted); font-size: 12px; font-weight: 700;
}
.row-action { opacity: 0; padding: 3px; }
.checklist-row:hover .row-action, .row-action:focus-visible { opacity: 1; }
.inline-add { margin-top: 5px; color: var(--muted); }
.inline-add input, .note-search input { min-width: 0; width: 100%; border: 0; background: transparent; color: var(--ink); font-size: 12px; }
.journey-muted { color: var(--muted); font-size: 12px; line-height: 1.5; }
.journey-schedule-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; margin-bottom: 4px; }
.journey-schedule, .journal-note {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 5px;
  text-align: left; border: 1px solid var(--journal-rule); border-radius: 10px; color: var(--ink);
  padding: 8px; min-width: 0; overflow-wrap: anywhere;
}
.journey-schedule span { display: grid; gap: 2px; }
.journey-schedule small { font-size: 10px; color: var(--muted); }
.journey-schedule strong { font-size: 12px; }
.color-sage { background: var(--sage-light); }
.color-peach { background: var(--peach); }
.color-lavender { background: var(--lavender); }
.color-yellow { background: var(--butter); }
.day-detail .desk-note { margin-top: 5px; padding: 13px 12px 9px; }
.day-detail .desk-note h2 { font-size: 13px; }
.day-detail .desk-note textarea { min-height: 58px; resize: none; }

.journey-board { display: flex; flex-direction: column; gap: 13px; }
.schedule-page { display: flex; flex-direction: column; }
.schedule-board { flex: 1; min-height: 0; }
.weekly-board { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 8px; }
.schedule-board .weekly-board { flex: 1; min-height: 0; grid-template-rows: minmax(0, 1fr); align-items: stretch; }
.week-column { min-width: 0; border: 1px solid var(--journal-rule); border-radius: 12px; padding: 8px; display: flex; flex-direction: column; gap: 7px; }
.schedule-board .week-column { min-height: 0; overflow-y: auto; scrollbar-width: thin; scrollbar-color: var(--journal-edge) transparent; }
.week-column > * { flex-shrink: 0; }
.week-date { color: var(--ink); background: transparent; border: 0; font-weight: 800; font-size: 12px; }
.week-column .journey-schedule { padding: 6px; flex-wrap: wrap; }
.week-schedule { display: flex; align-items: flex-start; gap: 3px; padding: 7px; border-radius: 9px; min-width: 0; }
.week-schedule-open { display: grid; flex: 1; min-width: 0; text-align: left; color: var(--ink); background: transparent; border: 0; overflow-wrap: anywhere; }
.week-schedule-open small { font-size: 10px; color: var(--muted); }
.week-schedule-open strong { font-size: 12px; }
.week-schedule:focus-within .row-action, .week-schedule:hover .row-action { opacity: 1; }
.note-search { display: flex; align-items: center; gap: 8px; border: 1px solid var(--journal-rule); border-radius: 10px; padding: 8px 10px; }
.filter-chips, .archive-months { display: flex; flex-wrap: wrap; gap: 6px; }
.journey-pill[aria-pressed="true"] { background: var(--sage-deep); color: #fff; }
.notes-board { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.journal-note { display: flex; flex-direction: column; justify-content: flex-start; padding: 14px; min-height: 110px; }
.note-card-heading { display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 8px; }
.note-placeholder { flex-direction: row; align-items: center; justify-content: center; border: 1px dashed var(--journal-edge); background: transparent; color: var(--muted); font-weight: 700; }
.note-category { display: flex; align-items: center; gap: 5px; color: var(--muted); font-size: 10px; font-weight: 700; }
.note-excerpt { font-size: 13px; line-height: 1.5; white-space: pre-wrap; }
.save-feedback { color: var(--sage-deep); font-size: 12px; font-weight: 700; }
.archive-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.archive-stats article { display: grid; gap: 4px; padding: 12px; border: 1px solid var(--journal-rule); border-radius: 12px; }
.archive-stats strong { font-size: 22px; }
.archive-stats span { font-size: 12px; color: var(--muted); }
.mood-summary { display: grid; gap: 7px; }
.archive-panels { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.archive-panel { min-width: 0; display: flex; flex-direction: column; gap: 12px; border: 1px solid var(--journal-rule); border-radius: 14px; padding: clamp(12px, 1.5vw, 20px); background: rgb(131 117 92 / 5%); }
.archive-heading { display: flex; align-items: center; gap: 8px; margin-bottom: 0; }
.mood-summary > div { display: flex; align-items: center; gap: 8px; font-size: 12px; }
.mood-summary span { width: 48px; }
.mood-summary i { flex: 1; height: 8px; background: var(--journal-rule); border-radius: 9px; overflow: hidden; }
.mood-summary b { display: block; height: 100%; border-radius: inherit; }
.time-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.quick-form textarea, .quick-form select {
  width: 100%; padding: 9px 11px; border: 1px solid var(--line);
  border-radius: 11px; background: var(--desk-card); color: var(--ink); font: inherit;
}
.quick-form textarea { resize: vertical; min-height: 80px; }
.quick-form.note-editor-form textarea { resize: none; }

@media (min-width: 1280px) {
  .journey-workspace, .journey-header-inner { max-width: 1152px; }
}
@media (min-width: 1536px) {
  .journey-workspace, .journey-header-inner { max-width: 1400px; }
}
@media (min-width: 1024px) and (max-height: 760px) {
  .journey-header-inner { min-height: 50px; padding-block: 5px; }
  .journey-workspace { padding-block: 12px 16px; }
  .paper-page { padding-block: clamp(12px, 2.5vh, 19px); }
}
@media (max-width: 1023px) {
  .journey-header-inner { min-height: 56px; padding: 8px 16px; position: relative; }
  .journey-header-left { gap: 0; }
  .journey-brand, .back-desk span:not(.short-back), .today-link, .journey-header .avatar, .journey-header .header-name { display: none; }
  .short-back, .mobile-month { display: inline; }
  .mobile-month { position: absolute; left: 50%; transform: translateX(-50%); font-size: 15px; white-space: nowrap; }
  .journey-workspace { max-width: 760px; padding: 12px clamp(12px, 3vw, 24px) calc(80px + env(safe-area-inset-bottom, 0px)); justify-content: flex-start; }
  .journey-volume-wrap { padding: 0; }
  .journey-volume { height: auto; padding: 6px; border-radius: 16px; }
  .journey-paper { height: auto; border-radius: 10px; }
  .journey-spread, .journey-side-tabs, .journey-ribbon { display: none; }
  .mobile-day-view { display: flex; flex-direction: column; gap: 14px; padding: clamp(12px, 3vw, 24px); }
  .segmented-view { display: grid; grid-template-columns: 1fr 1fr; border-radius: 999px; background: var(--journal-rule); padding: 3px; }
  .segmented-view button { border: 0; border-radius: 999px; padding: 8px; background: transparent; color: var(--muted); font-size: 13px; font-weight: 700; }
  .segmented-view button[aria-pressed="true"] { color: white; background: var(--sage-deep); }
  .mobile-week-controls { display: grid; grid-template-columns: 26px minmax(0, 1fr) 26px; align-items: center; color: var(--muted); font-size: 12px; font-weight: 700; }
  .mobile-week-controls > span { text-align: center; font-variant-numeric: tabular-nums; }
  .mobile-week-controls .journey-icon { width: 26px; height: 26px; }
  .week-strip { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 2px; border-block: 1px solid var(--journal-rule); padding-block: 6px; }
  .week-strip .day-cell { min-height: 50px; font-size: 13px; }
  .week-strip .day-cell small { font-size: 10px; color: var(--muted); }
  .journey-calendar { height: auto; }
  .calendar-grid { grid-template-rows: repeat(6, minmax(44px, 1fr)); }
  .calendar-legend { margin-top: 12px; }
  .detail-heading { flex-wrap: wrap; }
  .day-detail { gap: 14px; }
  .journey-schedule-list, .notes-board, .weekly-board { grid-template-columns: 1fr; }
  .schedule-page { display: block; }
  .schedule-board .weekly-board { grid-template-rows: none; }
  .schedule-board .week-column { overflow: visible; }
  .archive-panels { grid-template-columns: 1fr; }
  .row-action { opacity: 1; }
  .wide-page { height: auto; overflow: visible; padding: clamp(12px, 3vw, 24px); }
  .journey-bottom-nav {
    position: fixed; z-index: 5; bottom: 0; left: 0; right: 0;
    display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 3px;
    padding: 7px 10px calc(7px + env(safe-area-inset-bottom, 0px));
    background: var(--surface); border-top: 1px solid var(--line); box-shadow: 0 -3px 12px rgb(40 32 20 / 7%);
  }
  .journey-bottom-nav button {
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
    border: 0; border-radius: 11px; background: transparent; color: var(--muted); min-height: 43px; font-size: 10px; font-weight: 700;
  }
  .journey-bottom-nav button[aria-current="page"] { background: var(--sage-light); color: var(--ink); }
  .archive-stats { gap: 5px; }
  .archive-stats article { padding: 8px; }
  .archive-stats span { font-size: 10px; }
  .board-heading { flex-wrap: wrap; }
}
@media (max-width: 379px) {
  .journey-workspace { padding-inline: 10px; }
  .mobile-day-view, .wide-page { padding-inline: 9px; }
  .marker-bar, .marker-group { gap: 4px; }
  .marker-group { padding-inline: 4px; }
  .marker-color { width: 16px; height: 16px; }
  .mood-button { width: 22px; height: 22px; }
  .archive-stats article { padding: 6px; }
}
```
