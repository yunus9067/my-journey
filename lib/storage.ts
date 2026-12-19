import type {
  ChecklistItem,
  DayMarker,
  DeskData,
  FocusTimerState,
  JournalNote,
  Mood,
  NoteCategory,
  PastelColor,
  StudySchedule,
  StreakStats,
  Theme,
} from "./types";
import { addDays, createMockData, formatLocalDate, parseLocalDate } from "./mock-data";
import { isSeasonPreference, SEASON_STORAGE_KEY, type SeasonPreference } from "./seasons";

export { formatLocalDate };

const FOCUS_KEY = "aturharimu-focus-timer-v1";
const FOCUS_EVENT = "aturharimu-focus-timer-change";
const STORAGE_KEY = "aturharimu-desk-v1";
const CHANGE_EVENT = "aturharimu-desk-change";
const LANG_KEY = "cloudsdays_lang";
const COMMEMORATIONS_KEY = "aturharimu-show-commemorations-v1";

const PASTEL_COLORS = new Set<PastelColor>(["sage", "peach", "lavender", "yellow"]);
const NOTE_CATEGORIES = new Set<NoteCategory>(["Belajar", "Pribadi", "Ide", "Penting"]);
const MOODS = new Set<Mood>(["none", "happy", "focused", "calm", "tired"]);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

let cloudActive = false;
let focusMemory: FocusTimerState | null = null;
let memory: DeskData | null = null;

export type CloudBootstrapData = {
  user: { id: string; name: string; email: string; image: string | null };
  tasks: Array<{
    id: string;
    date: string;
    title: string;
    done: boolean;
    createdAt?: string | null;
    color?: PastelColor | null;
  }>;
  schedules: Array<{
    id: string;
    date: string;
    title: string;
    startTime: string;
    endTime: string;
    color: PastelColor;
    note?: string | null;
  }>;
  notes: Array<{
    id: string;
    date?: string | null;
    title: string;
    content: string;
    color: PastelColor;
    category: NoteCategory;
    pinnedToDesk: boolean;
    updatedAt?: string | null;
  }>;
  markers: Array<{
    date: string;
    highlighter: DayMarker["highlighter"];
    completedSticker: boolean | null;
    mood: DayMarker["mood"];
  }>;
  focusTimer: FocusTimerState;
  preferences: {
    seasonPref: SeasonPreference;
    lang: "id" | "en";
    theme: Theme;
    showCommemorations?: boolean;
  };
  hasPreferences?: boolean;
  migrated: boolean;
};

export function isCloudMode() {
  return cloudActive;
}

export function isLocalMigrated(userId: string) {
  try {
    return window.localStorage.getItem("cloudsdays_migrated_" + userId) === "1";
  } catch {
    return false;
  }
}

export function markLocalMigrated(userId: string) {
  try {
    window.localStorage.setItem("cloudsdays_migrated_" + userId, "1");
  } catch { /* Keep going without storage. */ }
}

function emptyDesk(): DeskData {
  return {
    nickname: "Teman",
    nicknameIsDefault: true,
    theme: "light",
    tasks: [],
    schedules: [],
    notes: [],
    markers: {},
  };
}

export function applyCloudBootstrap(payload: CloudBootstrapData) {
  const stamp = new Date().toISOString();
  const markerMap: Record<string, DayMarker> = {};
  for (const item of payload.markers) {
    markerMap[item.date] = {
      highlighter: item.highlighter,
      completedSticker: item.completedSticker,
      mood: item.mood,
    };
  }

  let localTheme: Theme = "light";
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { theme?: string };
      if (parsed.theme === "dark") localTheme = "dark";
    }
  } catch { /* Use default. */ }

  const name = payload.user.name?.trim() || "Teman";
  memory = {
    nickname: name,
    nicknameIsDefault: !payload.user.name?.trim() || name === "Teman",
    theme: payload.hasPreferences ? payload.preferences.theme : localTheme,
    tasks: payload.tasks.map((task): ChecklistItem => ({
      id: task.id,
      date: task.date,
      title: task.title,
      done: task.done,
      createdAt: task.createdAt || stamp,
      color: task.color ?? undefined,
    })),
    schedules: payload.schedules.map((item): StudySchedule => ({
      id: item.id,
      date: item.date,
      title: item.title,
      startTime: item.startTime,
      endTime: item.endTime,
      color: item.color,
      note: item.note ?? undefined,
    })),
    notes: payload.notes.map((note): JournalNote => ({
      id: note.id,
      date: note.date ?? undefined,
      title: note.title,
      content: note.content,
      color: note.color,
      category: note.category,
      pinnedToDesk: note.pinnedToDesk,
      updatedAt: note.updatedAt || stamp,
    })),
    markers: markerMap,
  };

  const timer = payload.focusTimer;
  focusMemory = resolveFocusTimer({
    status: timer.status,
    durationSeconds: Math.max(1, Math.floor(timer.durationSeconds)),
    remainingSeconds: Math.max(0, Math.floor(timer.remainingSeconds)),
    endTime: timer.status === "running" && typeof timer.endTime === "number" ? Math.round(timer.endTime) : null,
  });

  cloudActive = true;

  if (payload.hasPreferences) {
    try {
      const currentSeason = window.localStorage.getItem(SEASON_STORAGE_KEY);
      if (currentSeason !== payload.preferences.seasonPref) {
        window.localStorage.setItem(SEASON_STORAGE_KEY, payload.preferences.seasonPref);
        window.dispatchEvent(
          new CustomEvent("aturharimu-season-change", { detail: payload.preferences.seasonPref }),
        );
      }
      if (typeof payload.preferences.showCommemorations === "boolean") {
        const nextStr = String(payload.preferences.showCommemorations);
        if (window.localStorage.getItem(COMMEMORATIONS_KEY) !== nextStr) {
          window.localStorage.setItem(COMMEMORATIONS_KEY, nextStr);
          window.dispatchEvent(
            new CustomEvent("cloudsdays-commemorations-change", {
              detail: payload.preferences.showCommemorations,
            }),
          );
        }
      }
    } catch { /* Ignore storage issues. */ }
  }

  window.dispatchEvent(new Event(CHANGE_EVENT));
  window.dispatchEvent(new Event(FOCUS_EVENT));
}

export function resetCloudSession() {
  cloudActive = false;
  memory = null;
  focusMemory = null;
}

function toIsoOrUndefined(value: unknown): string | undefined {
  if (typeof value !== "string" || !value) return undefined;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? new Date(parsed).toISOString() : undefined;
}

function endAfterHour(time: string) {
  const [hour, minute] = time.split(":").map(Number);
  return (
    String(Math.min(23, hour + 1)).padStart(2, "0") +
    ":" +
    String(hour >= 23 ? 59 : minute).padStart(2, "0")
  );
}

export function getLocalFocusSnapshotForImport(): FocusTimerState | undefined {
  try {
    const raw = window.localStorage.getItem(FOCUS_KEY);
    if (!raw) return undefined;
    const saved = JSON.parse(raw) as Partial<FocusTimerState>;
    if (!saved || typeof saved.durationSeconds !== "number" || !Number.isFinite(saved.durationSeconds) || saved.durationSeconds < 1) {
      return undefined;
    }
    if (!["idle", "running", "paused", "finished"].includes(saved.status ?? "")) return undefined;
    if (typeof saved.remainingSeconds !== "number" || !Number.isFinite(saved.remainingSeconds)) return undefined;
    if (saved.status === "running" && (typeof saved.endTime !== "number" || !Number.isFinite(saved.endTime))) {
      return undefined;
    }
    return {
      status: saved.status!,
      durationSeconds: Math.floor(saved.durationSeconds),
      remainingSeconds: Math.max(0, Math.round(saved.remainingSeconds)),
      endTime: saved.status === "running" && saved.endTime !== null ? Math.round(saved.endTime!) : null,
    };
  } catch {
    return undefined;
  }
}

export function getLocalDeskSnapshotForImport(): Record<string, unknown> | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as Record<string, unknown>;
    if (!saved || !Array.isArray(saved.tasks) || !Array.isArray(saved.schedules)) return null;

    const tasks = saved.tasks
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
      .map(item => {
        const id = typeof item.id === "string" ? item.id.trim() : "";
        const date = typeof item.date === "string" ? item.date : "";
        const title = typeof item.title === "string" ? item.title.trim() : "";
        if (!id || !DATE_RE.test(date) || !title) return null;
        const color = PASTEL_COLORS.has(item.color as PastelColor) ? (item.color as PastelColor) : undefined;
        return {
          id,
          date,
          title,
          done: Boolean(item.done),
          ...(color ? { color } : {}),
          ...(toIsoOrUndefined(item.createdAt) ? { createdAt: toIsoOrUndefined(item.createdAt) } : {}),
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    const schedules = saved.schedules
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
      .map(item => {
        const id = typeof item.id === "string" ? item.id.trim() : "";
        const date = typeof item.date === "string" ? item.date : "";
        const title = typeof item.title === "string" ? item.title.trim() : "";
        if (!id || !DATE_RE.test(date) || !title) return null;
        const rawStart = typeof item.startTime === "string" ? item.startTime : typeof item.time === "string" ? item.time : "";
        const startTime = TIME_RE.test(rawStart) ? rawStart : "09:00";
        const rawEnd = typeof item.endTime === "string" ? item.endTime : "";
        const endTime = TIME_RE.test(rawEnd) ? rawEnd : endAfterHour(startTime);
        const color = PASTEL_COLORS.has(item.color as PastelColor) ? (item.color as PastelColor) : "sage";
        return {
          id,
          date,
          title,
          startTime,
          endTime,
          color,
          ...(typeof item.note === "string" ? { note: item.note } : {}),
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    const markers: Record<string, DayMarker> = {};
    if (saved.markers && typeof saved.markers === "object") {
      for (const [date, rawMarker] of Object.entries(saved.markers as Record<string, unknown>)) {
        if (!DATE_RE.test(date) || !rawMarker || typeof rawMarker !== "object") continue;
        const m = rawMarker as Record<string, unknown>;
        const highlighter =
          m.highlighter === "none" || PASTEL_COLORS.has(m.highlighter as PastelColor)
            ? (m.highlighter as DayMarker["highlighter"])
            : "none";
        const completedSticker = typeof m.completedSticker === "boolean" ? m.completedSticker : null;
        const mood = MOODS.has(m.mood as Mood) ? (m.mood as Mood) : "none";
        markers[date] = { highlighter, completedSticker, mood };
      }
    }

    const desk: Record<string, unknown> = {
      tasks,
      schedules,
      markers,
      theme: saved.theme === "dark" ? "dark" : "light",
    };

    if (Array.isArray(saved.notes)) {
      desk.notes = saved.notes
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
        .map(item => {
          const id = typeof item.id === "string" ? item.id.trim() : "";
          const title = typeof item.title === "string" && item.title.trim() ? item.title.trim() : "Catatan";
          if (!id) return null;
          const color = PASTEL_COLORS.has(item.color as PastelColor) ? (item.color as PastelColor) : "yellow";
          const category = NOTE_CATEGORIES.has(item.category as NoteCategory) ? (item.category as NoteCategory) : "Belajar";
          const date = typeof item.date === "string" && DATE_RE.test(item.date) ? item.date : undefined;
          return {
            id,
            title,
            content: typeof item.content === "string" ? item.content : "",
            color,
            category,
            pinnedToDesk: Boolean(item.pinnedToDesk),
            ...(date ? { date } : {}),
            ...(toIsoOrUndefined(item.updatedAt) ? { updatedAt: toIsoOrUndefined(item.updatedAt) } : {}),
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);
    } else if (typeof saved.note === "string" && saved.note.trim()) {
      desk.note = saved.note;
    }

    const seasonRaw = window.localStorage.getItem(SEASON_STORAGE_KEY);
    const langRaw = window.localStorage.getItem(LANG_KEY);
    const commRaw = window.localStorage.getItem(COMMEMORATIONS_KEY);
    const focusTimer = getLocalFocusSnapshotForImport();

    return {
      desk,
      ...(isSeasonPreference(seasonRaw) ? { seasonPref: seasonRaw } : {}),
      ...(langRaw === "id" || langRaw === "en" ? { lang: langRaw } : {}),
      ...(commRaw === "true" || commRaw === "false" ? { showCommemorations: commRaw === "true" } : {}),
      ...(focusTimer ? { focusTimer } : {}),
    };
  } catch {
    return null;
  }
}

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
  if (cloudActive) {
    const resolved = resolveFocusTimer(focusMemory ?? createFocusTimer());
    focusMemory = resolved;
    return resolved;
  }
  try {
    const raw = window.localStorage.getItem(FOCUS_KEY);
    if (!raw) return resolveFocusTimer(focusMemory ?? createFocusTimer());
    const saved = JSON.parse(raw) as Partial<FocusTimerState>;
    if (!saved || typeof saved.durationSeconds !== "number" || !Number.isFinite(saved.durationSeconds) || saved.durationSeconds < 1) {
      return createFocusTimer();
    }
    const initial = createFocusTimer(saved.durationSeconds);
    if (!["idle", "running", "paused", "finished"].includes(saved.status ?? "")) return initial;
    if (typeof saved.remainingSeconds !== "number" || !Number.isFinite(saved.remainingSeconds)) return initial;
    if (saved.status === "running" && (typeof saved.endTime !== "number" || !Number.isFinite(saved.endTime))) return initial;
    const state: FocusTimerState = {
      status: saved.status!,
      durationSeconds: initial.durationSeconds,
      remainingSeconds:
        saved.status === "idle"
          ? initial.durationSeconds
          : saved.status === "finished"
            ? 0
            : Math.max(0, Math.min(initial.durationSeconds, Math.ceil(saved.remainingSeconds))),
      endTime: saved.status === "running" ? saved.endTime! : null,
    };
    const resolved = resolveFocusTimer(state);
    if (state.status === "running" && resolved.status === "finished") {
      focusMemory = resolved;
      try {
        window.localStorage.setItem(FOCUS_KEY, JSON.stringify(resolved));
      } catch { /* Keep the in-memory copy. */ }
    }
    return resolved;
  } catch {
    return resolveFocusTimer(focusMemory ?? createFocusTimer());
  }
}

export function saveFocusTimer(state: FocusTimerState) {
  focusMemory = state;
  if (!cloudActive) {
    try {
      window.localStorage.setItem(FOCUS_KEY, JSON.stringify(state));
    } catch { /* Keep the in-memory copy. */ }
  }
  window.dispatchEvent(new Event(FOCUS_EVENT));
}

export function subscribeFocusTimer(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (cloudActive) return;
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

export function loadDeskData(now: Date): DeskData {
  if (cloudActive) return memory ?? emptyDesk();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return memory ?? createMockData(now);
    const saved = JSON.parse(raw) as Partial<DeskData> & {
      note?: string;
      streak?: unknown;
      tasks?: Array<DeskData["tasks"][number]>;
    };
    if (!saved || !Array.isArray(saved.tasks) || !Array.isArray(saved.schedules)) {
      return memory ?? createMockData(now);
    }
    const stamp = now.toISOString();
    const schedules = saved.schedules.map(item => {
      const legacy = item as StudySchedule & { time?: string };
      const startTime = legacy.startTime || legacy.time || "09:00";
      return {
        id: item.id,
        date: item.date,
        title: item.title,
        color: item.color as PastelColor,
        startTime,
        endTime: item.endTime || endAfterHour(startTime),
        note: item.note,
      };
    });
    const notes = Array.isArray(saved.notes)
      ? saved.notes
      : saved.note
        ? [
            {
              id: "legacy-desk-note",
              title: "Catatan Cepat",
              content: saved.note,
              color: "yellow" as const,
              category: "Belajar" as const,
              pinnedToDesk: true,
              updatedAt: stamp,
            },
          ]
        : [];
    return {
      nickname: saved.nickname || "Teman",
      nicknameIsDefault: saved.nicknameIsDefault ?? (!saved.nickname || saved.nickname === "Teman"),
      theme: saved.theme === "dark" ? "dark" : "light",
      tasks: saved.tasks.map(task => ({ ...task, createdAt: task.createdAt || stamp })),
      schedules,
      notes,
      markers: saved.markers || {},
    };
  } catch {
    return memory ?? createMockData(now);
  }
}

export function saveDeskData(data: DeskData) {
  memory = data;
  if (!cloudActive) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch { /* Keep the in-memory copy. */ }
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function mutateDeskData(change: (data: DeskData) => DeskData) {
  const next = change(loadDeskData(new Date()));
  saveDeskData(next);
  return next;
}

export function subscribeDesk(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (cloudActive) return;
    if (event.key === STORAGE_KEY || event.key === null) listener();
  };
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}
