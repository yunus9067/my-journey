import { Flame } from "lucide-react";

export function StreakCard({ streak }: { streak: number }) {
  return (
    <article className="desk-card desk-streak">
      <h2><span className="desk-flame"><Flame size={18} fill="currentColor" /></span><span className="streak-heading"><span>Streak</span><strong>{streak} Hari</strong></span></h2>
      <div className="streak-days" aria-label={Math.min(streak, 7) + " dari 7 hari aktif"}>
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((day, index) => (
          <span key={day} className={"streak-day" + (index < streak ? " active" : "")} aria-hidden="true"><i /><small>{day}</small></span>
        ))}
      </div>
    </article>
  );
}
