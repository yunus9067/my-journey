"use client";

import { QuickStickyNote } from "@/components/dashboard/quick-sticky-note";
import { updateDeskNote } from "@/lib/journal-actions";
import { emptyMarker, formatDate } from "@/lib/mock-data";
import type { DeskData } from "@/lib/types";
import { DayMarkerBar } from "./day-marker-bar";
import { dayComplete } from "./journey-calendar";
import { DailyChecklist } from "./daily-checklist";
import { ScheduleList } from "./schedule-list";

export function DayDetailPanel({ date, data, streak }: { date: string; data: DeskData; streak: number }) {
  const marker = data.markers[date] ?? emptyMarker;
  return (
    <div className="day-detail">
      <div className="detail-heading">
        <h2>{formatDate(date, { weekday: "long", day: "numeric", month: "short" })}</h2>
        <span className="journey-streak-badge">🔥 Streak {streak} Hari</span>
      </div>
      <DayMarkerBar date={date} marker={marker} complete={dayComplete(data, date)} />
      <DailyChecklist key={date} date={date} tasks={data.tasks} />
      <ScheduleList key={"schedule-" + date} date={date} schedules={data.schedules} />
      <QuickStickyNote note={data.notes.find(note => note.pinnedToDesk)?.content ?? ""} onChange={updateDeskNote} />
    </div>
  );
}
