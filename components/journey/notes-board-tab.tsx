"use client";

import { useLanguage } from "@/hooks/use-language";

import { useState } from "react";
import { Pin, Plus, Search } from "lucide-react";
import type { JournalNote, NoteCategory } from "@/lib/types";
import { NoteEditorModal } from "./note-editor-modal";

export function NotesBoardTab({ notes, date }: { notes: JournalNote[]; date: string }) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<NoteCategory | "Semua">("Semua");
  const [editing, setEditing] = useState<JournalNote | "new" | null>(null);
  const [saved, setSaved] = useState(false);
  const filtered = notes.filter(note => (category === "Semua" || note.category === category) &&
    (note.title + " " + note.content).toLocaleLowerCase("id").includes(query.toLocaleLowerCase("id")));
  return (
    <section className="journey-board">
      <div className="board-heading"><h2>{t("Catatan")}</h2><button className="desk-primary" type="button" onClick={() => { setSaved(false); setEditing("new"); }}><Plus size={16} /> {t("Catatan Baru")}</button></div>
      <label className="note-search"><Search size={17} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder={t("Cari catatan...")} aria-label={t("Cari catatan")} /></label>
      <div className="filter-chips">
        {(["Semua", "Belajar", "Pribadi", "Ide", "Penting"] as const).map(value => <button key={value} type="button" className="journey-pill"
          aria-pressed={category === value} onClick={() => setCategory(value)}>{t(value)}</button>)}
      </div>
      {saved && <p role="status" className="save-feedback">{t("Tersimpan")}</p>}
      <div className="notes-board">
        {filtered.map(note => <button type="button" className={"journal-note color-" + note.color} key={note.id} onClick={() => { setSaved(false); setEditing(note); }}>
          <span className="note-card-heading"><span className="note-category">{t(note.category)}</span>{note.pinnedToDesk && <Pin size={14} aria-label={t("Disematkan")} />}</span>
          <strong>{note.title}</strong><span className="note-excerpt">{note.content}</span>
        </button>)}
        {filtered.length < 3 && category === "Semua" && !query.trim() &&
          <button type="button" className="journal-note note-placeholder" onClick={() => { setSaved(false); setEditing("new"); }}>
            <Plus size={18} /> {t("Tambah catatan baru")}
          </button>}
      </div>
      {!filtered.length && <p className="journey-muted">{t("Belum ada catatan yang cocok.")}</p>}
      {editing && <NoteEditorModal date={date} note={editing === "new" ? undefined : editing} onClose={() => setEditing(null)}
        onSaved={() => { setEditing(null); setSaved(true); }} />}
    </section>
  );
}
