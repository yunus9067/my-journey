# Kode lengkap Streak Otomatis

## lib/types.ts

```typescript
export type Theme = "light" | "dark";
export type PastelColor = "sage" | "peach" | "lavender" | "yellow";
export type Highlighter = "none" | PastelColor;
export type Mood = "none" | "happy" | "focused" | "calm" | "tired";
export type JourneyTab = "hari-ini" | "jadwal" | "catatan" | "arsip";
export type DayMarker = { highlighter: Highlighter; completedSticker: boolean | null; mood: Mood };
export type ChecklistItem = { id: string; date: string; title: string; done: boolean; createdAt: string; color?: PastelColor };
export type JourneyTask = ChecklistItem;
export type StudySchedule = {
  id: string; date: string; title: string; startTime: string; endTime: string;
  color: PastelColor; note?: string;
};
export type NoteCategory = "Belajar" | "Pribadi" | "Ide" | "Penting";
export type JournalNote = {
  id: string; title: string; content: string; color: PastelColor; category: NoteCategory;
  pinnedToDesk: boolean; updatedAt: string; date?: string;
};
export type DeskData = {
  nickname: string; theme: Theme; tasks: ChecklistItem[]; schedules: StudySchedule[];
  notes: JournalNote[]; markers: Record<string, DayMarker>;
};
export type StreakStats = { currentStreak: number; weekActiveDays: boolean[] };
export type QuickItem = {
  kind: "task" | "schedule"; title: string; time: string; color: PastelColor;
};
```

## lib/mock-data.ts

```typescript
import type { DayMarker, DeskData } from "./types";

export function formatLocalDate(date: Date) {
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
}
export const localDate = formatLocalDate;
export function parseLocalDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}
export function addDays(value: string, count: number) {
  const date = parseLocalDate(value);
  date.setDate(date.getDate() + count);
  return localDate(date);
}
export function monthStart(value: string) { return value.slice(0, 7) + "-01"; }
export function shiftMonth(value: string, count: number) {
  const date = parseLocalDate(monthStart(value));
  date.setMonth(date.getMonth() + count);
  return localDate(date);
}
export function formatDate(value: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("id-ID", options).format(parseLocalDate(value));
}
export const emptyMarker: DayMarker = { highlighter: "none", completedSticker: null, mood: "none" };

export function createMockData(now: Date): DeskData {
  const date = localDate(now);
  const stamp = now.toISOString();
  const first = monthStart(date);
  const mark = (highlighter: DayMarker["highlighter"], mood: DayMarker["mood"]): DayMarker => ({ highlighter, mood, completedSticker: null });
  return {
    nickname: "Teman", theme: "light",
    tasks: [
      { id: "review", title: "Review bab 3", date, done: false, createdAt: stamp },
      { id: "practice", title: "Latihan soal", date, done: false, createdAt: stamp },
      { id: "notes", title: "Rapikan catatan", date, done: false, createdAt: stamp },
    ],
    schedules: [
      { id: "math", title: "Matematika", date, startTime: "09:00", endTime: "11:00", color: "sage" },
      { id: "physics", title: "Fisika", date, startTime: "14:00", endTime: "16:00", color: "peach" },
    ],
    notes: [
      { id: "desk-note", title: "Persiapan besok", content: "Bawa buku latihan besok!", color: "yellow", category: "Belajar", pinnedToDesk: true, updatedAt: stamp, date },
      { id: "idea-note", title: "Ide belajar", content: "Coba rangkum materi dengan peta konsep.", color: "lavender", category: "Ide", pinnedToDesk: false, updatedAt: stamp, date },
      { id: "personal-note", title: "Jeda sore", content: "Sisihkan waktu untuk istirahat sejenak.", color: "peach", category: "Pribadi", pinnedToDesk: false, updatedAt: stamp, date },
    ],
    markers: {
      [first]: mark("yellow", "calm"),
      [addDays(first, 3)]: mark("peach", "happy"),
      [addDays(first, 6)]: mark("lavender", "focused"),
      [date]: mark("sage", "focused"),
    },
  };
}
```

## lib/storage.ts

```typescript
import type { DeskData, PastelColor, StudySchedule, StreakStats } from "./types";
import { addDays, createMockData, formatLocalDate, parseLocalDate } from "./mock-data";

export { formatLocalDate };

export function getStreakStats(data: Pick<DeskData, "tasks" | "markers">, now: Date = new Date()): StreakStats {
  const completedDates = new Set(data.tasks.filter(task => task.done).map(task => task.date));
  function isActive(date: string) {
    const override = data.markers[date]?.completedSticker;
    return typeof override === "boolean" ? override : completedDates.has(date);
  }
  const today = formatLocalDate(now);
  let cursor = isActive(today) ? today : addDays(today, -1);
  let currentStreak = 0;
  while (isActive(cursor)) {
    currentStreak++;
    cursor = addDays(cursor, -1);
  }
  const monday = addDays(today, -((parseLocalDate(today).getDay() + 6) % 7));
  const weekActiveDays = Array.from({ length: 7 }, (_, index) => isActive(addDays(monday, index)));
  return { currentStreak, weekActiveDays };
}

const STORAGE_KEY = "aturharimu-desk-v1";
const CHANGE_EVENT = "aturharimu-desk-change";
let memory: DeskData | null = null;

function endAfterHour(time: string) {
  const [hour, minute] = time.split(":").map(Number);
  return String(Math.min(23, hour + 1)).padStart(2, "0") + ":" + String(hour >= 23 ? 59 : minute).padStart(2, "0");
}

export function loadDeskData(now: Date): DeskData {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return memory ?? createMockData(now);
    const saved = JSON.parse(raw) as Partial<DeskData> & { note?: string; streak?: unknown; tasks?: Array<DeskData["tasks"][number]> };
    if (!saved || !Array.isArray(saved.tasks) || !Array.isArray(saved.schedules)) return memory ?? createMockData(now);
    const stamp = now.toISOString();
    const schedules = saved.schedules.map(item => {
      const legacy = item as StudySchedule & { time?: string };
      const startTime = legacy.startTime || legacy.time || "09:00";
      return { id: item.id, date: item.date, title: item.title, color: item.color as PastelColor,
        startTime, endTime: item.endTime || endAfterHour(startTime), note: item.note };
    });
    const notes = Array.isArray(saved.notes) ? saved.notes : saved.note ? [{
      id: "legacy-desk-note", title: "Catatan Cepat", content: saved.note, color: "yellow" as const,
      category: "Belajar" as const, pinnedToDesk: true, updatedAt: stamp,
    }] : [];
    return {
      nickname: saved.nickname || "Teman", theme: saved.theme === "dark" ? "dark" : "light",
      tasks: saved.tasks.map(task => ({ ...task, createdAt: task.createdAt || stamp })),
      schedules, notes, markers: saved.markers || {},
    };
  } catch {
    return memory ?? createMockData(now);
  }
}

export function saveDeskData(data: DeskData) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  memory = data;
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* Keep the in-memory copy. */ }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function mutateDeskData(change: (data: DeskData) => DeskData) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  const next = change(loadDeskData(new Date()));
  saveDeskData(next);
  return next;
}

export function subscribeDesk(listener: () => void) {
  const onStorage = (event: StorageEvent) => { if (event.key === STORAGE_KEY || event.key === null) listener(); };
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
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
  function updateData(patch: Partial<DeskData>) {
    mutateDeskData(previous => ({ ...previous, ...patch }));
  }
  const streakStats = data && now ? getStreakStats(data, now) : { currentStreak: 0, weekActiveDays: Array<boolean>(7).fill(false) };
  return { data, now, updateData, streakStats };
}
```

## components/dashboard/streak-card.tsx

```typescript
import { Flame } from "lucide-react";
import type { StreakStats } from "@/lib/types";

export function StreakCard({ streak, weekActiveDays }: { streak: number; weekActiveDays: StreakStats["weekActiveDays"] }) {
  return (
    <article className="desk-card desk-streak">
      <h2><span className="desk-flame"><Flame size={18} fill="currentColor" /></span><span className="streak-heading"><span>Streak</span><strong>{streak} Hari</strong></span></h2>
      <div className="streak-days" aria-label={weekActiveDays.filter(Boolean).length + " dari 7 hari aktif"}>
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((day, index) => (
          <span key={day} className={"streak-day" + (weekActiveDays[index] ? " active" : "")} aria-hidden="true"><i /><small>{day}</small></span>
        ))}
      </div>
    </article>
  );
}
```

## components/dashboard/learning-desk.tsx

```typescript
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

function greeting(hour: number) {
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}

export function LearningDesk() {
  const { data, now, updateData, streakStats } = useDesk();
  const [adding, setAdding] = useState(false);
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
    setAdding(false);
  }

  return (
    <div className="desk-root" data-theme={theme}>
      <DeskHeader nickname={data?.nickname || "Teman"} theme={theme} onToggleTheme={toggleTheme} />
      <main className="desk-main">
        <section className="desk-welcome">
          <h1>{now ? greeting(now.getHours()) : "Meja Belajar"} <Sparkles size={25} aria-hidden="true" /></h1>
          <p>{dateLabel || "Memuat tanggal..."} {now && <> · {remaining} kegiatan tersisa hari ini</>}</p>
        </section>
        <section className="desk-surface" aria-label="Meja Belajar">
          <h2 className="desk-surface-title">Meja Belajar</h2>
          <div className="desk-grid">
            <DeskLampToggle theme={theme} onToggle={toggleTheme} />
            <FocusCoffeeTimer />
            <JourneyBookCover year={now?.getFullYear() ?? null} />
            <NearestScheduleCard schedules={data?.schedules ?? []} now={now} />
            <QuickStickyNote note={data?.notes.find(note => note.pinnedToDesk)?.content ?? ""} onChange={updateDeskNote} />
            <StreakCard streak={streakStats.currentStreak} weekActiveDays={streakStats.weekActiveDays} />
          </div>
        </section>
        <div className="desk-add-wrap">
          <button className="desk-add-button" type="button" onClick={() => setAdding(true)} disabled={!data}><Plus size={18} /> Tambah</button>
        </div>
      </main>
      {adding && <QuickAddModal onClose={() => setAdding(false)} onAdd={addItem} />}
    </div>
  );
}
```

## components/journey/day-detail-panel.tsx

```typescript
"use client";

import { QuickStickyNote } from "@/components/dashboard/quick-sticky-note";
import { updateDeskNote } from "@/lib/journal-actions";
import { emptyMarker, formatDate } from "@/lib/mock-data";
import type { DeskData } from "@/lib/types";
import { DayMarkerBar } from "./day-marker-bar";
import { dayComplete } from "./journey-calendar";
import { DailyChecklist } from "./daily-checklist";
import { ScheduleList } from "./schedule-list";

export function DayDetailPanel({ date, data, streak }: { date: string; data: DeskData; streak: number }) {
  const marker = data.markers[date] ?? emptyMarker;
  return (
    <div className="day-detail">
      <div className="detail-heading">
        <h2>{formatDate(date, { weekday: "long", day: "numeric", month: "short" })}</h2>
        <span className="journey-streak-badge">🔥 Streak {streak} Hari</span>
      </div>
      <DayMarkerBar date={date} marker={marker} complete={dayComplete(data, date)} />
      <DailyChecklist key={date} date={date} tasks={data.tasks} />
      <ScheduleList key={"schedule-" + date} date={date} schedules={data.schedules} />
      <QuickStickyNote note={data.notes.find(note => note.pinnedToDesk)?.content ?? ""} onChange={updateDeskNote} />
    </div>
  );
}
```

## components/journey/journey-shell.tsx

```typescript
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, BookOpen, NotebookPen, Archive, Moon, Sun, ChevronLeft, ChevronRight } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useDesk } from "@/lib/use-desk";
import { addDays, formatDate, localDate, monthStart } from "@/lib/mock-data";
import type { JourneyTab } from "@/lib/types";
import { JourneyCalendar, WeekStrip } from "./journey-calendar";
import { DayDetailPanel } from "./day-detail-panel";
import { ScheduleBoardTab } from "./schedule-board-tab";
import { NotesBoardTab } from "./notes-board-tab";
import { ArchiveSummaryTab } from "./archive-summary-tab";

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
  useEffect(() => {
    const sync = () => setTab(readTab());
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  function changeTab(next: JourneyTab) {
    setTab(next);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", next);
    window.history.pushState(null, "", url);
  }
  const today = now ? localDate(now) : "";
  const selected = selectedDate ?? today;
  const activeMonth = month ?? (selected ? monthStart(selected) : "");
  function selectDate(date: string) {
    setSelectedDate(date);
    setMonth(monthStart(date));
  }
  function goToday() {
    if (!today) return;
    selectDate(today);
    setMobileView("today");
    changeTab("hari-ini");
  }
  function openDay(date: string) {
    selectDate(date);
    setMobileView("today");
    changeTab("hari-ini");
  }
  return (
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
                  <div className="journey-spread">
                    <div className="paper-page calendar-page"><JourneyCalendar selected={selected} month={activeMonth} today={today} data={data}
                      onSelect={selectDate} onMonth={setMonth} /></div>
                    <div className="paper-page detail-page"><DayDetailPanel date={selected} data={data} streak={streakStats.currentStreak} /></div>
                  </div>
                  <div className="mobile-day-view">
                    <div className="segmented-view">
                      <button type="button" aria-pressed={mobileView === "date"} onClick={() => setMobileView("date")}>Tanggal</button>
                      <button type="button" aria-pressed={mobileView === "today"} onClick={() => setMobileView("today")}>Hari Ini</button>
                    </div>
                    {mobileView === "date"
                      ? <JourneyCalendar selected={selected} month={activeMonth} today={today} data={data} onMonth={setMonth}
                        onSelect={date => { selectDate(date); setMobileView("today"); }} />
                      : <>
                        <div className="mobile-week-controls">
                          <button className="journey-icon" type="button" aria-label="Minggu sebelumnya" onClick={() => selectDate(addDays(selected, -7))}><ChevronLeft size={16} /></button>
                          <span>{formatDate(selected, { month: "long", year: "numeric" })}</span>
                          <button className="journey-icon" type="button" aria-label="Minggu berikutnya" onClick={() => selectDate(addDays(selected, 7))}><ChevronRight size={16} /></button>
                        </div>
                        <WeekStrip selected={selected} today={today} data={data} onSelect={selectDate} />
                        <DayDetailPanel date={selected} data={data} streak={streakStats.currentStreak} />
                      </>}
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
  );
}
```

## tests/streak.test.cjs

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

const { getStreakStats, formatLocalDate, loadDeskData, saveDeskData } = require("../lib/storage.ts");
const task = date => ({ id: date, date, title: "Tugas", done: true, createdAt: "" });
const marker = completedSticker => ({ highlighter: "none", mood: "none", completedSticker });
const now = new Date(2026, 11, 20, 0, 15); // Minggu, waktu lokal
const stats = (dates, markers = {}) => getStreakStats({ tasks: dates.map(task), markers }, now);

test("tanggal lokal dan urutan Senin–Minggu", () => {
  assert.equal(formatLocalDate(now), "2026-12-20");
  assert.deepEqual(stats(["2026-12-14", "2026-12-16", "2026-12-20"]), {
    currentStreak: 1, weekActiveDays: [true, false, true, false, false, false, true],
  });
});

test("hari ini belum aktif mempertahankan streak kemarin", () => {
  assert.equal(stats(["2026-12-18", "2026-12-19"]).currentStreak, 2);
  assert.equal(stats(["2026-12-17", "2026-12-18"]).currentStreak, 0);
});

test("override manual mengalahkan checklist", () => {
  assert.deepEqual(stats(["2026-12-18", "2026-12-19", "2026-12-20"], {
    "2026-12-19": marker(false), "2026-12-20": marker(false), "2026-12-18": marker(true),
  }), { currentStreak: 0, weekActiveDays: [false, false, false, false, true, false, false] });
  assert.equal(stats(["2026-12-19"], { "2026-12-20": marker(true) }).currentStreak, 2);
  assert.equal(stats(["2026-12-20"], { "2026-12-20": marker(null) }).currentStreak, 1);
});

test("streak melintasi batas bulan dan minggu", () => {
  const result = getStreakStats({ tasks: ["2026-12-30", "2026-12-31", "2027-01-01"].map(task), markers: {} }, new Date(2027, 0, 1, 12));
  assert.equal(result.currentStreak, 3);
  assert.deepEqual(result.weekActiveDays, [false, false, true, true, true, false, false]);
});

test("nilai streak lama dibuang tanpa menghapus data lain", () => {
  let raw = JSON.stringify({ nickname: "Ayu", theme: "light", tasks: [task("2026-12-20")], schedules: [], notes: [], markers: {}, streak: 99 });
  global.window = { localStorage: { getItem: () => raw, setItem: (_, value) => { raw = value; } }, dispatchEvent: () => {} };
  const data = loadDeskData(now);
  assert.equal("streak" in data, false);
  assert.equal(getStreakStats(data, now).currentStreak, 1);
  saveDeskData(data);
  assert.equal("streak" in JSON.parse(raw), false);
  assert.equal(JSON.parse(raw).nickname, "Ayu");
});
```
