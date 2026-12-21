"use client";

import { useLanguage } from "@/hooks/use-language";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, BookOpen, NotebookPen, Archive, Moon, Sun } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useDesk } from "@/lib/use-desk";
import { formatDate, localDate, monthStart, shiftMonth } from "@/lib/mock-data";
import type { JourneyTab } from "@/lib/types";
import { JourneyCalendar } from "./journey-calendar";
import { DayDetailPanel } from "./day-detail-panel";
import { ScheduleBoardTab } from "./schedule-board-tab";
import { NotesBoardTab } from "./notes-board-tab";
import { ArchiveSummaryTab } from "./archive-summary-tab";
import { JourneyPageTurn, type PageTurn } from "./journey-page-turn";
import { MobilePocketCalendar, MobileDayView } from "./mobile-pocket-page";
import { HolidayPreferencesProvider } from "./holiday-preferences";
import { SeasonPicker } from "@/components/season-picker";
import { SeasonalDecor } from "@/components/SeasonalDecor";
import { useSeason } from "@/hooks/use-season";
import { LanguageToggle } from "@/components/language-toggle";
import { displayNickname } from "@/lib/i18n";
import { authClient } from "@/lib/auth-client";
import { UserAvatar } from "@/components/user-avatar";
import { DeskCustomizationButton } from "@/components/desk-customization-dialog";

const tabs = [
  { id: "hari-ini", label: "Hari Ini", icon: CalendarDays },
  { id: "jadwal", label: "Jadwal", icon: BookOpen },
  { id: "catatan", label: "Catatan", icon: NotebookPen },
  { id: "arsip", label: "Arsip", icon: Archive },
] as const;

function readTab(): JourneyTab {
  const value = new URLSearchParams(window.location.search).get("tab");
  return tabs.find(tab => tab.id === value)?.id ?? "hari-ini";
}

export function JourneyShell() {
  const { t, lang } = useLanguage();
  const { data: authSession } = authClient.useSession();
  const { season } = useSeason();
  const { data, now, updateData, streakStats } = useDesk();
  const nickname = displayNickname(lang, authSession?.user.name || data?.nickname, data?.nicknameIsDefault);
  const [tab, setTab] = useState<JourneyTab>("hari-ini");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [month, setMonth] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<"date" | "today">("today");
  const [turn, setTurn] = useState<PageTurn | null>(null);
  const turnRef = useRef<PageTurn | null>(null);
  const turnTimer = useRef<number | null>(null);
  const turnId = useRef(0);
  const commitDate = useCallback((date: string) => {
    setSelectedDate(date);
    setMonth(monthStart(date));
  }, []);
  const finishTurn = useCallback((id?: number) => {
    const pending = turnRef.current;
    if (!pending || (id !== undefined && pending.id !== id)) return;
    if (turnTimer.current !== null) window.clearTimeout(turnTimer.current);
    turnTimer.current = null;
    turnRef.current = null;
    commitDate(pending.toDate);
    setTurn(null);
  }, [commitDate]);
  useEffect(() => {
    const sync = () => { finishTurn(); setTab(readTab()); };
    sync();
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      if (turnTimer.current !== null) window.clearTimeout(turnTimer.current);
      turnRef.current = null;
    };
  }, [finishTurn]);

  function changeTab(next: JourneyTab) {
    finishTurn();
    setTab(next);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", next);
    window.history.pushState(null, "", url);
  }
  const today = now ? localDate(now) : "";
  const selected = selectedDate ?? today;
  const activeMonth = month ?? (selected ? monthStart(selected) : "");
  function selectDate(date: string) {
    finishTurn();
    commitDate(date);
  }
  function navigateTo(date: string) {
    const fromDate = turnRef.current?.toDate ?? selected;
    const fromMonth = monthStart(fromDate);
    const toMonth = monthStart(date);
    // Complete the previous turn before starting the next one on rapid clicks.
    finishTurn();
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fromDate || fromMonth === toMonth || !desktop || reduced || tab !== "hari-ini") {
      commitDate(date);
      return;
    }
    const nextTurn: PageTurn = {
      id: ++turnId.current, fromMonth, fromDate, toMonth, toDate: date,
      direction: toMonth > fromMonth ? "next" : "prev",
    };
    turnRef.current = nextTurn;
    setTurn(nextTurn);
    turnTimer.current = window.setTimeout(() => finishTurn(nextTurn.id), 650);
  }
  function navigateMonth(target: string, step: -1 | 1) {
    const destination = turnRef.current ? shiftMonth(turnRef.current.toMonth, step) : target;
    navigateTo(destination);
  }
  function goToday() {
    if (!today) return;
    if (tab === "hari-ini") navigateTo(today);
    else selectDate(today);
    setMobileView("today");
    if (tab !== "hari-ini") changeTab("hari-ini");
  }
  function openDay(date: string) {
    selectDate(date);
    setMobileView("today");
    changeTab("hari-ini");
  }
  return (
    <HolidayPreferencesProvider>
    <div className="desk-root journey-root" data-theme={data?.theme ?? "light"}>
      <header className="desk-header journey-header">
        <div className="journey-header-inner">
          <div className="journey-header-left">
            <Link className="journey-pill back-desk" href="/dashboard" aria-label={t("Kembali ke Meja Belajar")}><ArrowLeft size={16} /><span>{t("Meja Belajar")}</span><span className="short-back">{t("Meja")}</span></Link>
            <Link className="brand-link journey-brand" href="/dashboard"><BrandLogo /></Link>
            <SeasonPicker className="journey-season-picker" />
            <DeskCustomizationButton compact />
          </div>
          <strong className="mobile-month">{activeMonth ? formatDate(activeMonth, { month: "short", year: "numeric" }, lang) : "Journey"}</strong>
          <div className="journey-header-actions">
            <LanguageToggle />
            <button className="journey-pill today-link" type="button" onClick={goToday}><CalendarDays size={16} /> {t("Hari Ini")}</button>
            <button className="journey-icon" type="button" aria-label={data?.theme === "dark" ? t("Aktifkan tema siang") : t("Aktifkan tema malam")}
              onClick={() => updateData({ theme: data?.theme === "dark" ? "light" : "dark" })}>{data?.theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
            <Link href="/settings" className="inline-flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage" aria-label={t("Pengaturan akun")} title={t("Pengaturan akun")}>
              <UserAvatar name={nickname} image={authSession?.user.image} size="sm" className="avatar" />
              <span className="header-name">{nickname}</span>
            </Link>
          </div>
        </div>
      </header>
      <main className="journey-workspace">
        {!data || !selected ? <div className="journey-loading" aria-label={t("Memuat buku journey")}>{t("Menyiapkan buku journey...")}</div> :
          <div className="journey-volume-wrap">
            <SeasonalDecor season={season} variant="journey" />
            <div className="journey-volume">
              <div className="journey-paper">
                {tab === "hari-ini" && <button className="journey-ribbon" type="button" onClick={goToday} aria-label={t("Lompat ke hari ini")} title={t("Hari Ini")} />}
                {tab === "hari-ini" ? <>
                  <div className={"journey-spread" + (turn ? " is-turning" : "")}>
                    <div className="paper-page calendar-page"><JourneyCalendar
                      selected={turn ? (turn.direction === "next" ? turn.fromDate : turn.toDate) : selected}
                      month={turn ? (turn.direction === "next" ? turn.fromMonth : turn.toMonth) : activeMonth} today={today} data={data}
                      onSelect={selectDate} onMonth={navigateMonth} onToday={() => navigateTo(today)} locked={!!turn} /></div>
                    <div className="paper-page detail-page" inert={!!turn}><DayDetailPanel
                      date={turn ? (turn.direction === "next" ? turn.toDate : turn.fromDate) : selected}
                      data={data} streak={streakStats.currentStreak} /></div>
                    {turn && <JourneyPageTurn key={turn.id} turn={turn} today={today} data={data}
                      streak={streakStats.currentStreak} onFinish={finishTurn} />}
                  </div>
                  <div className="mobile-day-view">
                    <div className="segmented-view">
                      <button type="button" aria-pressed={mobileView === "date"} onClick={() => setMobileView("date")}>{t("Tanggal")}</button>
                      <button type="button" aria-pressed={mobileView === "today"} onClick={() => setMobileView("today")}>{t("Hari Ini")}</button>
                    </div>
                    {mobileView === "date"
                      ? <MobilePocketCalendar date={selected} today={today} data={data} onNavigate={selectDate}
                        onSelect={date => { selectDate(date); setMobileView("today"); }} />
                      : <MobileDayView date={selected} today={today} data={data} streak={streakStats.currentStreak} onNavigate={selectDate} />}
                  </div>
                </> : <div className={"paper-page wide-page" + (tab === "jadwal" ? " schedule-page" : "")} key={tab}>
                  {tab === "jadwal" && <ScheduleBoardTab selected={selected} today={today} data={data} onSelect={openDay} />}
                  {tab === "catatan" && <NotesBoardTab notes={data.notes} date={selected} />}
                  {tab === "arsip" && <ArchiveSummaryTab data={data} onMonth={date => { openDay(date); setMobileView("date"); }} />}
                </div>}
              </div>
            </div>
            <nav className="journey-side-tabs" aria-label={t("Tab buku Journey")}>
              {tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" className={"journey-tab tab-" + id}
                aria-current={tab === id ? "page" : undefined} onClick={() => changeTab(id)}><Icon size={15} /><span>{t(label)}</span></button>)}
            </nav>
          </div>}
      </main>
      <nav className="journey-bottom-nav" aria-label={t("Tab buku Journey")}>
        {tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" aria-current={tab === id ? "page" : undefined}
          onClick={() => changeTab(id)}><Icon size={19} /><span>{t(label)}</span></button>)}
      </nav>
    </div>
    </HolidayPreferencesProvider>
  );
}
