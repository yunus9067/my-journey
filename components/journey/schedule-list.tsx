"use client";

import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import type { StudySchedule } from "@/lib/types";
import { ScheduleModal } from "./schedule-modal";

export function ScheduleList({ date, schedules }: { date: string; schedules: StudySchedule[] }) {
  const [editing, setEditing] = useState<StudySchedule | "new" | null>(null);
  const items = schedules.filter(item => item.date === date).sort((a, b) => a.startTime.localeCompare(b.startTime));
  return (
    <section className="journey-section">
      <h3>Jadwal Belajar</h3>
      <div className="journey-schedule-list">
        {items.map(item => <button key={item.id} type="button" className={"journey-schedule color-" + item.color}
          onClick={() => setEditing(item)} aria-label={"Edit jadwal " + item.title}>
          <span><small>{item.startTime} – {item.endTime}</small><strong>{item.title}</strong>{item.note && <small>{item.note}</small>}</span><Pencil size={14} />
        </button>)}
        {!items.length && <p className="journey-muted">Belum ada jadwal belajar.</p>}
      </div>
      <button type="button" className="text-action" onClick={() => setEditing("new")}><Plus size={15} /> Tambah jadwal</button>
      {editing && <ScheduleModal date={date} schedule={editing === "new" ? undefined : editing} onClose={() => setEditing(null)} />}
    </section>
  );
}
