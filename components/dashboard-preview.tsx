"use client";

import { Flame, NotebookText, Pin, Sparkles } from "lucide-react";
import { useState } from "react";

const tasks = ["Review bab 3", "Latihan soal", "Rapikan catatan"];

export function DashboardPreview() {
  const [checked, setChecked] = useState([true, false, false]);
  const progress = Math.round(checked.filter(Boolean).length / tasks.length * 100);

  return (
    <section className="preview-frame" aria-label="Pratinjau Dashboard">
      <div className="preview-heading"><span className="preview-dot" /> Pratinjau Dashboard <Sparkles size={18} aria-hidden="true" /></div>
      <div className="bento-grid">
        <article className="preview-card today-card">
          <h2>Hari Ini</h2>
          <div className="progress-row">
            <div className="progress-track" role="progressbar" aria-label="Progres kegiatan" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span>{progress}%</span>
          </div>
          <div className="task-list">
            {tasks.map((task, index) => (
              <label className="task" key={task}>
                <input type="checkbox" checked={checked[index]} onChange={() => setChecked(old => old.map((value, i) => i === index ? !value : value))} />
                <span>{task}</span>
              </label>
            ))}
          </div>
        </article>
        <article className="preview-card schedule-card">
          <h2>Jadwal Belajar</h2>
          <div className="schedule-slot sage-slot"><small>09:00 - 11:00</small><strong>Matematika</strong></div>
          <div className="schedule-slot peach-slot"><small>14:00 - 16:00</small><strong>Fisika</strong></div>
        </article>
        <article className="preview-card note-card">
          <h2><NotebookText size={18} aria-hidden="true" /> Catatan Cepat</h2>
          <div className="sticky-note"><Pin className="note-pin" size={17} aria-hidden="true" /><p>Bawa buku latihan untuk besok!</p></div>
        </article>
        <article className="preview-card streak-card">
          <h2>Streak</h2>
          <div className="streak-value"><span className="flame-icon"><Flame size={32} fill="currentColor" aria-hidden="true" /></span><strong>5 Hari</strong></div>
          <div className="streak-days" aria-label="5 dari 7 hari aktif">
            {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((day, index) => (
              <span className={index < 5 ? "streak-day active" : "streak-day"} key={day} aria-hidden="true">
                <i /><small>{day}</small>
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
