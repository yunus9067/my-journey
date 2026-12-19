"use client";

import { BookOpen, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { addDays, emptyMarker, formatDate, localDate, monthStart, parseLocalDate, shiftMonth } from "@/lib/mock-data";
import type { DeskData, Mood } from "@/lib/types";

const weekdays = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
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
  const marker = data.markers[date] ?? emptyMarker;
  const hasSchedule = data.schedules.some(item => item.date === date);
  const complete = dayComplete(data, date);
  return (
    <button type="button" className={["day-cell", "highlight-" + marker.highlighter, date === selected ? "selected" : "", date === today ? "today" : ""].join(" ")}
      aria-pressed={date === selected} aria-label={formatDate(date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + (complete ? ", selesai" : "")}
      onClick={() => onSelect(date)}>
      {compact && <small>{weekdays[parseLocalDate(date).getDay()]}</small>}
      <span className="day-number">{parseLocalDate(date).getDate()}</span>
      <span className="day-indicators" aria-hidden="true">
        {hasSchedule && <BookOpen size={11} />}
        {complete && <Star size={11} fill="currentColor" className="day-star" />}
        {marker.mood !== "none" && <i className={"mood-dot " + moodClass[marker.mood]} />}
      </span>
    </button>
  );
}

export function CalendarNavigation({ month, onMonth, onToday }: {
  month: string; onMonth: (month: string, step: -1 | 1) => void; onToday: () => void;
}) {
  const first = monthStart(month);
  return <>
    <div className="calendar-heading">
      <button className="journey-icon" type="button" onClick={() => onMonth(shiftMonth(first, -1), -1)} aria-label="Bulan sebelumnya"><ChevronLeft size={18} /></button>
      <div className="calendar-title-window"><h2 className="calendar-month-title">{formatDate(first, { month: "long", year: "numeric" })}</h2></div>
      <button className="journey-icon" type="button" onClick={() => onMonth(shiftMonth(first, 1), 1)} aria-label="Bulan berikutnya"><ChevronRight size={18} /></button>
    </div>
    <button className="journey-pill month-today" type="button" onClick={onToday}>Bulan Ini</button>
  </>;
}

export function JourneyCalendar({ selected, month, today, data, onSelect, onMonth, onToday, locked = false, hideNavigation = false }: {
  selected: string; month: string; today: string; data: DeskData; onSelect: (date: string) => void;
  onMonth: (month: string, step: -1 | 1) => void; onToday?: () => void; locked?: boolean; hideNavigation?: boolean;
}) {
  const first = monthStart(month);
  const start = parseLocalDate(first).getDay();
  const next = shiftMonth(first, 1);
  const count = parseLocalDate(addDays(next, -1)).getDate();
  return (
    <section className="journey-calendar" aria-label="Kalender bulanan">
      {!hideNavigation && <CalendarNavigation month={first} onMonth={onMonth} onToday={onToday ?? (() => onSelect(today))} />}
      <div className="calendar-content" inert={locked}>
      <div className="calendar-weekdays">{weekdays.map(day => <span key={day}>{day}</span>)}</div>
      <div className="calendar-sheet-window">
      <div className="calendar-grid">
        {Array.from({ length: 42 }, (_, index) => index < start || index >= start + count
          ? <span key={index} aria-hidden="true" />
          : <DayCell key={index} date={addDays(first, index - start)} selected={selected} today={today} data={data} onSelect={onSelect} />)}
      </div>
      </div>
      <div className="calendar-legend">
        <span><Star size={14} className="day-star" fill="currentColor" /> Selesai</span>
        <span><i className="legend-highlight" /> Penting</span>
        <span><BookOpen size={14} /> Belajar</span>
        <span><i className="mood-dot happy" /> Mood</span>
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
