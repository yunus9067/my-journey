"use client";

import { useState, type FormEvent } from "react";
import type { PastelColor, QuickItem } from "@/lib/types";
import { DeskDialog } from "./desk-dialog";

export function QuickAddModal({ onClose, onAdd }: { onClose: () => void; onAdd: (item: QuickItem) => void }) {
  const [kind, setKind] = useState<QuickItem["kind"]>("task");
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("09:00");
  const [color, setColor] = useState<PastelColor>("sage");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) { setError("Isi judulnya dulu, ya."); return; }
    if (kind === "schedule" && !time) { setError("Pilih jam belajar dulu, ya."); return; }
    onAdd({ kind, title: title.trim(), time, color });
  }

  return (
    <DeskDialog title="Tambah kegiatan" onClose={onClose}>
      <form className="quick-form" onSubmit={submit}>
        <div className="duration-options" aria-label="Jenis kegiatan">
          <button type="button" className="choice-button" aria-pressed={kind === "task"} onClick={() => setKind("task")}>Tugas / Checklist</button>
          <button type="button" className="choice-button" aria-pressed={kind === "schedule"} onClick={() => setKind("schedule")}>Jadwal Belajar</button>
        </div>
        <label>Judul<input value={title} onChange={event => { setTitle(event.target.value); setError(""); }} maxLength={80} placeholder="Contoh: Review bab 4" /></label>
        {kind === "schedule" && <label>Jam<input type="time" value={time} onChange={event => setTime(event.target.value)} /></label>}
        <fieldset className="color-options">
          <legend>Warna</legend>
          {([["sage", "Sage"], ["peach", "Peach"], ["lavender", "Lavender"]] as const).map(([value, label]) => (
            <button type="button" key={value} className={"color-choice color-" + value} aria-pressed={color === value} onClick={() => setColor(value)}>{label}</button>
          ))}
        </fieldset>
        {error && <p className="field-error" role="alert">{error}</p>}
        <button className="desk-primary" type="submit">Simpan</button>
      </form>
    </DeskDialog>
  );
}
