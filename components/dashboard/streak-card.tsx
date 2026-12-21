import { useLanguage } from "@/hooks/use-language";
import type { StreakStats } from "@/lib/types";
import { daysLabel } from "@/lib/i18n";
import { StreakFlameMascot, useStreakMascotState } from "@/components/StreakFlameMascot";

export function StreakCard({ streak, weekActiveDays }: { streak: number; weekActiveDays: StreakStats["weekActiveDays"] }) {
  const { t, lang } = useLanguage();
  const mascotState = useStreakMascotState(streak);
  return (
    <article className="desk-card desk-streak">
      <div className="streak-card-top">
        <div className="streak-heading"><span>{t("Streak")}</span><strong>{daysLabel(lang, streak)}{mascotState === "increase" && <small className="streak-increase">+1 Streak!</small>}</strong></div>
        <StreakFlameMascot state={streak === 0 ? "decrease" : mascotState} size="lg" showEffects interactive streak={streak} />
      </div>
      <div className="streak-days" aria-label={t("{n} dari 7 hari aktif", { n: weekActiveDays.filter(Boolean).length })}>
        {(["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"] as const).map((day, index) => (
          <span key={day} className={"streak-day" + (weekActiveDays[index] ? " active" : "")} aria-hidden="true">{weekActiveDays[index] ? <StreakFlameMascot state={mascotState} size="sm" showEffects={false} /> : <i />}<small>{t(day)}</small></span>
        ))}
      </div>
    </article>
  );
}
