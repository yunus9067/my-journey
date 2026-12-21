"use client";

import { useLanguage } from "@/hooks/use-language";

import { QuickStickyNote } from "@/components/dashboard/quick-sticky-note";
import { updateDeskNote } from "@/lib/journal-actions";
import { emptyMarker, formatDate } from "@/lib/mock-data";
import type { DeskData } from "@/lib/types";
import { DayMarkerBar } from "./day-marker-bar";
import { dayComplete, HolidayVisibilityToggle } from "./journey-calendar";
import { getHolidaysForDate, holidayCategoryLabels } from "@/lib/holidays";
import { useHolidayPreferences } from "./holiday-preferences";
import { CalendarDays } from "lucide-react";
import { DailyChecklist } from "./daily-checklist";
import { ScheduleList } from "./schedule-list";
import { daysLabel } from "@/lib/i18n";
import { StreakFlameMascot, useStreakMascotState } from "@/components/StreakFlameMascot";

export function DayDetailPanel({ date, data, streak }: { date: string; data: DeskData; streak: number }) {
  const { t, lang } = useLanguage();
  const mascotState = useStreakMascotState(streak);
  const marker = data.markers[date] ?? emptyMarker;
  const { showCommemorations } = useHolidayPreferences();
  const holidays = getHolidaysForDate(date).filter(item => showCommemorations || item.category !== "peringatan");
  return (
    <div className="day-detail">
      <div className="detail-heading">
        <h2>{formatDate(date, { weekday: "long", day: "numeric", month: "short" }, lang)}</h2>
        <span className="journey-streak-badge"><StreakFlameMascot state={streak === 0 ? "decrease" : mascotState} size="sm" showEffects={false} /> {t("Streak")} {daysLabel(lang, streak)}</span>
      </div>
      {holidays.length > 0 && <div className="holiday-info" aria-label={t("Hari besar tanggal ini")}>
        <CalendarDays size={16} aria-hidden="true" />
        <div>{holidays.map(item => <p key={item.category + item.name}>
          <strong>{item.name}</strong> <span>· {t(holidayCategoryLabels[item.category])}</span>
        </p>)}</div>
      </div>}
      <HolidayVisibilityToggle className="detail-holiday-toggle" />
      <DayMarkerBar date={date} marker={marker} complete={dayComplete(data, date)} />
      <DailyChecklist key={date} date={date} tasks={data.tasks} />
      <ScheduleList key={"schedule-" + date} date={date} schedules={data.schedules} />
      <QuickStickyNote note={data.notes.find(note => note.pinnedToDesk)?.content ?? ""} onChange={updateDeskNote} />
    </div>
  );
}
