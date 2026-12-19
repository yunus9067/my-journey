import type { DeskData } from "./types";

export function localDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

export function createMockData(now: Date): DeskData {
  const date = localDate(now);
  return {
    nickname: "Teman",
    theme: "light",
    note: "Bawa buku latihan besok!",
    tasks: [
      { id: "review", title: "Review bab 3", date, done: true, color: "sage" },
      { id: "practice", title: "Latihan soal", date, done: false, color: "sage" },
      { id: "notes", title: "Rapikan catatan", date, done: false, color: "lavender" },
    ],
    schedules: [{ id: "math", title: "Latihan Matematika", date, time: "21:00", color: "peach" }],
    streak: 5,
  };
}
