import { useLanguage } from "@/hooks/use-language";
import { BookOpen, CheckCircle2, Highlighter, Smile } from "lucide-react";
import { formatDate, monthStart } from "@/lib/mock-data";
import type { DeskData, Mood } from "@/lib/types";
import type { TranslationKey } from "@/lib/i18n";

export function ArchiveSummaryTab({ data, onMonth }: { data: DeskData; onMonth: (date: string) => void }) {
  const { t, lang } = useLanguage();
  const dates = [...data.tasks.map(item => item.date), ...data.schedules.map(item => item.date),
    ...data.notes.flatMap(item => item.date ? [item.date] : []), ...Object.keys(data.markers)];
  const months = [...new Set(dates.map(monthStart))].sort().reverse();
  const moods: { value: Mood; label: TranslationKey }[] = [
    { value: "happy", label: "Senang" }, { value: "focused", label: "Fokus" },
    { value: "calm", label: "Tenang" }, { value: "tired", label: "Lelah" },
  ];
  const totalMood = Object.values(data.markers).filter(marker => marker.mood !== "none").length;
  const stats: { title: TranslationKey; value: number; icon: typeof BookOpen }[] = [
    { title: "Tugas selesai", value: data.tasks.filter(item => item.done).length, icon: CheckCircle2 },
    { title: "Sesi belajar", value: data.schedules.length, icon: BookOpen },
    { title: "Hari ditandai", value: Object.values(data.markers).filter(item => item.highlighter !== "none").length, icon: Highlighter },
  ];
  return (
    <section className="journey-board">
      <h2>{t("Arsip Journey")}</h2>
      <div className="archive-stats">{stats.map(({ title, value, icon: Icon }) => <article key={title}><Icon size={20} /><strong>{value}</strong><span>{t(title)}</span></article>)}</div>
      <div className="archive-panels">
        <section className="archive-panel">
          <h3 className="archive-heading"><Smile size={17} /> {t("Rekap Mood")}</h3>
          <div className="mood-summary">{moods.map(({ value, label }) => {
            const count = Object.values(data.markers).filter(item => item.mood === value).length;
            const percent = totalMood ? Math.round(count / totalMood * 100) : 0;
            return <div key={value}><span>{t(label)}</span><i><b className={value} style={{ width: percent + "%" }} /></i><small>{percent}%</small></div>;
          })}</div>
        </section>
        <section className="archive-panel">
          <h3 className="archive-heading">{t("Per Bulan")}</h3>
          <div className="archive-months">{months.map(month => <button type="button" className="journey-pill" key={month} onClick={() => onMonth(month)}>
            {formatDate(month, { month: "long", year: "numeric" }, lang)}</button>)}</div>
          {!months.length && <p className="journey-muted">{t("Arsip akan terisi saat kamu mulai menulis journey.")}</p>}
        </section>
      </div>
    </section>
  );
}
