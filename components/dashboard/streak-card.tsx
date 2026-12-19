import { useLanguage } from "@/hooks/use-language";
import { Flame } from "lucide-react";
import type { StreakStats } from "@/lib/types";
import { daysLabel } from "@/lib/i18n";

export function StreakCard({ streak, weekActiveDays }: { streak: number; weekActiveDays: StreakStats["weekActiveDays"] }) {
  const { t, lang } = useLanguage();
  return (
    <article className="desk-card desk-streak">
      <h2><span className={"desk-flame" + (streak > 0 ? " flame-active" : "")}><Flame size={18} fill="currentColor" /></span><span className="streak-heading"><span>{t("Streak")}</span><strong>{daysLabel(lang, streak)}</strong></span></h2>
      <div className="streak-days" aria-label={t("{n} dari 7 hari aktif", { n: weekActiveDays.filter(Boolean).length })}>
        {(["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"] as const).map((day, index) => (
          <span key={day} className={"streak-day" + (weekActiveDays[index] ? " active" : "")} aria-hidden="true"><i /><small>{t(day)}</small></span>
        ))}
      </div>
    </article>
  );
}
