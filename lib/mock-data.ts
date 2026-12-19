import type { DayMarker, DeskData } from "./types";
import { localeForLanguage, type Language } from "./i18n";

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
export function formatDate(value: string, options: Intl.DateTimeFormatOptions, lang: Language = "id") {
  return new Intl.DateTimeFormat(localeForLanguage(lang), options).format(parseLocalDate(value));
}
export const emptyMarker: DayMarker = { highlighter: "none", completedSticker: null, mood: "none" };

export function createMockData(now: Date): DeskData {
  const date = localDate(now);
  const stamp = now.toISOString();
  const first = monthStart(date);
  const mark = (highlighter: DayMarker["highlighter"], mood: DayMarker["mood"]): DayMarker => ({ highlighter, mood, completedSticker: null });
  return {
    nickname: "Teman", nicknameIsDefault: true, theme: "light",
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
