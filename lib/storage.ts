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
      nickname: saved.nickname || "Teman", nicknameIsDefault: saved.nicknameIsDefault ?? (!saved.nickname || saved.nickname === "Teman"),
      theme: saved.theme === "dark" ? "dark" : "light",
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
