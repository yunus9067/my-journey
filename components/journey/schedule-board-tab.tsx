"use client";

import { useLanguage } from "@/hooks/use-language";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Pencil } from "lucide-react";
import { addDays, formatDate, parseLocalDate } from "@/lib/mock-data";
import type { DeskData } from "@/lib/types";
import { ScheduleModal } from "./schedule-modal";

function monday(date: string) { return addDays(date, -((parseLocalDate(date).getDay() + 6) % 7)); }

export function ScheduleBoardTab({ selected, today, data, onSelect }: {
  selected: string; today: string; data: DeskData; onSelect: (date: string) => void;
}) {
  const { t, lang } = useLanguage();
  const [start, setStart] = useState(() => monday(selected));
  const [editing, setEditing] = useState<{ date: string; id?: string } | null>(null);
  const schedule = editing?.id ? data.schedules.find(item => item.id === editing.id) : undefined;
  return (
    <section className="journey-board schedule-board">
      <div className="board-heading"><h2>{t("Jadwal Belajar")}</h2><div className="board-controls">
        <button className="journey-icon" type="button" aria-label={t("Minggu sebelumnya")} onClick={() => setStart(addDays(start, -7))}><ChevronLeft size={18} /></button>
        <button className="journey-pill" type="button" onClick={() => setStart(monday(today))}>{t("Minggu Ini")}</button>
        <button className="journey-icon" type="button" aria-label={t("Minggu berikutnya")} onClick={() => setStart(addDays(start, 7))}><ChevronRight size={18} /></button>
      </div></div>
      <p className="journey-muted">{formatDate(start, { day: "numeric", month: "short" }, lang)} – {formatDate(addDays(start, 6), { day: "numeric", month: "short", year: "numeric" }, lang)}</p>
      <div className="weekly-board">
        {Array.from({ length: 7 }, (_, i) => {
          const date = addDays(start, i);
          const items = data.schedules.filter(item => item.date === date).sort((a, b) => a.startTime.localeCompare(b.startTime));
          return <article className="week-column" key={date}>
            <button className="week-date" type="button" onClick={() => onSelect(date)}>{formatDate(date, { weekday: "short", day: "numeric" }, lang)}</button>
            {items.map(item => <div className={"week-schedule color-" + item.color} key={item.id}>
              <button className="week-schedule-open" type="button" onClick={() => onSelect(date)}>
                <small>{item.startTime} – {item.endTime}</small><strong>{item.title}</strong>
              </button>
              <button className="row-action" type="button" aria-label={t("Edit jadwal") + " " + item.title} onClick={() => setEditing({ date, id: item.id })}><Pencil size={14} /></button>
            </div>)}
            <button className="text-action" type="button" onClick={() => setEditing({ date })}>{t("+ Jadwal")}</button>
          </article>;
        })}
      </div>
      {editing && <ScheduleModal date={editing.date} schedule={schedule} onClose={() => setEditing(null)} />}
    </section>
  );
}
