import { authClient } from "./auth-client";
import {
  applyCloudBootstrap,
  getLocalDeskSnapshotForImport,
  isCloudMode,
  isLocalMigrated,
  markLocalMigrated,
  type CloudBootstrapData,
} from "./storage";
import type { SeasonPreference } from "./seasons";
import type { ChecklistItem, DayMarker, FocusTimerState, JournalNote, StudySchedule, Theme } from "./types";

let bootstrapPromise: Promise<boolean> | null = null;
let writeQueue: Promise<void> = Promise.resolve();
let noteTimer: ReturnType<typeof setTimeout> | null = null;
let pendingDeskNote: JournalNote | null = null;
let lifecycleBound = false;

function serializeNote(note: JournalNote) {
  return {
    id: note.id,
    date: note.date ?? null,
    title: note.title,
    content: note.content,
    color: note.color,
    category: note.category,
    pinnedToDesk: note.pinnedToDesk,
    updatedAt: note.updatedAt,
  };
}

function serializeTask(task: ChecklistItem) {
  return {
    id: task.id,
    date: task.date,
    title: task.title,
    done: task.done,
    color: task.color ?? null,
    createdAt: task.createdAt,
  };
}

function serializeSchedule(schedule: StudySchedule) {
  return {
    id: schedule.id,
    date: schedule.date,
    title: schedule.title,
    startTime: schedule.startTime,
    endTime: schedule.endTime,
    color: schedule.color,
    note: schedule.note ?? null,
  };
}

async function apiRequest(url: string, init: RequestInit) {
  const response = await fetch(url, {
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", ...(init.headers ?? {}) },
    ...init,
  });
  if (response.status === 401 && typeof window !== "undefined") {
    window.location.replace("/");
    return null;
  }
  if (!response.ok) {
    console.error("[CloudsDays Sync] HTTP", response.status, url);
  }
  return response;
}

function enqueue(job: () => Promise<void>) {
  writeQueue = writeQueue.then(job).catch(error => {
    console.error("[CloudsDays Sync]", error);
  });
  return writeQueue;
}

function bindLifecycleFlush() {
  if (lifecycleBound || typeof window === "undefined") return;
  lifecycleBound = true;
  const flushKeepAlive = () => {
    if (!pendingDeskNote || !isCloudMode()) return;
    if (noteTimer) {
      clearTimeout(noteTimer);
      noteTimer = null;
    }
    const note = pendingDeskNote;
    pendingDeskNote = null;
    fetch("/api/notes", {
      method: "POST",
      credentials: "same-origin",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(serializeNote(note)),
    }).catch(() => {});
  };
  window.addEventListener("pagehide", flushKeepAlive);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushKeepAlive();
  });
}

export async function bootstrapCloud(): Promise<boolean> {
  if (isCloudMode()) return true;
  if (bootstrapPromise) return bootstrapPromise;

  bootstrapPromise = (async () => {
    bindLifecycleFlush();
    const response = await fetch("/api/bootstrap", {
      credentials: "same-origin",
      cache: "no-store",
    });
    if (response.status === 401) {
      window.location.replace("/");
      return false;
    }
    if (!response.ok) {
      console.error("[CloudsDays Bootstrap] HTTP", response.status);
      return false;
    }
    let payload = (await response.json()) as CloudBootstrapData;

    if (!payload.migrated && !isLocalMigrated(payload.user.id)) {
      const snapshot = getLocalDeskSnapshotForImport();
      if (snapshot) {
        const importResponse = await fetch("/api/sync/import-local", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(snapshot),
        });
        if (importResponse.ok) {
          markLocalMigrated(payload.user.id);
          const result = (await importResponse.json()) as { imported?: boolean };
          if (result.imported) {
            const refreshed = await fetch("/api/bootstrap", {
              credentials: "same-origin",
              cache: "no-store",
            });
            if (refreshed.ok) {
              payload = (await refreshed.json()) as CloudBootstrapData;
            }
          }
        }
      }
    }

    applyCloudBootstrap(payload);
    return true;
  })()
    .catch(error => {
      console.error("[CloudsDays Bootstrap]", error);
      return false;
    })
    .finally(() => {
      bootstrapPromise = null;
    });

  return bootstrapPromise;
}

export async function flushCloudWrites() {
  if (noteTimer) {
    clearTimeout(noteTimer);
    noteTimer = null;
  }
  if (pendingDeskNote && isCloudMode()) {
    const note = pendingDeskNote;
    pendingDeskNote = null;
    enqueue(async () => {
      await apiRequest("/api/notes", {
        method: "POST",
        body: JSON.stringify(serializeNote(note)),
      });
    });
  }
  await writeQueue;
}

export function syncTaskSave(task: ChecklistItem) {
  if (!isCloudMode()) return;
  enqueue(async () => {
    await apiRequest("/api/tasks", {
      method: "POST",
      body: JSON.stringify(serializeTask(task)),
    });
  });
}

export function syncTaskDelete(id: string) {
  if (!isCloudMode()) return;
  enqueue(async () => {
    await apiRequest("/api/tasks/" + encodeURIComponent(id), { method: "DELETE" });
  });
}

export function syncMarkerSave(date: string, marker: DayMarker) {
  if (!isCloudMode()) return;
  enqueue(async () => {
    await apiRequest("/api/markers", {
      method: "POST",
      body: JSON.stringify({ date, ...marker }),
    });
  });
}

export function syncScheduleSave(schedule: StudySchedule) {
  if (!isCloudMode()) return;
  enqueue(async () => {
    await apiRequest("/api/schedules", {
      method: "POST",
      body: JSON.stringify(serializeSchedule(schedule)),
    });
  });
}

export function syncScheduleDelete(id: string) {
  if (!isCloudMode()) return;
  enqueue(async () => {
    await apiRequest("/api/schedules/" + encodeURIComponent(id), { method: "DELETE" });
  });
}

export function syncNoteSave(note: JournalNote, unpinIds: string[] = []) {
  if (!isCloudMode()) return;
  enqueue(async () => {
    for (const id of unpinIds) {
      await apiRequest("/api/notes/" + encodeURIComponent(id), {
        method: "PATCH",
        body: JSON.stringify({ pinnedToDesk: false }),
      });
    }
    await apiRequest("/api/notes", {
      method: "POST",
      body: JSON.stringify(serializeNote(note)),
    });
  });
}

export function syncNoteDelete(id: string) {
  if (!isCloudMode()) return;
  enqueue(async () => {
    await apiRequest("/api/notes/" + encodeURIComponent(id), { method: "DELETE" });
  });
}

export function syncDeskNoteDebounced(note: JournalNote) {
  if (!isCloudMode()) return;
  pendingDeskNote = note;
  if (noteTimer) clearTimeout(noteTimer);
  noteTimer = setTimeout(() => {
    noteTimer = null;
    if (!pendingDeskNote) return;
    const current = pendingDeskNote;
    pendingDeskNote = null;
    enqueue(async () => {
      await apiRequest("/api/notes", {
        method: "POST",
        body: JSON.stringify(serializeNote(current)),
      });
    });
  }, 400);
}

export function syncFocusTimer(state: FocusTimerState) {
  if (!isCloudMode()) return;
  enqueue(async () => {
    await apiRequest("/api/focus", {
      method: "PUT",
      body: JSON.stringify({
        status: state.status,
        durationSeconds: Math.max(1, Math.round(state.durationSeconds)),
        remainingSeconds: Math.max(0, Math.round(state.remainingSeconds)),
        endTime: state.endTime === null ? null : Math.max(0, Math.round(state.endTime)),
      }),
    });
  });
}

export function syncPreferencesPatch(patch: {
  seasonPref?: SeasonPreference;
  lang?: "id" | "en";
  theme?: Theme;
  showCommemorations?: boolean;
}) {
  if (!isCloudMode()) return;
  enqueue(async () => {
    await apiRequest("/api/preferences", {
      method: "PATCH",
      body: JSON.stringify(patch),
    });
  });
}

export function syncUserName(name: string) {
  if (!isCloudMode()) return;
  const trimmed = name.trim();
  if (!trimmed) return;
  enqueue(async () => {
    await authClient.updateUser({ name: trimmed });
  });
}
