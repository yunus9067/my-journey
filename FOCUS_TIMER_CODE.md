# Kode lengkap Mode Fokus Persisten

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
export type FocusTimerState = {
  status: "idle" | "running" | "paused" | "finished";
  durationSeconds: number;
  remainingSeconds: number;
  endTime: number | null;
};
export type QuickItem = {
  kind: "task" | "schedule"; title: string; time: string; color: PastelColor;
};
```

## lib/storage.ts

```typescript
import type { DeskData, FocusTimerState, PastelColor, StudySchedule, StreakStats } from "./types";
import { addDays, createMockData, formatLocalDate, parseLocalDate } from "./mock-data";

export { formatLocalDate };

const FOCUS_KEY = "aturharimu-focus-timer-v1";
const FOCUS_EVENT = "aturharimu-focus-timer-change";
let focusMemory: FocusTimerState | null = null;

export function createFocusTimer(durationSeconds = 25 * 60): FocusTimerState {
  const duration = Number.isFinite(durationSeconds) && durationSeconds >= 1 ? Math.floor(durationSeconds) : 25 * 60;
  return { status: "idle", durationSeconds: duration, remainingSeconds: duration, endTime: null };
}

export function resolveFocusTimer(state: FocusTimerState, now = Date.now()): FocusTimerState {
  if (state.status !== "running" || state.endTime === null) return state;
  const remainingSeconds = Math.max(0, Math.ceil((state.endTime - now) / 1000));
  return remainingSeconds === 0
    ? { ...state, status: "finished", remainingSeconds: 0, endTime: null }
    : { ...state, remainingSeconds };
}

export function loadFocusTimer(): FocusTimerState {
  // TODO: Sinkronisasi opsional ke backend nanti
  try {
    const raw = window.localStorage.getItem(FOCUS_KEY);
    if (!raw) return resolveFocusTimer(focusMemory ?? createFocusTimer());
    const saved = JSON.parse(raw) as Partial<FocusTimerState>;
    if (!saved || typeof saved.durationSeconds !== "number" || !Number.isFinite(saved.durationSeconds) || saved.durationSeconds < 1) return createFocusTimer();
    const initial = createFocusTimer(saved.durationSeconds);
    if (!["idle", "running", "paused", "finished"].includes(saved.status ?? "")) return initial;
    if (typeof saved.remainingSeconds !== "number" || !Number.isFinite(saved.remainingSeconds)) return initial;
    if (saved.status === "running" && (typeof saved.endTime !== "number" || !Number.isFinite(saved.endTime))) return initial;
    const state: FocusTimerState = {
      status: saved.status!, durationSeconds: initial.durationSeconds,
      remainingSeconds: saved.status === "idle" ? initial.durationSeconds : saved.status === "finished" ? 0 :
        Math.max(0, Math.min(initial.durationSeconds, Math.ceil(saved.remainingSeconds))),
      endTime: saved.status === "running" ? saved.endTime! : null,
    };
    const resolved = resolveFocusTimer(state);
    if (state.status === "running" && resolved.status === "finished") {
      focusMemory = resolved;
      try { window.localStorage.setItem(FOCUS_KEY, JSON.stringify(resolved)); } catch { /* Keep the in-memory copy. */ }
    }
    return resolved;
  } catch {
    return resolveFocusTimer(focusMemory ?? createFocusTimer());
  }
}

export function saveFocusTimer(state: FocusTimerState) {
  // TODO: Sinkronisasi opsional ke backend nanti
  focusMemory = state;
  try { window.localStorage.setItem(FOCUS_KEY, JSON.stringify(state)); } catch { /* Keep the in-memory copy. */ }
  window.dispatchEvent(new Event(FOCUS_EVENT));
}

export function subscribeFocusTimer(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === FOCUS_KEY || event.key === null) {
      if (event.newValue === null) focusMemory = null;
      listener();
    }
  };
  window.addEventListener(FOCUS_EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(FOCUS_EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}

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

## hooks/use-focus-timer.ts

```typescript
"use client";

import { useCallback, useEffect, useState } from "react";
import { createFocusTimer, loadFocusTimer, resolveFocusTimer, saveFocusTimer, subscribeFocusTimer } from "@/lib/storage";
import type { FocusTimerState } from "@/lib/types";

export function formatFocusTime(seconds: number) {
  const safe = Math.max(0, Math.floor(seconds));
  return String(Math.floor(safe / 60)).padStart(2, "0") + ":" + String(safe % 60).padStart(2, "0");
}

export function useFocusTimer() {
  const [state, setState] = useState<FocusTimerState>(() => createFocusTimer());

  const refresh = useCallback(() => {
    const next = loadFocusTimer();
    setState(previous => previous.status === next.status && previous.durationSeconds === next.durationSeconds &&
      previous.remainingSeconds === next.remainingSeconds && previous.endTime === next.endTime ? previous : next);
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeFocusTimer(refresh);
    refresh();
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      unsubscribe();
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [refresh]);

  useEffect(() => {
    if (state.status !== "running") return;
    const interval = window.setInterval(refresh, 500);
    return () => window.clearInterval(interval);
  }, [state.status, refresh]);

  function commit(next: FocusTimerState) {
    saveFocusTimer(next);
    setState(resolveFocusTimer(next));
  }

  function start() {
    const current = loadFocusTimer();
    if (current.status === "running") return;
    const seconds = current.status === "paused" ? current.remainingSeconds : current.durationSeconds;
    if (seconds <= 0) return;
    commit({ ...current, status: "running", remainingSeconds: seconds, endTime: Date.now() + seconds * 1000 });
  }

  function pause() {
    const current = resolveFocusTimer(loadFocusTimer());
    if (current.status !== "running") { setState(current); return; }
    commit({ ...current, status: "paused", endTime: null });
  }

  function resume() {
    if (loadFocusTimer().status === "paused") start();
  }

  function reset(customSeconds?: number) {
    commit(createFocusTimer(customSeconds ?? loadFocusTimer().durationSeconds));
  }

  function setDuration(seconds: number) { reset(seconds); }

  return { ...state, start, pause, resume, reset, setDuration };
}
```

## components/dashboard/focus-coffee-timer.tsx

```typescript
"use client";

import { useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { formatFocusTime, useFocusTimer } from "@/hooks/use-focus-timer";
import { CoffeeArt } from "./coffee-art";
import { DeskDialog } from "./desk-dialog";

export function FocusCoffeeTimer() {
  const timer = useFocusTimer();
  const [open, setOpen] = useState(false);
  const running = timer.status === "running";
  const display = formatFocusTime(timer.remainingSeconds);

  return (
    <div className="coffee-control">
      <button className="coffee-trigger desk-art-button" type="button" onClick={() => setOpen(true)} aria-label="Buka kontrol Mode Fokus">
        <CoffeeArt running={running} />
        <span className="coffee-label"><span className="art-pill">{display}</span><strong>Mode Fokus</strong></span>
      </button>
      {open && <DeskDialog title="Mode Fokus" onClose={() => setOpen(false)}>
        <p className="dialog-description">Pilih durasi dan nikmati waktu fokusmu.</p>
        <div className="duration-options">
          {[25, 15, 5].map(duration => <button type="button" className="choice-button" aria-pressed={timer.durationSeconds === duration * 60} onClick={() => timer.setDuration(duration * 60)} key={duration}>{duration} menit</button>)}
        </div>
        <div className="timer-display" aria-live="off">{display}</div>
        <div className="dialog-actions">
          <button className="desk-primary" type="button" onClick={running ? timer.pause : timer.status === "paused" ? timer.resume : timer.start}>
            {running ? <Pause size={17} /> : <Play size={17} />} {running ? "Jeda" : timer.status === "paused" ? "Lanjut" : "Mulai"}
          </button>
          <button className="choice-button" type="button" onClick={() => timer.reset()}><RotateCcw size={17} /> Reset</button>
        </div>
      </DeskDialog>}
    </div>
  );
}
```

## tests/focus-timer.test.cjs

```javascript
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  module._compile(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, filename);
};
const { createFocusTimer, resolveFocusTimer, loadFocusTimer, saveFocusTimer } = require("../lib/storage.ts");

test("durasi awal dan hitung mundur memakai waktu akhir", () => {
  assert.deepEqual(createFocusTimer(), { status: "idle", durationSeconds: 1500, remainingSeconds: 1500, endTime: null });
  const running = { status: "running", durationSeconds: 300, remainingSeconds: 300, endTime: 400000 };
  assert.equal(resolveFocusTimer(running, 101500).remainingSeconds, 299);
  assert.deepEqual(resolveFocusTimer(running, 400001), { ...running, status: "finished", remainingSeconds: 0, endTime: null });
  assert.equal(resolveFocusTimer({ ...running, status: "paused", endTime: null }, 999999).remainingSeconds, 300);
});

test("refresh membaca waktu akhir dan menyimpan status finished saat kedaluwarsa", () => {
  const values = new Map();
  global.window = { localStorage: { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) }, dispatchEvent: () => {} };
  saveFocusTimer({ status: "running", durationSeconds: 300, remainingSeconds: 300, endTime: Date.now() - 1000 });
  const loaded = loadFocusTimer();
  assert.equal(loaded.status, "finished");
  assert.equal(loaded.remainingSeconds, 0);
  assert.equal(loaded.endTime, null);
  assert.equal(JSON.parse(values.get("aturharimu-focus-timer-v1")).status, "finished");
});

test("timer jeda tetap tersimpan dan data rusak kembali ke idle", () => {
  const values = new Map();
  global.window = { localStorage: { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) }, dispatchEvent: () => {} };
  const paused = { status: "paused", durationSeconds: 900, remainingSeconds: 123, endTime: null };
  saveFocusTimer(paused);
  assert.deepEqual(loadFocusTimer(), paused);
  values.set("aturharimu-focus-timer-v1", '{"status":"running","durationSeconds":900}');
  assert.equal(loadFocusTimer().status, "idle");
});
```
