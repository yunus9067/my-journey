"use client";

import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { addTask, deleteTask, toggleTask } from "@/lib/journal-actions";
import type { ChecklistItem } from "@/lib/types";

export function DailyChecklist({ date, tasks }: { date: string; tasks: ChecklistItem[] }) {
  const [title, setTitle] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);
  const items = tasks.filter(task => task.date === date);
  const percent = items.length ? Math.round(items.filter(task => task.done).length / items.length * 100) : 0;
  function submit(event: FormEvent) {
    event.preventDefault();
    if (title.trim()) { addTask(date, title); setTitle(""); }
  }
  return (
    <section className="journey-section">
      <h3>Checklist Harian</h3>
      <div className="journey-progress"><div role="progressbar" aria-label="Progres checklist" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><i style={{ width: percent + "%" }} /></div><strong>{percent}%</strong></div>
      <div className="checklist-items">
        {!items.length && <p className="journey-muted">Belum ada tugas untuk tanggal ini.</p>}
        {items.map(task => <div className="checklist-row" key={task.id}>
          <label className={task.done ? "done" : ""}><input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} /><span>{task.title}</span></label>
          {deleting === task.id ? <button className="text-action" type="button" onClick={() => { deleteTask(task.id); setDeleting(null); }}>Ya, hapus</button>
            : <button className="row-action" type="button" aria-label={"Hapus tugas " + task.title} onClick={() => setDeleting(task.id)}><Trash2 size={14} /></button>}
        </div>)}
      </div>
      <form className="inline-add" onSubmit={submit}><Plus size={15} /><input aria-label="Tambah tugas" placeholder="Tambah tugas..." value={title} maxLength={100} onChange={event => setTitle(event.target.value)} /></form>
    </section>
  );
}
