import { Clock3 } from "lucide-react";
import { localDate } from "@/lib/mock-data";
import type { StudySchedule } from "@/lib/types";

export function NearestScheduleCard({ schedules, now }: { schedules: StudySchedule[]; now: Date | null }) {
  const today = now ? localDate(now) : "";
  const time = now ? String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0") : "";
  const upcoming = now ? [...schedules]
    .filter(item => item.date > today || (item.date === today && item.startTime >= time))
    .sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime))[0] : undefined;
  const previous = now && !upcoming ? [...schedules].filter(item => item.date === today)
    .sort((a, b) => b.startTime.localeCompare(a.startTime))[0] : undefined;
  const next = upcoming ?? previous;

  return (
    <article className="desk-card nearest-card">
      <h2><Clock3 size={17} /> Terdekat</h2>
      {next ? <>
        <strong className="schedule-time">{next.startTime}</strong>
        <p>{next.title}</p>
        <span className={"nearest-badge schedule-color-" + next.color}>{previous ? "Terakhir hari ini" : next.date === today ? "Terdekat" : "Berikutnya"}</span>
      </> : <p className="card-muted">Belum ada jadwal berikutnya.</p>}
    </article>
  );
}
