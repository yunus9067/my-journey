import type { DeskData } from "./types";
import { createMockData } from "./mock-data";

const STORAGE_KEY = "aturharimu-desk-v1";

export function loadDeskData(now: Date): DeskData {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  const fallback = createMockData(now);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const saved: Partial<DeskData> = JSON.parse(raw);
    return {
      nickname: typeof saved.nickname === "string" ? saved.nickname : fallback.nickname,
      theme: saved.theme === "dark" ? "dark" : "light",
      note: typeof saved.note === "string" ? saved.note : fallback.note,
      tasks: Array.isArray(saved.tasks) ? saved.tasks : fallback.tasks,
      schedules: Array.isArray(saved.schedules) ? saved.schedules : fallback.schedules,
      streak: typeof saved.streak === "number" ? saved.streak : fallback.streak,
    };
  } catch {
    return fallback;
  }
}

export function saveDeskData(data: DeskData) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // The desk remains usable in memory when storage is unavailable.
  }
}
