# Kode lengkap fitur Hari Besar Indonesia

## lib/holidays.ts
```typescript
export type HolidayCategory = "libur_nasional" | "cuti_bersama" | "peringatan";

export type HolidayItem = {
  date: string;
  name: string;
  category: HolidayCategory;
};

// Tanggal tetap berulang setiap tahun, dalam format MM-DD.
const annualHolidays: ReadonlyArray<{ day: string; name: string; category: HolidayCategory }> = [
  { day: "01-01", name: "Tahun Baru Masehi", category: "libur_nasional" },
  { day: "05-01", name: "Hari Buruh", category: "libur_nasional" },
  { day: "06-01", name: "Hari Lahir Pancasila", category: "libur_nasional" },
  { day: "08-17", name: "Hari Kemerdekaan RI", category: "libur_nasional" },
  { day: "12-25", name: "Hari Natal", category: "libur_nasional" },
  { day: "05-02", name: "Hari Pendidikan Nasional", category: "peringatan" },
  { day: "11-25", name: "Hari Guru Nasional", category: "peringatan" },
  { day: "12-22", name: "Hari Ibu", category: "peringatan" },
];

type YearHoliday = Omit<HolidayItem, "date">;

// TODO: Isi tanggal YYYY-MM-DD setelah memeriksa SKB 3 Menteri resmi
// untuk masing-masing tahun. Tambahkan juga tahun baru di sini bila diperlukan.
// Setiap tanggal menerima beberapa entri jika hari libur bertepatan.
const yearlyHolidays: Record<number, Record<string, readonly YearHoliday[]>> = {
  2026: {
    // "2026-MM-DD": [{ name: "Nama sesuai SKB", category: "libur_nasional" }],
    // "2026-MM-DD": [{ name: "Nama sesuai SKB", category: "cuti_bersama" }],
  },
  2027: {
    // Verifikasi tanggal hari raya dan cuti bersama dari SKB resmi tahun 2027.
  },
};

export const holidayCategoryLabels: Record<HolidayCategory, string> = {
  libur_nasional: "Libur Nasional",
  cuti_bersama: "Cuti Bersama",
  peringatan: "Peringatan",
};

function validDateKey(key: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(0);
  date.setHours(12, 0, 0, 0);
  date.setFullYear(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

export function getHolidaysForDate(dateKey: string): HolidayItem[] {
  if (!validDateKey(dateKey)) return [];
  const year = Number(dateKey.slice(0, 4));
  const fixed = annualHolidays.filter(item => item.day === dateKey.slice(5))
    .map(({ name, category }) => ({ date: dateKey, name, category }));
  const variable = (yearlyHolidays[year]?.[dateKey] ?? [])
    .map(item => ({ ...item, date: dateKey }));
  return [...fixed, ...variable];
}

export function getHolidaysForMonth(year: number, monthIndex: number): Map<string, HolidayItem[]> {
  const result = new Map<string, HolidayItem[]>();
  if (!Number.isInteger(year) || year < 1000 || year > 9999 || !Number.isInteger(monthIndex) || monthIndex < 0 || monthIndex > 11) return result;
  const prefix = String(year) + "-" + String(monthIndex + 1).padStart(2, "0") + "-";
  for (let day = 1; day <= 31; day++) {
    const key = prefix + String(day).padStart(2, "0");
    const items = getHolidaysForDate(key);
    if (items.length) result.set(key, items);
  }
  return result;
}

```

## components/journey/holiday-preferences.tsx
```tsx
"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const KEY = "aturharimu-show-commemorations-v1";
const HolidayPreferences = createContext({ showCommemorations: true, toggleCommemorations: () => {} });

export function HolidayPreferencesProvider({ children }: { children: ReactNode }) {
  const [showCommemorations, setShowCommemorations] = useState(true);

  useEffect(() => {
    function read() {
      try { setShowCommemorations(window.localStorage.getItem(KEY) !== "false"); } catch { /* Keep the default. */ }
    }
    read();
    function onStorage(event: StorageEvent) { if (event.key === KEY || event.key === null) read(); }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function toggleCommemorations() {
    const next = !showCommemorations;
    setShowCommemorations(next);
    try { window.localStorage.setItem(KEY, String(next)); } catch { /* Keep the in-memory preference. */ }
  }

  return <HolidayPreferences.Provider value={{ showCommemorations, toggleCommemorations }}>{children}</HolidayPreferences.Provider>;
}

export function useHolidayPreferences() { return useContext(HolidayPreferences); }

```

## components/journey/journey-calendar.tsx
```tsx
"use client";

import { BookOpen, ChevronLeft, ChevronRight, Eye, EyeOff, Star } from "lucide-react";
import { addDays, emptyMarker, formatDate, localDate, monthStart, parseLocalDate, shiftMonth } from "@/lib/mock-data";
import type { DeskData, Mood } from "@/lib/types";
import { getHolidaysForDate } from "@/lib/holidays";
import { useHolidayPreferences } from "./holiday-preferences";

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
  const { showCommemorations } = useHolidayPreferences();
  const holidays = getHolidaysForDate(date).filter(item => showCommemorations || item.category !== "peringatan");
  const national = holidays.some(item => item.category === "libur_nasional");
  const cuti = holidays.some(item => item.category === "cuti_bersama");
  const commemoration = holidays.some(item => item.category === "peringatan");
  const holidayNames = holidays.map(item => item.name).join(", ");
  return (
    <button type="button" className={["day-cell", "highlight-" + marker.highlighter, national ? "national-holiday" : "", date === selected ? "selected" : "", date === today ? "today" : ""].join(" ")}
      title={holidayNames || undefined} aria-pressed={date === selected} aria-label={formatDate(date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + (complete ? ", selesai" : "") + (holidayNames ? ", " + holidayNames : "")}
      onClick={() => onSelect(date)}>
      {compact && <small>{weekdays[parseLocalDate(date).getDay()]}</small>}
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
  const { showCommemorations, toggleCommemorations } = useHolidayPreferences();
  const Icon = showCommemorations ? Eye : EyeOff;
  return <button type="button" className={"holiday-visibility " + className} aria-pressed={showCommemorations}
    title={(showCommemorations ? "Sembunyikan" : "Tampilkan") + " hari peringatan"}
    onClick={toggleCommemorations}><Icon size={13} aria-hidden="true" /> Peringatan</button>;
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
        <span><i className="holiday-legend-dot" /> Hari besar</span>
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

```

## components/journey/day-detail-panel.tsx
```tsx
"use client";

import { QuickStickyNote } from "@/components/dashboard/quick-sticky-note";
import { updateDeskNote } from "@/lib/journal-actions";
import { emptyMarker, formatDate } from "@/lib/mock-data";
import type { DeskData } from "@/lib/types";
import { DayMarkerBar } from "./day-marker-bar";
import { dayComplete, HolidayVisibilityToggle } from "./journey-calendar";
import { getHolidaysForDate, holidayCategoryLabels } from "@/lib/holidays";
import { useHolidayPreferences } from "./holiday-preferences";
import { CalendarDays } from "lucide-react";
import { DailyChecklist } from "./daily-checklist";
import { ScheduleList } from "./schedule-list";

export function DayDetailPanel({ date, data, streak }: { date: string; data: DeskData; streak: number }) {
  const marker = data.markers[date] ?? emptyMarker;
  const { showCommemorations } = useHolidayPreferences();
  const holidays = getHolidaysForDate(date).filter(item => showCommemorations || item.category !== "peringatan");
  return (
    <div className="day-detail">
      <div className="detail-heading">
        <h2>{formatDate(date, { weekday: "long", day: "numeric", month: "short" })}</h2>
        <span className="journey-streak-badge">🔥 Streak {streak} Hari</span>
      </div>
      {holidays.length > 0 && <div className="holiday-info" aria-label="Hari besar tanggal ini">
        <CalendarDays size={16} aria-hidden="true" />
        <div>{holidays.map(item => <p key={item.category + item.name}>
          <strong>{item.name}</strong> <span>· {holidayCategoryLabels[item.category]}</span>
        </p>)}</div>
      </div>}
      <HolidayVisibilityToggle className="detail-holiday-toggle" />
      <DayMarkerBar date={date} marker={marker} complete={dayComplete(data, date)} />
      <DailyChecklist key={date} date={date} tasks={data.tasks} />
      <ScheduleList key={"schedule-" + date} date={date} schedules={data.schedules} />
      <QuickStickyNote note={data.notes.find(note => note.pinnedToDesk)?.content ?? ""} onChange={updateDeskNote} />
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

/* Hari besar bersifat informatif dan terpisah dari penanda pengguna. */
.journey-root {
  --holiday-national: #984732;
  --holiday-cuti: #b9754e;
  --holiday-commemoration: #8570a7;
  --holiday-badge: #f8e5d6;
  --holiday-badge-ink: #674333;
  --holiday-border: #dfbda5;
}
.journey-root[data-theme="dark"] {
  --holiday-national: #f0a28a;
  --holiday-cuti: #e3a37e;
  --holiday-commemoration: #c2a9e5;
  --holiday-badge: #45362e;
  --holiday-badge-ink: #f3d5bd;
  --holiday-border: #705445;
}
.day-cell.national-holiday:not(.selected) .day-number { color: var(--holiday-national); }
.holiday-cell-dots {
  position: absolute; top: 1px; right: -4px; display: flex; gap: 2px;
  pointer-events: none;
}
.holiday-dot, .holiday-legend-dot {
  display: inline-block; width: 5px; height: 5px; border-radius: 50%; flex: none;
}
.holiday-dot.cuti { background: var(--holiday-cuti); }
.holiday-dot.commemoration { background: var(--holiday-commemoration); }
.holiday-legend-dot { background: var(--holiday-national); width: 7px; height: 7px; }
.calendar-legend { flex-wrap: nowrap; gap: clamp(4px, .65vw, 10px); }
.calendar-legend span { gap: 3px; white-space: nowrap; }
.holiday-visibility {
  display: inline-flex; align-items: center; justify-content: center; gap: 4px;
  border: 1px solid var(--journal-rule); border-radius: 8px; padding: 3px 6px;
  background: transparent; color: var(--muted); font-size: 10px; font-weight: 700;
}
.calendar-legend .holiday-visibility { padding: 2px; font-size: 0; border: 0; flex: none; }
.holiday-visibility[aria-pressed="false"] { opacity: .7; }
.detail-holiday-toggle { display: none; }
.holiday-info {
  display: flex; align-items: flex-start; gap: 7px; min-width: 0;
  background: var(--holiday-badge); color: var(--holiday-badge-ink);
  border: 1px solid var(--holiday-border); border-radius: 10px; padding: 7px 10px;
  font-size: 12px; line-height: 1.4; overflow-wrap: anywhere;
}
.holiday-info > svg { flex: none; margin-top: 1px; }
.holiday-info span { font-size: 11px; }
@media (max-width: 1023px) {
  .detail-holiday-toggle { display: inline-flex; align-self: flex-start; }
  .calendar-legend { gap: 5px; padding-inline: 3px; font-size: 9px; }
  .calendar-legend svg { width: 12px; height: 12px; }
}
@media (max-width: 379px) {
  .calendar-legend { gap: 1.5px; padding-inline: 2px; }
}

```

## tests/holidays.test.cjs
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

const { getHolidaysForDate, getHolidaysForMonth } = require("../lib/holidays.ts");

test("tanggal tetap berulang dan kategori sesuai", () => {
  assert.equal(getHolidaysForDate("2026-08-17")[0].category, "libur_nasional");
  assert.equal(getHolidaysForDate("2027-05-02")[0].category, "peringatan");
  assert.equal(getHolidaysForDate("2027-12-25")[0].name, "Hari Natal");
});

test("peta bulan memakai indeks nol dan menolak tanggal tidak valid", () => {
  const may = getHolidaysForMonth(2026, 4);
  assert.deepEqual([...may.keys()], ["2026-05-01", "2026-05-02"]);
  assert.deepEqual(getHolidaysForDate("2026-02-30"), []);
  assert.deepEqual(getHolidaysForDate("invalid"), []);
  assert.equal(getHolidaysForMonth(2026, 12).size, 0);
});

```
