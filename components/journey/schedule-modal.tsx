"use client";

import { useState, type FormEvent } from "react";
import { DeskDialog } from "@/components/dashboard/desk-dialog";
import { deleteSchedule, newId, saveSchedule } from "@/lib/journal-actions";
import type { PastelColor, StudySchedule } from "@/lib/types";

export function ScheduleModal({ date, schedule, onClose }: { date: string; schedule?: StudySchedule; onClose: () => void }) {
  const [day, setDay] = useState(schedule?.date ?? date);
  const [title, setTitle] = useState(schedule?.title ?? "");
  const [start, setStart] = useState(schedule?.startTime ?? "09:00");
  const [end, setEnd] = useState(schedule?.endTime ?? "10:00");
  const [color, setColor] = useState<PastelColor>(schedule?.color ?? "sage");
  const [note, setNote] = useState(schedule?.note ?? "");
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim() || !day || !start || !end) { setError("Lengkapi judul, tanggal, dan jam terlebih dahulu."); return; }
    if (end <= start) { setError("Jam selesai perlu setelah jam mulai."); return; }
    saveSchedule({ id: schedule?.id ?? newId(), date: day, title: title.trim(), startTime: start, endTime: end, color, note: note.trim() });
    onClose();
  }
  return (
    <DeskDialog title={schedule ? "Edit jadwal" : "Tambah jadwal"} onClose={onClose}>
      <form className="quick-form" onSubmit={submit}>
        <label>Judul<input value={title} onChange={e => setTitle(e.target.value)} maxLength={100} placeholder="Nama sesi belajar" /></label>
        <label>Tanggal<input type="date" value={day} onChange={e => setDay(e.target.value)} /></label>
        <div className="time-fields">
          <label>Mulai<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
          <label>Selesai<input type="time" value={end} onChange={e => setEnd(e.target.value)} /></label>
        </div>
        <label>Catatan (opsional)<input value={note} onChange={e => setNote(e.target.value)} maxLength={160} /></label>
        <fieldset className="color-options"><legend>Warna</legend>
          {(["sage", "peach", "lavender", "yellow"] as const).map(value => <button type="button" key={value} aria-pressed={color === value}
            className={"color-choice color-" + value} onClick={() => setColor(value)}>{value}</button>)}
        </fieldset>
        {error && <p role="alert" className="field-error">{error}</p>}
        <div className="dialog-actions">
          {schedule && <button type="button" className="choice-button" onClick={() => {
            if (confirmDelete) { deleteSchedule(schedule.id); onClose(); } else setConfirmDelete(true);
          }}>{confirmDelete ? "Ya, hapus" : "Hapus"}</button>}
          <button type="submit" className="desk-primary">Simpan</button>
        </div>
      </form>
    </DeskDialog>
  );
}
