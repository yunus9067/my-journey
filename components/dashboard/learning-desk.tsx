"use client";

import { useLanguage } from "@/hooks/use-language";

import { useEffect, useState } from "react";
import { refreshDailyPush } from "@/lib/push-client";
import { Plus, Sparkles } from "lucide-react";
import { useDesk } from "@/lib/use-desk";
import { localDate } from "@/lib/mock-data";
import type { QuickItem } from "@/lib/types";
import { addTask, newId, saveSchedule, updateDeskNote } from "@/lib/journal-actions";
import { DeskHeader } from "./desk-header";
import { DeskLampToggle } from "./desk-lamp-toggle";
import { FocusCoffeeTimer } from "./focus-coffee-timer";
import { JourneyBookCover } from "./journey-book-cover";
import { NearestScheduleCard } from "./nearest-schedule-card";
import { QuickStickyNote } from "./quick-sticky-note";
import { StreakCard } from "./streak-card";
import { QuickAddModal } from "./quick-add-modal";
import { useSeason } from "@/hooks/use-season";
import { SeasonalDecor } from "@/components/SeasonalDecor";
import { SeasonPicker } from "@/components/season-picker";
import { WeeklyStatsDialog } from "./weekly-stats-dialog";
import { DeskCustomizationButton } from "@/components/desk-customization-dialog";
import { localeForLanguage, remainingLabel, type TranslationKey } from "@/lib/i18n";

function greeting(hour: number): TranslationKey {
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}

export function LearningDesk() {
  const { t, lang } = useLanguage();
  useEffect(() => { void refreshDailyPush(lang).catch(() => {}); }, [lang]);
  const { season } = useSeason();
  const { data, now, updateData, streakStats } = useDesk();
  const [adding, setAdding] = useState<QuickItem["kind"] | null>(null);
  const theme = data?.theme ?? "light";
  const today = now ? localDate(now) : "";
  const remaining = data?.tasks.filter(task => task.date === today && !task.done).length ?? 0;
  const dateLabel = now ? new Intl.DateTimeFormat(localeForLanguage(lang), { weekday: "long", day: "numeric", month: "short", year: "numeric" }).format(now) : "";

  function toggleTheme() {
    updateData({ theme: theme === "light" ? "dark" : "light" });
  }

  function addItem(item: QuickItem) {
    if (!data || !now) return;
    const id = newId();
    const date = localDate(now);
    if (item.kind === "task") {
      addTask(date, item.title);
    } else {
      const [hour, minute] = item.time.split(":").map(Number);
      const endTime = String(Math.min(23, hour + 1)).padStart(2, "0") + ":" + String(hour >= 23 ? 59 : minute).padStart(2, "0");
      saveSchedule({ id, title: item.title, date, startTime: item.time, endTime, color: item.color });
    }
    setAdding(null);
  }

  return (
    <div className="desk-root learning-desk" data-theme={theme}>
      <div className="desk-atmosphere" aria-hidden="true"><span /><span /></div>
      <DeskHeader nickname={data?.nickname || "Teman"} nicknameIsDefault={data?.nicknameIsDefault} theme={theme} onToggleTheme={toggleTheme} />
      <main className="desk-main">
        <section className="desk-welcome">
          <h1><span className="season-greeting">{now ? t(greeting(now.getHours())) : t("Meja Belajar")}</span> <Sparkles size={25} aria-hidden="true" /></h1>
          <p>{dateLabel || t("Memuat tanggal...")} {now && <> · {remainingLabel(lang, remaining)}</>}</p>
        </section>
        <div className="desk-frame">
        <SeasonalDecor season={season} variant="desk" />
        <section className="desk-surface" aria-label={t("Meja Belajar")}>
          <div className="desk-title-row"><h2 className="desk-surface-title">{t("Meja Belajar")}</h2><SeasonPicker /><DeskCustomizationButton /></div>
          <div className="desk-grid">
            <DeskLampToggle theme={theme} onToggle={toggleTheme} />
            <FocusCoffeeTimer />
            <JourneyBookCover year={now?.getFullYear() ?? null} />
            <NearestScheduleCard schedules={data?.schedules ?? []} now={now} onAdd={() => setAdding("schedule")} />
            <QuickStickyNote note={data?.notes.find(note => note.pinnedToDesk)?.content ?? ""} onChange={updateDeskNote} />
            <StreakCard streak={streakStats.currentStreak} weekActiveDays={streakStats.weekActiveDays} />
          </div>
        </section>
        </div>
        <div className="desk-add-wrap">
          <WeeklyStatsDialog />
          <button className="desk-add-button" type="button" onClick={() => setAdding("task")} disabled={!data}><Plus size={18} /> {t("Tambah")}</button>
        </div>
      </main>
      {adding && <QuickAddModal initialKind={adding} onClose={() => setAdding(null)} onAdd={addItem} />}
    </div>
  );
}
