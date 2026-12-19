import {
  syncDeskNoteDebounced,
  syncMarkerSave,
  syncNoteDelete,
  syncNoteSave,
  syncScheduleDelete,
  syncScheduleSave,
  syncTaskDelete,
  syncTaskSave,
} from "./cloud-sync";
import { localDate } from "./mock-data";
import { mutateDeskData } from "./storage";
import type { ChecklistItem, DayMarker, JournalNote, StudySchedule } from "./types";

export function newId() {
  return globalThis.crypto?.randomUUID?.() ?? String(Date.now()) + Math.random().toString(36).slice(2);
}

export function addTask(date: string, title: string) {
  const trimmed = title.trim();
  if (!trimmed) return;
  const task: ChecklistItem = {
    id: newId(),
    date,
    title: trimmed,
    done: false,
    createdAt: new Date().toISOString(),
  };
  mutateDeskData(data => ({ ...data, tasks: [...data.tasks, task] }));
  syncTaskSave(task);
}

export function toggleTask(id: string) {
  let updated: ChecklistItem | null = null;
  mutateDeskData(data => ({
    ...data,
    tasks: data.tasks.map(task => {
      if (task.id !== id) return task;
      updated = { ...task, done: !task.done };
      return updated;
    }),
  }));
  if (updated) syncTaskSave(updated);
}

export function deleteTask(id: string) {
  mutateDeskData(data => ({ ...data, tasks: data.tasks.filter(task => task.id !== id) }));
  syncTaskDelete(id);
}

export function setMarker(date: string, marker: DayMarker) {
  mutateDeskData(data => ({ ...data, markers: { ...data.markers, [date]: marker } }));
  syncMarkerSave(date, marker);
}

export function saveSchedule(schedule: StudySchedule) {
  mutateDeskData(data => ({
    ...data,
    schedules: [...data.schedules.filter(item => item.id !== schedule.id), schedule],
  }));
  syncScheduleSave(schedule);
}

export function deleteSchedule(id: string) {
  mutateDeskData(data => ({
    ...data,
    schedules: data.schedules.filter(item => item.id !== id),
  }));
  syncScheduleDelete(id);
}

export function saveNote(note: JournalNote) {
  let unpinIds: string[] = [];
  mutateDeskData(data => {
    if (note.pinnedToDesk) {
      unpinIds = data.notes
        .filter(item => item.id !== note.id && item.pinnedToDesk)
        .map(item => item.id);
    }
    return {
      ...data,
      notes: [
        ...data.notes
          .filter(item => item.id !== note.id)
          .map(item => (note.pinnedToDesk ? { ...item, pinnedToDesk: false } : item)),
        note,
      ],
    };
  });
  syncNoteSave(note, unpinIds);
}

export function deleteNote(id: string) {
  mutateDeskData(data => ({ ...data, notes: data.notes.filter(note => note.id !== id) }));
  syncNoteDelete(id);
}

export function updateDeskNote(content: string) {
  let savedNote: JournalNote | null = null;
  mutateDeskData(data => {
    const pinned = data.notes.find(note => note.pinnedToDesk);
    const note: JournalNote = pinned
      ? { ...pinned, content, updatedAt: new Date().toISOString() }
      : {
          id: newId(),
          title: "Catatan Cepat",
          content,
          color: "yellow",
          category: "Pribadi",
          pinnedToDesk: true,
          updatedAt: new Date().toISOString(),
          date: localDate(new Date()),
        };
    savedNote = note;
    return { ...data, notes: [...data.notes.filter(item => item.id !== note.id), note] };
  });
  if (savedNote) syncDeskNoteDebounced(savedNote);
}
