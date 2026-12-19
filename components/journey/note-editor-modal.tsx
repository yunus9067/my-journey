"use client";

import { useState, type FormEvent } from "react";
import { DeskDialog } from "@/components/dashboard/desk-dialog";
import { deleteNote, newId, saveNote } from "@/lib/journal-actions";
import type { JournalNote, NoteCategory, PastelColor } from "@/lib/types";

const noteColors: { value: PastelColor; label: string }[] = [
  { value: "yellow", label: "Kuning" }, { value: "sage", label: "Sage" },
  { value: "peach", label: "Peach" }, { value: "lavender", label: "Lavender" },
];

export function NoteEditorModal({ note, date, onClose, onSaved }: {
  note?: JournalNote; date: string; onClose: () => void; onSaved: () => void;
}) {
  const [title, setTitle] = useState(note?.title ?? "");
  const [content, setContent] = useState(note?.content ?? "");
  const [color, setColor] = useState<PastelColor>(note?.color ?? "yellow");
  const [category, setCategory] = useState<NoteCategory>(note?.category ?? "Belajar");
  const [pinned, setPinned] = useState(note?.pinnedToDesk ?? false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim()) { setError("Judul catatan perlu diisi."); return; }
    saveNote({ id: note?.id ?? newId(), title: title.trim(), content: content.trim(), color, category,
      pinnedToDesk: pinned, updatedAt: new Date().toISOString(), date: note?.date ?? date });
    onSaved();
  }
  return (
    <DeskDialog title={note ? "Edit catatan" : "Catatan baru"} onClose={onClose}>
      <form className="quick-form note-editor-form" onSubmit={submit}>
        <label>Judul<input value={title} onChange={e => setTitle(e.target.value)} maxLength={80} /></label>
        <label>Isi<textarea value={content} onChange={e => setContent(e.target.value)} maxLength={3000} rows={4} /></label>
        <label>Kategori<select value={category} onChange={e => setCategory(e.target.value as NoteCategory)}>
          {(["Belajar", "Pribadi", "Ide", "Penting"] as const).map(value => <option key={value}>{value}</option>)}
        </select></label>
        <fieldset className="color-options"><legend>Warna</legend>
          {noteColors.map(({ value, label }) => <button type="button" key={value} aria-pressed={color === value}
            className={"color-choice color-" + value} onClick={() => setColor(value)}>
            <span className={"color-swatch color-" + value} aria-hidden="true" />{label}
          </button>)}
        </fieldset>
        <label className="pin-checkbox"><input type="checkbox" checked={pinned} onChange={e => setPinned(e.target.checked)} /><span>Sematkan ke Meja Belajar</span></label>
        {error && <p role="alert" className="field-error">{error}</p>}
        <div className="dialog-actions">
          {note && <button className="choice-button delete-note" type="button" onClick={() => {
            if (confirmDelete) { deleteNote(note.id); onSaved(); } else setConfirmDelete(true);
          }}>{confirmDelete ? "Ya, hapus" : "Hapus"}</button>}
          <button className="choice-button" type="button" onClick={onClose}>Batal</button>
          <button className="desk-primary" type="submit">Simpan</button>
        </div>
      </form>
    </DeskDialog>
  );
}
