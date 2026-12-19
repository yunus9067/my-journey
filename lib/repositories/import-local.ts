import { z } from "zod";
import { getPool } from "../db";
import {
  dateSchema, taskSchema, scheduleSchema, noteSchema, markerSchema, focusTimerSchema,
  preferencesSchema, userIdSchema, focusSessionSchema,
} from "../validation";
import { tasks, schedules, notes, markers, focusTimer, focusSessions, preferences } from "./index";

const legacySchedule = scheduleSchema.omit({ startTime: true, endTime: true }).extend({
  startTime: z.string().optional(), endTime: z.string().optional(), time: z.string().optional(),
});
const snapshotSchema = z.object({
  desk: z.object({
    tasks: z.array(taskSchema), schedules: z.array(legacySchedule),
    notes: z.array(noteSchema).optional(), note: z.string().optional(),
    markers: z.record(dateSchema, markerSchema.omit({ date: true })).optional(),
    theme: z.enum(["light", "dark"]).optional(),
  }),
  seasonPref: preferencesSchema.shape.seasonPref.optional(),
  lang: preferencesSchema.shape.lang.optional(),
  showCommemorations: z.boolean().optional(),
  focusTimer: focusTimerSchema.optional(),
  focusSessions: z.array(focusSessionSchema).optional(),
});

function endAfterHour(start: string) {
  const [hour, minute] = start.split(":").map(Number);
  return String(Math.min(23, hour + 1)).padStart(2, "0") + ":" +
    String(hour >= 23 ? 59 : minute).padStart(2, "0");
}

// Pass the parsed local desk snapshot and separate preference values. This function never reads browser storage.
export async function importLocal(userId: string, snapshot: unknown) {
  const user = userIdSchema.parse(userId);
  const data = snapshotSchema.parse(snapshot);
  const normalizedSchedules = data.desk.schedules.map(item => {
    const startTime = item.startTime || item.time || "09:00";
    return scheduleSchema.parse({ ...item, startTime, endTime: item.endTime || endAfterHour(startTime) });
  });
  const importedNotes = data.desk.notes ?? (data.desk.note ? [{
    id: "legacy-desk-note", title: "Catatan Cepat", content: data.desk.note,
    color: "yellow" as const, category: "Belajar" as const, pinnedToDesk: true,
  }] : []);
  const client = await getPool().connect();
  try {
    await client.query("BEGIN");
    const claim = await client.query(
      "INSERT INTO local_imports (user_id) VALUES ($1) ON CONFLICT DO NOTHING RETURNING user_id", [user],
    );
    if (!claim.rowCount) {
      await client.query("COMMIT");
      return { imported: false };
    }
    for (const item of data.desk.tasks) await tasks.insertIfMissing(user, item, client);
    for (const item of normalizedSchedules) await schedules.insertIfMissing(user, item, client);
    for (const item of importedNotes) await notes.insertIfMissing(user, item, client);
    for (const [date, marker] of Object.entries(data.desk.markers ?? {})) {
      await markers.insertIfMissing(user, { ...marker, date }, client);
    }
    await preferences.insertIfMissing(user, {
      seasonPref: data.seasonPref ?? "auto", lang: data.lang ?? "id",
      theme: data.desk.theme ?? "light", showCommemorations: data.showCommemorations ?? true,
    }, client);
    if (data.focusTimer) await focusTimer.insertIfMissing(user, data.focusTimer, client);
    for (const item of data.focusSessions ?? []) await focusSessions.insertIfMissing(user, item, client);
    await client.query("COMMIT");
    return { imported: true };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
