import { Flame } from "lucide-react";
import type { StreakStats } from "@/lib/types";

export function StreakCard({ streak, weekActiveDays }: { streak: number; weekActiveDays: StreakStats["weekActiveDays"] }) {
  return (
    <article className="desk-card desk-streak">
      <h2><span className="desk-flame"><Flame size={18} fill="currentColor" /></span><span className="streak-heading"><span>Streak</span><strong>{streak} Hari</strong></span></h2>
      <div className="streak-days" aria-label={weekActiveDays.filter(Boolean).length + " dari 7 hari aktif"}>
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((day, index) => (
          <span key={day} className={"streak-day" + (weekActiveDays[index] ? " active" : "")} aria-hidden="true"><i /><small>{day}</small></span>
        ))}
      </div>
    </article>
  );
}
