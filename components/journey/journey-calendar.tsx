"use client";

import { useLanguage } from "@/hooks/use-language";

import { BookOpen, ChevronLeft, ChevronRight, Eye, EyeOff, Star } from "lucide-react";
import { addDays, emptyMarker, formatDate, localDate, monthStart, parseLocalDate, shiftMonth } from "@/lib/mock-data";
import type { DeskData, Mood } from "@/lib/types";
import { getHolidaysForDate } from "@/lib/holidays";
import { useHolidayPreferences } from "./holiday-preferences";

const weekdays = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"] as const;
export const moodClass: Record<Mood, string> = { none: "", happy: "happy", focused: "focused", calm: "calm", tired: "tired" };

export function dayComplete(data: DeskData, date: string) {
  const marker = data.markers[date] ?? emptyMarker;
  if (marker.completedSticker !== null) return marker.completedSticker;
  const tasks = data.tasks.filter(task => task.date === date);
  return tasks.length > 0 && tasks.every(task => task.done);
}

export function DayCell({ date, selected, today, data, onSelect, compact = false }: {
  date: string; selected: string; today: string; data: DeskData; onSelect: (date: string) => void; compact?: boolean;
}) {
  const { t, lang } = useLanguage();
  const marker = data.markers[date] ?? emptyMarker;
  const hasSchedule = data.schedules.some(item => item.date === date);
  const complete = dayComplete(data, date);
  const { showCommemorations } = useHolidayPreferences();
  const holidays = getHolidaysForDate(date).filter(item => showCommemorations || item.category !== "peringatan");
  const national = holidays.some(item => item.category === "libur_nasional");
  const cuti = holidays.some(item => item.category === "cuti_bersama");
  const commemoration = holidays.some(item => item.category === "peringatan");
  const holidayNames = holidays.map(item => item.name).join(", ");
  return (
    <button type="button" className={["day-cell", "highlight-" + marker.highlighter, national ? "national-holiday" : "", date === selected ? "selected" : "", date === today ? "today" : ""].join(" ")}
      title={holidayNames || undefined} aria-pressed={date === selected} aria-label={formatDate(date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }, lang) + (complete ? ", " + t("Selesai") : "") + (holidayNames ? ", " + holidayNames : "")}
      onClick={() => onSelect(date)}>
      {compact && <small>{t(weekdays[parseLocalDate(date).getDay()])}</small>}
      <span className="day-number">{parseLocalDate(date).getDate()}
        {(cuti || commemoration) && <span className="holiday-cell-dots" aria-hidden="true">
          {cuti && <i className="holiday-dot cuti" />}{commemoration && <i className="holiday-dot commemoration" />}
        </span>}
      </span>
      <span className="day-indicators" aria-hidden="true">
        {hasSchedule && <BookOpen size={11} />}
        {complete && <Star size={11} fill="currentColor" className="day-star" />}
        {marker.mood !== "none" && <i className={"mood-dot " + moodClass[marker.mood]} />}
      </span>
    </button>
  );
}

export function HolidayVisibilityToggle({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  const { showCommemorations, toggleCommemorations } = useHolidayPreferences();
  const Icon = showCommemorations ? Eye : EyeOff;
  return <button type="button" className={"holiday-visibility " + className} aria-pressed={showCommemorations}
    title={t(showCommemorations ? "Sembunyikan hari peringatan" : "Tampilkan hari peringatan")}
    onClick={toggleCommemorations}><Icon size={13} aria-hidden="true" /> {t("Peringatan")}</button>;
}

export function CalendarNavigation({ month, onMonth, onToday }: {
  month: string; onMonth: (month: string, step: -1 | 1) => void; onToday: () => void;
}) {
  const { t, lang } = useLanguage();
  const first = monthStart(month);
  return <>
    <div className="calendar-heading">
      <button className="journey-icon" type="button" onClick={() => onMonth(shiftMonth(first, -1), -1)} aria-label={t("Bulan sebelumnya")}><ChevronLeft size={18} /></button>
      <div className="calendar-title-window"><h2 className="calendar-month-title">{formatDate(first, { month: "long", year: "numeric" }, lang)}</h2></div>
      <button className="journey-icon" type="button" onClick={() => onMonth(shiftMonth(first, 1), 1)} aria-label={t("Bulan berikutnya")}><ChevronRight size={18} /></button>
    </div>
    <button className="journey-pill month-today" type="button" onClick={onToday}>{t("Bulan Ini")}</button>
  </>;
}

export function JourneyCalendar({ selected, month, today, data, onSelect, onMonth, onToday, locked = false, hideNavigation = false }: {
  selected: string; month: string; today: string; data: DeskData; onSelect: (date: string) => void;
  onMonth: (month: string, step: -1 | 1) => void; onToday?: () => void; locked?: boolean; hideNavigation?: boolean;
}) {
  const { t } = useLanguage();
  const first = monthStart(month);
  const start = parseLocalDate(first).getDay();
  const next = shiftMonth(first, 1);
  const count = parseLocalDate(addDays(next, -1)).getDate();
  return (
    <section className="journey-calendar" aria-label={t("Kalender bulanan")}>
      {!hideNavigation && <CalendarNavigation month={first} onMonth={onMonth} onToday={onToday ?? (() => onSelect(today))} />}
      <div className="calendar-content" inert={locked}>
      <div className="calendar-weekdays">{weekdays.map(day => <span key={day}>{t(day)}</span>)}</div>
      <div className="calendar-sheet-window">
      <div className="calendar-grid">
        {Array.from({ length: 42 }, (_, index) => index < start || index >= start + count
          ? <span key={index} aria-hidden="true" />
          : <DayCell key={index} date={addDays(first, index - start)} selected={selected} today={today} data={data} onSelect={onSelect} />)}
      </div>
      </div>
      <div className="calendar-legend">
        <span><Star size={14} className="day-star" fill="currentColor" /> {t("Selesai")}</span>
        <span><i className="legend-highlight" /> {t("Penting")}</span>
        <span><BookOpen size={14} /> {t("Belajar")}</span>
        <span><i className="mood-dot happy" /> Mood</span>
        <span><i className="holiday-legend-dot" /> {t("Hari besar")}</span>
        <HolidayVisibilityToggle />
      </div>
      </div>
    </section>
  );
}

export function WeekStrip({ selected, today, data, onSelect }: {
  selected: string; today: string; data: DeskData; onSelect: (date: string) => void;
}) {
  const start = addDays(selected, -parseLocalDate(selected).getDay());
  return (
    <div className="week-strip">
      {Array.from({ length: 7 }, (_, i) => {
        const date = addDays(start, i);
        return <DayCell key={date} date={date} selected={selected} today={today} data={data} onSelect={onSelect} compact />;
      })}
    </div>
  );
}
