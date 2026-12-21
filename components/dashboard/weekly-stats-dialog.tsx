"use client";

import { useState } from "react";
import { BarChart3, CalendarCheck2, Clock3, Sparkles } from "lucide-react";
import { DeskDialog } from "./desk-dialog";
import { useLanguage } from "@/hooks/use-language";
import { formatDate } from "@/lib/mock-data";
import type { TranslationKey } from "@/lib/i18n";

type WeeklyStats = {
  weekStart: string;
  weekEnd: string;
  totalFocusMinutes: number;
  completedSessions: number;
  previousWeekFocusMinutes: number;
  focusChangeMinutes: number;
  completedTasks: number;
  totalTasks: number;
  checklistPercent: number;
  productiveDay: { date: string; label: string } | null;
  days: Array<{ date: string; label: string; focusMinutes: number; completedTasks: number; totalTasks: number }>;
};

function focusLabel(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours && rest) return `${hours}j ${rest}m`;
  if (hours) return `${hours}j`;
  return `${rest}m`;
}

export function WeeklyStatsDialog() {
  const { t, lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<WeeklyStats | null>(null);
  const [error, setError] = useState(false);

  async function showStats() {
    setOpen(true); setLoading(true); setError(false); setStats(null);
    try {
      const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Jakarta";
      const response = await fetch(`/api/stats/weekly?timeZone=${encodeURIComponent(timeZone)}`, { cache: "no-store" });
      if (!response.ok) throw new Error("stats unavailable");
      setStats(await response.json() as WeeklyStats);
    } catch { setError(true); }
    finally { setLoading(false); }
  }

  const peakFocus = Math.max(0, ...(stats?.days.map((day) => day.focusMinutes) ?? []));
  const hasActivity = Boolean(stats && (stats.totalFocusMinutes > 0 || stats.totalTasks > 0));
  return <>
    <button type="button" className="weekly-stats-trigger" onClick={() => void showStats()}><BarChart3 size={15} />{t("Statistik")}</button>
    {open && <DeskDialog title={t("Statistik Belajar Mingguan")} onClose={() => setOpen(false)} className="weekly-stats-dialog">
      {loading && <p className="journey-muted">{t("Memuat statistik...")}</p>}
      {error && !loading && <p role="alert" className="journey-muted">{t("Statistik belum dapat dimuat. Coba lagi sebentar.")}</p>}
      {stats && !loading && <div className="weekly-stats-content">
        <p className="weekly-stats-range">{formatDate(stats.weekStart, { day: "numeric", month: "short" }, lang)} – {formatDate(stats.weekEnd, { day: "numeric", month: "short", year: "numeric" }, lang)}</p>
        <div className="weekly-stat-metrics">
          <article><span><Clock3 size={15} />{t("Total Fokus")}</span><strong>{focusLabel(stats.totalFocusMinutes)}</strong><small>{stats.completedSessions} {t("sesi selesai")}</small></article>
          <article><span><CalendarCheck2 size={15} />{t("Checklist Selesai")}</span><strong>{stats.checklistPercent}%</strong><small>{stats.completedTasks}/{stats.totalTasks} {t("tugas")}</small></article>
          <article><span><Sparkles size={15} />{t("Hari Terproduktif")}</span><strong>{stats.productiveDay ? formatDate(stats.productiveDay.date, { weekday: "long" }, lang) : "—"}</strong><small>{stats.productiveDay ? t("fokus dan checklist terbanyak") : t("Belum ada aktivitas")}</small></article>
        </div>
        {stats.focusChangeMinutes !== 0 && <p className="weekly-stats-compare">{stats.focusChangeMinutes > 0 ? "+" : "−"}{focusLabel(Math.abs(stats.focusChangeMinutes))} {t("fokus dibanding minggu lalu")}</p>}
        <div className="weekly-chart" role="img" aria-label={t("Grafik fokus dan checklist selama tujuh hari")}>
          <div className="weekly-chart-legend"><span><i className="focus-legend" />{t("Fokus")}</span><span><i className="tasks-legend" />{t("Checklist")}</span></div>
          <div className="weekly-chart-columns">{stats.days.map((day) => {
            const focusHeight = peakFocus ? Math.max(day.focusMinutes ? 7 : 3, day.focusMinutes / peakFocus * 100) : 3;
            const taskHeight = day.totalTasks ? Math.max(day.completedTasks ? 7 : 3, day.completedTasks / day.totalTasks * 100) : 3;
            return <div className="weekly-chart-day" key={day.date} aria-label={`${day.label}: ${day.focusMinutes} ${t("menit fokus")}, ${day.completedTasks}/${day.totalTasks} ${t("tugas")}`}>
              <div className="weekly-chart-bars"><i className="focus-bar" style={{ height: `${focusHeight}%` }} /><i className="tasks-bar" style={{ height: `${taskHeight}%` }} /></div>
              <small>{t(day.label as TranslationKey)}</small>
              <small className="weekly-chart-task-count">{day.completedTasks}/{day.totalTasks}</small>
            </div>;
          })}</div>
        </div>
        {!hasActivity && <p className="weekly-stats-empty">{t("Belum ada sesi fokus atau checklist minggu ini. Mulai satu sesi kecil di Mode Fokus, lalu statistikmu akan muncul di sini.")}</p>}
      </div>}
    </DeskDialog>}
  </>;
}
