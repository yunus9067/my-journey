import { useLanguage } from "@/hooks/use-language";
import { CalendarDays, Clock3 } from "lucide-react";
import { localDate } from "@/lib/mock-data";
import type { StudySchedule } from "@/lib/types";

export function NearestScheduleCard({ schedules, now, onAdd }: { schedules: StudySchedule[]; now: Date | null; onAdd: () => void }) {
  const { t } = useLanguage();
  const today = now ? localDate(now) : "";
  const time = now ? String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0") : "";
  const upcoming = now ? [...schedules]
    .filter(item => item.date > today || (item.date === today && item.startTime >= time))
    .sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime))[0] : undefined;
  const next = upcoming;

  return (
    <article className="desk-card nearest-card">
      <h2><Clock3 size={17} /> {t("Terdekat")}</h2>
      {next ? <>
        <strong className="schedule-time">{next.startTime}</strong>
        <p>{next.title}</p>
        <span className={"nearest-badge schedule-color-" + next.color}>{next.date === today ? t("Terdekat") : t("Berikutnya")}</span>
      </> : <div className="schedule-empty"><p className="card-muted"><CalendarDays size={15} aria-hidden="true" /> {t("Belum ada jadwal berikutnya.")}</p>
        <button type="button" className="text-action" onClick={onAdd}>{t("+ Tambah jadwal")}</button></div>}
    </article>
  );
}
