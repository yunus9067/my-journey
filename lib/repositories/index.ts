import { collection, singleton } from "./base";
import {
  taskSchema, scheduleSchema, noteSchema, markerSchema, focusSessionSchema,
  focusTimerSchema, preferencesSchema,
} from "../validation";

const date = "to_char(date::timestamp, 'YYYY-MM-DD')";
const timestamps = { createdAt: "created_at", updatedAt: "updated_at" };
export const tasks = collection({
  table: "tasks", schema: taskSchema, key: "id",
  fields: { id: "id", date: "date", title: "text", done: "completed", isImportant: "is_important",
    category: "category", color: "color", sortOrder: "sort_order", ...timestamps },
  read: { date }, order: "date, sort_order, created_at, id",
});
export const schedules = collection({
  table: "schedules", schema: scheduleSchema, key: "id",
  fields: { id: "id", date: "date", startTime: "start_time", endTime: "end_time", title: "title",
    color: "color", note: "note", ...timestamps },
  read: { date, startTime: "substring(start_time::text from 1 for 5)", endTime: "substring(end_time::text from 1 for 5)" },
  order: "date, start_time, id",
});
export const notes = collection({
  table: "notes", schema: noteSchema, key: "id",
  fields: { id: "id", date: "date", title: "title", content: "content", color: "color",
    category: "category", pinnedToDesk: "pinned_to_desk", ...timestamps },
  read: { date }, order: "updated_at DESC, id",
});
export const markers = collection({
  table: "day_markers", schema: markerSchema, key: "date",
  fields: { date: "date", highlighter: "highlighter", completedSticker: "completed_sticker",
    mood: "mood", updatedAt: "updated_at" },
  read: { date }, order: "date",
});
export const focusSessions = collection({
  table: "focus_sessions", schema: focusSessionSchema, key: "id",
  fields: { id: "id", startedAt: "started_at", endedAt: "ended_at",
    durationSeconds: "duration_seconds", ...timestamps },
  order: "started_at DESC, id",
});
export const focusTimer = singleton({
  table: "focus_timer_state", schema: focusTimerSchema,
  fields: { status: "status", durationSeconds: "duration_seconds", remainingSeconds: "remaining_seconds", endTime: "end_time" },
  numeric: ["endTime"], touch: "updated_at",
});
export const preferences = singleton({
  table: "user_preferences", schema: preferencesSchema,
  fields: { seasonPref: "season_pref", lang: "lang", theme: "theme", showCommemorations: "show_commemorations" },
  touch: "updated_at",
});
