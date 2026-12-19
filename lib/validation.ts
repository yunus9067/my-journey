import { z } from "zod";

const identifier = z.string().min(1).max(200);
export const userIdSchema = z.string().min(1).max(500).refine(value => value.trim().length > 0);
export const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value => {
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  return year >= 1 && date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}, "Tanggal tidak valid.");
const timeSchema = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);
const timestamp = z.iso.datetime({ offset: true });
const color = z.enum(["sage", "peach", "lavender", "yellow"]);
const category = z.enum(["Belajar", "Pribadi", "Ide", "Penting"]);
const timestamps = { createdAt: timestamp.optional(), updatedAt: timestamp.optional() };

export const taskSchema = z.object({
  id: identifier, date: dateSchema, title: z.string().min(1), done: z.boolean(),
  isImportant: z.boolean().optional(), category: z.string().nullable().optional(),
  color: color.nullable().optional(), sortOrder: z.number().int().optional(), ...timestamps,
});
export const scheduleSchema = z.object({
  id: identifier, date: dateSchema, title: z.string().min(1),
  startTime: timeSchema, endTime: timeSchema, color, note: z.string().nullable().optional(), ...timestamps,
});
export const noteSchema = z.object({
  id: identifier, date: dateSchema.nullable().optional(), title: z.string().min(1),
  content: z.string(), color, category, pinnedToDesk: z.boolean(), ...timestamps,
});
export const markerSchema = z.object({
  date: dateSchema, highlighter: z.enum(["none", "sage", "peach", "lavender", "yellow"]),
  completedSticker: z.boolean().nullable(), mood: z.enum(["none", "happy", "focused", "calm", "tired"]),
  updatedAt: timestamp.optional(),
});
export const focusSessionSchema = z.object({
  id: identifier, startedAt: timestamp, endedAt: timestamp.nullable().optional(),
  durationSeconds: z.number().int().positive(), ...timestamps,
});
export const focusTimerSchema = z.object({
  status: z.enum(["idle", "running", "paused", "finished"]),
  durationSeconds: z.number().int().positive(), remainingSeconds: z.number().int().nonnegative(),
  endTime: z.number().int().nonnegative().nullable(),
});
export const preferencesSchema = z.object({
  seasonPref: z.enum(["auto", "winter", "spring", "summer", "fall"]),
  lang: z.enum(["id", "en"]), theme: z.enum(["light", "dark"]),
  showCommemorations: z.boolean().optional(),
});

export type TaskRecord = z.infer<typeof taskSchema>;
export type ScheduleRecord = z.infer<typeof scheduleSchema>;
export type NoteRecord = z.infer<typeof noteSchema>;
export type MarkerRecord = z.infer<typeof markerSchema>;
export type FocusSessionRecord = z.infer<typeof focusSessionSchema>;
export type FocusTimerRecord = z.infer<typeof focusTimerSchema>;
export type PreferencesRecord = z.infer<typeof preferencesSchema>;
