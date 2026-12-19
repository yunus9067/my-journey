import { localDate } from "./mock-data";
import { mutateDeskData } from "./storage";
import type { ChecklistItem, DayMarker, JournalNote, StudySchedule } from "./types";

export function newId() {
  return globalThis.crypto?.randomUUID?.() ?? String(Date.now()) + Math.random().toString(36).slice(2);
}
export function addTask(date: string, title: string) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  const task: ChecklistItem = { id: newId(), date, title: title.trim(), done: false, createdAt: new Date().toISOString() };
  mutateDeskData(data => ({ ...data, tasks: [...data.tasks, task] }));
}
export function toggleTask(id: string) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => ({ ...data, tasks: data.tasks.map(task => task.id === id ? { ...task, done: !task.done } : task) }));
}
export function deleteTask(id: string) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => ({ ...data, tasks: data.tasks.filter(task => task.id !== id) }));
}
export function setMarker(date: string, marker: DayMarker) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => ({ ...data, markers: { ...data.markers, [date]: marker } }));
}
export function saveSchedule(schedule: StudySchedule) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => ({ ...data, schedules: [...data.schedules.filter(item => item.id !== schedule.id), schedule] }));
}
export function deleteSchedule(id: string) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => ({ ...data, schedules: data.schedules.filter(item => item.id !== id) }));
}
export function saveNote(note: JournalNote) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => ({
    ...data,
    notes: [...data.notes.filter(item => item.id !== note.id).map(item => note.pinnedToDesk ? { ...item, pinnedToDesk: false } : item), note],
  }));
}
export function deleteNote(id: string) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => ({ ...data, notes: data.notes.filter(note => note.id !== id) }));
}
export function updateDeskNote(content: string) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => {
    const pinned = data.notes.find(note => note.pinnedToDesk);
    const note: JournalNote = pinned ? { ...pinned, content, updatedAt: new Date().toISOString() } : {
      id: newId(), title: "Catatan Cepat", content, color: "yellow", category: "Pribadi",
      pinnedToDesk: true, updatedAt: new Date().toISOString(), date: localDate(new Date()),
    };
    return { ...data, notes: [...data.notes.filter(item => item.id !== note.id), note] };
  });
}
