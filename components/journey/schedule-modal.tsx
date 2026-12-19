"use client";

import { useLanguage } from "@/hooks/use-language";

import { useState, type FormEvent } from "react";
import { DeskDialog } from "@/components/dashboard/desk-dialog";
import { deleteSchedule, newId, saveSchedule } from "@/lib/journal-actions";
import type { PastelColor, StudySchedule } from "@/lib/types";
import type { TranslationKey } from "@/lib/i18n";

export function ScheduleModal({ date, schedule, onClose }: { date: string; schedule?: StudySchedule; onClose: () => void }) {
  const { t } = useLanguage();
  const [day, setDay] = useState(schedule?.date ?? date);
  const [title, setTitle] = useState(schedule?.title ?? "");
  const [start, setStart] = useState(schedule?.startTime ?? "09:00");
  const [end, setEnd] = useState(schedule?.endTime ?? "10:00");
  const [color, setColor] = useState<PastelColor>(schedule?.color ?? "sage");
  const [note, setNote] = useState(schedule?.note ?? "");
  const [error, setError] = useState<TranslationKey | "">("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim() || !day || !start || !end) { setError("Lengkapi judul, tanggal, dan jam terlebih dahulu."); return; }
    if (end <= start) { setError("Jam selesai perlu setelah jam mulai."); return; }
    saveSchedule({ id: schedule?.id ?? newId(), date: day, title: title.trim(), startTime: start, endTime: end, color, note: note.trim() });
    onClose();
  }
  return (
    <DeskDialog title={schedule ? t("Edit jadwal") : t("Tambah jadwal")} onClose={onClose}>
      <form className="quick-form" onSubmit={submit}>
        <label>{t("Judul")}<input value={title} onChange={e => setTitle(e.target.value)} maxLength={100} placeholder={t("Nama sesi belajar")} /></label>
        <label>{t("Tanggal")}<input type="date" value={day} onChange={e => setDay(e.target.value)} /></label>
        <div className="time-fields">
          <label>{t("Mulai")}<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
          <label>{t("Selesai")}<input type="time" value={end} onChange={e => setEnd(e.target.value)} /></label>
        </div>
        <label>{t("Catatan (opsional)")}<input value={note} onChange={e => setNote(e.target.value)} maxLength={160} /></label>
        <fieldset className="color-options"><legend>{t("Warna")}</legend>
          {(["sage", "peach", "lavender", "yellow"] as const).map(value => <button type="button" key={value} aria-pressed={color === value}
            className={"color-choice color-" + value} onClick={() => setColor(value)}>{t(({ sage: "Sage", peach: "Peach", lavender: "Lavender", yellow: "Kuning" } as const)[value])}</button>)}
        </fieldset>
        {error && <p role="alert" className="field-error">{t(error)}</p>}
        <div className="dialog-actions">
          {schedule && <button type="button" className="choice-button" onClick={() => {
            if (confirmDelete) { deleteSchedule(schedule.id); onClose(); } else setConfirmDelete(true);
          }}>{confirmDelete ? t("Ya, hapus") : t("Hapus")}</button>}
          <button type="submit" className="desk-primary">{t("Simpan")}</button>
        </div>
      </form>
    </DeskDialog>
  );
}
