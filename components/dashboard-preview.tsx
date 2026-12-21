"use client";

import { useLanguage } from "@/hooks/use-language";

import { Coffee, NotebookText, Pin, Sparkles, Star } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { daysLabel } from "@/lib/i18n";
import { StreakFlameMascot, useStreakMascotState } from "@/components/StreakFlameMascot";

const tasks = ["Review bab 3", "Latihan soal", "Rapikan catatan"] as const;

export function DashboardPreview() {
  const { t, lang } = useLanguage();
  const [checked, setChecked] = useState([true, false, false]);
  const [interacted, setInteracted] = useState(false);
  const progress = Math.round(checked.filter(Boolean).length / tasks.length * 100);
  const complete = progress === 100;
  const streak = complete ? 6 : 5;
  const mascotState = useStreakMascotState(streak);

  return (
    <section className="preview-frame" aria-label={t("Pratinjau Dashboard")}>
      <span className="preview-tape" aria-hidden="true" />
      <Link href="/dashboard" className="preview-float float-focus" aria-label={t("Buka Mode Fokus di Meja Belajar")}><Coffee size={15} aria-hidden="true" /> {t("Fokus")} 25:00</Link>
      <div className="preview-float float-mood" aria-hidden="true"><Star size={14} /> {t("Mood Fokus")}</div>
      <div className="preview-heading"><span className="preview-dot" /> {t("Pratinjau Dashboard")} <Sparkles size={18} aria-hidden="true" /></div>
      <div className="bento-grid">
        <article className="preview-card today-card">
          <div className="preview-card-heading"><h2>{t("Hari Ini")}</h2>{!interacted && <span className="preview-hint">{t("Coba klik!")}</span>}
            {complete && <Sparkles className="preview-complete" size={18} aria-label={t("Semua selesai")} />}</div>
          <div className="progress-row">
            <div className="progress-track" role="progressbar" aria-label={t("Progres kegiatan")} aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span>{progress}%</span>
          </div>
          <div className="task-list">
            {tasks.map((task, index) => (
              <label className="task" key={task}>
                <input type="checkbox" checked={checked[index]} onChange={() => { setInteracted(true); setChecked(old => old.map((value, i) => i === index ? !value : value)); }} />
                <span>{t(task)}</span>
              </label>
            ))}
          </div>
        </article>
        <article className="preview-card schedule-card">
          <h2>{t("Jadwal Belajar")}</h2>
          <div className="schedule-slot sage-slot"><small>09:00 - 11:00</small><strong>{t("Matematika")}</strong></div>
          <div className="schedule-slot peach-slot"><small>14:00 - 16:00</small><strong>{t("Fisika")}</strong></div>
        </article>
        <article className="preview-card note-card">
          <h2><NotebookText size={18} aria-hidden="true" /> {t("Catatan Cepat")}</h2>
          <div className="sticky-note"><Pin className="note-pin" size={17} aria-hidden="true" /><p>{t("Bawa buku latihan untuk besok!")}</p></div>
        </article>
        <article className="preview-card streak-card">
          <h2>{t("Streak")}</h2>
          <div className="streak-value"><StreakFlameMascot state={mascotState} size="lg" /><strong>{daysLabel(lang, streak)}</strong></div>
          <div className="streak-days" aria-label={t("{n} dari 7 hari aktif", { n: streak })}>
            {(["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"] as const).map((day, index) => (
              <span className={index < streak ? "streak-day active" : "streak-day"} key={day} aria-hidden="true">
                {index < streak ? <StreakFlameMascot size="sm" showEffects={false} /> : <i />}<small>{t(day)}</small>
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
