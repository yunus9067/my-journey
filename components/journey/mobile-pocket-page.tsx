"use client";

import { useLanguage } from "@/hooks/use-language";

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
  const { t } = useLanguage();
  const pocket = usePocketTurn(date, onNavigate);
  const headingMonth = pocket.turn?.direction === "next" ? pocket.turn.toDate : pocket.turn?.fromDate ?? date;
  return <section className="pocket-calendar" aria-label={t("Kalender bulanan mobile")}>
    <CalendarNavigation month={headingMonth} onMonth={(_, step) => pocket.stepMonth(step)} onToday={() => pocket.go(today)} />
    <PocketSheet turn={pocket.turn} date={date} onFinish={pocket.finish} swipe={step => pocket.stepMonth(step)} renderPage={pageDate =>
      <JourneyCalendar selected={pageDate} month={monthStart(pageDate)} today={today} data={data} hideNavigation
        onSelect={onSelect} onMonth={(_, step) => pocket.stepMonth(step)} />} />
  </section>;
}

export function MobileDayView({ date, today, data, streak, onNavigate }: {
  date: string; today: string; data: DeskData; streak: number; onNavigate: (date: string) => void;
}) {
  const { t, lang } = useLanguage();
  return <section className="mobile-day-panel">
    <div className="mobile-week-controls">
      <button className="journey-icon" type="button" aria-label={t("Minggu sebelumnya")} onClick={() => onNavigate(addDays(date, -7))}><ChevronLeft size={16} /></button>
      <span>{formatDate(date, { month: "long", year: "numeric" }, lang)}</span>
      <button className="journey-icon" type="button" aria-label={t("Minggu berikutnya")} onClick={() => onNavigate(addDays(date, 7))}><ChevronRight size={16} /></button>
    </div>
    <WeekStrip selected={date} today={today} data={data} onSelect={onNavigate} />
    <DayDetailPanel date={date} data={data} streak={streak} />
  </section>;
}
