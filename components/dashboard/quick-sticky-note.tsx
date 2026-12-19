"use client";

import { useLanguage } from "@/hooks/use-language";

import { useState } from "react";
import { NotebookText, Pin } from "lucide-react";

export function QuickStickyNote({ note, onChange }: { note: string; onChange: (note: string) => void }) {
  const { t } = useLanguage();
  const [editing, setEditing] = useState(false);
  return (
    <article className="desk-note">
      <Pin className="desk-note-pin" size={19} aria-hidden="true" />
      <h2><NotebookText size={16} /> {t("Catatan Cepat")}</h2>
      {editing
        ? <textarea autoFocus aria-label={t("Edit catatan cepat")} value={note} maxLength={3000} onChange={event => onChange(event.target.value)} onBlur={() => setEditing(false)} />
        : <button type="button" className="note-edit-button" onClick={() => setEditing(true)} aria-label={t("Edit catatan cepat")}>{note || t("Klik untuk menulis catatan...")}</button>}
    </article>
  );
}
