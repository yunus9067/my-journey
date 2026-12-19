import { NextResponse } from "next/server";
import { handleApiError, requireApiUser } from "@/lib/api-auth";
import { getPool } from "@/lib/db";
import { focusTimer, markers, notes, preferences, schedules, tasks } from "@/lib/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const userId = auth.userId;

    const [taskList, scheduleList, noteList, markerList, timerState, prefs, importRow] =
      await Promise.all([
        tasks.list(userId),
        schedules.list(userId),
        notes.list(userId),
        markers.list(userId),
        focusTimer.get(userId),
        preferences.get(userId),
        getPool().query("SELECT 1 FROM local_imports WHERE user_id = $1", [userId]),
      ]);

    return NextResponse.json({
      user: {
        id: auth.user.id,
        name: auth.user.name,
        email: auth.user.email,
        image: auth.user.image ?? null,
      },
      tasks: taskList,
      schedules: scheduleList,
      notes: noteList,
      markers: markerList,
      focusTimer: timerState ?? {
        status: "idle",
        durationSeconds: 1500,
        remainingSeconds: 1500,
        endTime: null,
      },
      preferences: prefs ?? {
        seasonPref: "auto",
        lang: "id",
        theme: "light",
        showCommemorations: true,
      },
      hasPreferences: prefs !== null,
      migrated: (importRow.rowCount ?? 0) > 0,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
