import { NextResponse } from "next/server";
import { requireApiUser, handleApiError } from "@/lib/api-auth";
import { getPool } from "@/lib/db";
import { addDays, parseLocalDate } from "@/lib/mock-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DAY_LABELS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"] as const;

function dateInZone(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export async function GET(request: Request) {
  try {
    const auth = await requireApiUser(request);
    if (!auth.ok) return auth.response;
    const { searchParams } = new URL(request.url);
    const requestedZone = searchParams.get("timeZone")?.slice(0, 80) || "Asia/Jakarta";
    let timeZone = requestedZone;
    try { new Intl.DateTimeFormat("en-US", { timeZone }).format(); }
    catch { timeZone = "Asia/Jakarta"; }

    const today = dateInZone(new Date(), timeZone);
    const parsedToday = parseLocalDate(today);
    const monday = addDays(today, -((parsedToday.getDay() + 6) % 7));
    const nextMonday = addDays(monday, 7);
    const previousMonday = addDays(monday, -7);
    const sunday = addDays(monday, 6);
    const pool = getPool();
    const [focusResult, taskResult] = await Promise.all([
      pool.query<{ day: string; seconds: string | number; sessions: number }>(
        `SELECT to_char(started_at AT TIME ZONE $3, 'YYYY-MM-DD') AS day,
                COALESCE(SUM(duration_seconds), 0)::bigint AS seconds,
                COUNT(*)::int AS sessions
           FROM focus_sessions
          WHERE user_id = $4 AND ended_at IS NOT NULL
            AND started_at >= ($1::date::timestamp AT TIME ZONE $3)
            AND started_at < ($2::date::timestamp AT TIME ZONE $3)
          GROUP BY 1 ORDER BY 1`,
        [previousMonday, nextMonday, timeZone, auth.userId],
      ),
      pool.query<{ day: string; completed: number; total: number }>(
        `SELECT date::text AS day, COUNT(*) FILTER (WHERE completed)::int AS completed, COUNT(*)::int AS total
           FROM tasks
          WHERE user_id = $1 AND date >= $2::date AND date <= $3::date
          GROUP BY date ORDER BY date`,
        [auth.userId, monday, sunday],
      ),
    ]);

    const focusByDay = new Map(focusResult.rows.map((row) => [row.day, { seconds: Number(row.seconds), sessions: row.sessions }]));
    const taskByDay = new Map(taskResult.rows.map((row) => [row.day, { completed: row.completed, total: row.total }]));
    const days = Array.from({ length: 7 }, (_, index) => {
      const date = addDays(monday, index);
      const focus = focusByDay.get(date) ?? { seconds: 0, sessions: 0 };
      const tasks = taskByDay.get(date) ?? { completed: 0, total: 0 };
      return { date, label: DAY_LABELS[index], focusSeconds: focus.seconds, focusMinutes: Math.floor(focus.seconds / 60), completedSessions: focus.sessions, completedTasks: tasks.completed, totalTasks: tasks.total };
    });
    const currentFocusSeconds = days.reduce((sum, day) => sum + day.focusSeconds, 0);
    const currentSessions = days.reduce((sum, day) => sum + day.completedSessions, 0);
    const previousFocusSeconds = focusResult.rows.reduce((sum, row) => row.day < monday ? sum + Number(row.seconds) : sum, 0);
    const taskTotal = days.reduce((sum, day) => sum + day.totalTasks, 0);
    const taskCompleted = days.reduce((sum, day) => sum + day.completedTasks, 0);
    const productive = days.filter((day) => day.focusSeconds > 0 || day.completedTasks > 0)
      .sort((a, b) => b.focusSeconds - a.focusSeconds || b.completedTasks - a.completedTasks)[0] ?? null;

    return NextResponse.json({
      weekStart: monday,
      weekEnd: sunday,
      timeZone,
      totalFocusSeconds: currentFocusSeconds,
      totalFocusMinutes: Math.floor(currentFocusSeconds / 60),
      completedSessions: currentSessions,
      previousWeekFocusMinutes: Math.floor(previousFocusSeconds / 60),
      focusChangeMinutes: Math.floor(currentFocusSeconds / 60) - Math.floor(previousFocusSeconds / 60),
      completedTasks: taskCompleted,
      totalTasks: taskTotal,
      checklistPercent: taskTotal ? Math.round(taskCompleted / taskTotal * 100) : 0,
      productiveDay: productive ? { date: productive.date, label: productive.label } : null,
      days,
    });
  } catch (error) { return handleApiError(error); }
}
