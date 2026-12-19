"use client";

import { useState } from "react";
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

function greeting(hour: number) {
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}

export function LearningDesk() {
  const { data, now, updateData, streakStats } = useDesk();
  const [adding, setAdding] = useState(false);
  const theme = data?.theme ?? "light";
  const today = now ? localDate(now) : "";
  const remaining = data?.tasks.filter(task => task.date === today && !task.done).length ?? 0;
  const dateLabel = now ? new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "short", year: "numeric" }).format(now) : "";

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
    setAdding(false);
  }

  return (
    <div className="desk-root" data-theme={theme}>
      <DeskHeader nickname={data?.nickname || "Teman"} theme={theme} onToggleTheme={toggleTheme} />
      <main className="desk-main">
        <section className="desk-welcome">
          <h1>{now ? greeting(now.getHours()) : "Meja Belajar"} <Sparkles size={25} aria-hidden="true" /></h1>
          <p>{dateLabel || "Memuat tanggal..."} {now && <> · {remaining} kegiatan tersisa hari ini</>}</p>
        </section>
        <section className="desk-surface" aria-label="Meja Belajar">
          <h2 className="desk-surface-title">Meja Belajar</h2>
          <div className="desk-grid">
            <DeskLampToggle theme={theme} onToggle={toggleTheme} />
            <FocusCoffeeTimer />
            <JourneyBookCover year={now?.getFullYear() ?? null} />
            <NearestScheduleCard schedules={data?.schedules ?? []} now={now} />
            <QuickStickyNote note={data?.notes.find(note => note.pinnedToDesk)?.content ?? ""} onChange={updateDeskNote} />
            <StreakCard streak={streakStats.currentStreak} weekActiveDays={streakStats.weekActiveDays} />
          </div>
        </section>
        <div className="desk-add-wrap">
          <button className="desk-add-button" type="button" onClick={() => setAdding(true)} disabled={!data}><Plus size={18} /> Tambah</button>
        </div>
      </main>
      {adding && <QuickAddModal onClose={() => setAdding(false)} onAdd={addItem} />}
    </div>
  );
}
