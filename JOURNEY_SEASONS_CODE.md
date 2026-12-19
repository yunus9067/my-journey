# Kode lengkap Tema Musim Journey

## components/SeasonalDecor.tsx
```tsx
import type { SeasonId } from "@/lib/seasons";

type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

function Snowflake({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} className="art-snow-line">
    {[0, 60, 120].map(angle => <g key={angle} transform={`rotate(${angle} 12 12)`}>
      <path d="M12 1V23M8 4l4 4 4-4M8 20l4-4 4 4" />
    </g>)}
  </g>;
}
function Pine({ transform = "" }: { transform?: string }) {
  return <g transform={transform} className="art-pine">
    <path d="M4 41Q27 27 53 5" className="art-stem" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${9 + i * 5} ${38 - i * 4}l-5 -12m5 12 12 -2`} />)}
  </g>;
}
function Flower({ x = 0, y = 0, scale = 1, sunflower = false }: { x?: number; y?: number; scale?: number; sunflower?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} className={sunflower ? "art-sunflower" : "art-flower"}>
    {Array.from({ length: sunflower ? 10 : 5 }, (_, i) => <ellipse key={i} cx="15" cy="7" rx={sunflower ? 3.6 : 5.8} ry="7" transform={`rotate(${i * (sunflower ? 36 : 72)} 15 15)`} />)}
    <circle cx="15" cy="15" r="4.5" className="art-center" />
  </g>;
}
function Leaf({ transform = "", maple = false }: { transform?: string; maple?: boolean }) {
  return <g transform={transform} className={maple ? "art-maple" : "art-leaf"}>
    <path d={maple ? "M19 31 5 25 11 20 2 11 14 14 18 2 23 14 34 10 28 21 36 25 21 31Z" : "M3 27Q6 4 32 3 31 24 3 27Z"} />
    <path d="M1 34 20 15M12 24l-1-8m7 2 9 1" className="art-vein" />
  </g>;
}
function SunArt() {
  return <g className="art-sun"><circle cx="35" cy="35" r="16" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d="M35 6v8" transform={`rotate(${i * 36} 35 35)`} />)}
  </g>;
}
function Pot({ flower = false }: { flower?: boolean }) {
  return <g>
    <path d="M34 61Q39 38 46 25M40 48Q22 46 21 34M41 43Q56 42 64 31" className="art-stem" />
    <Leaf transform="translate(12 24) rotate(24 18 18) scale(.7)" />
    <Leaf transform="translate(47 23) rotate(-12 18 18) scale(.7)" />
    {flower ? <Flower x={29} y={7} scale={1.05} sunflower /> : <Leaf transform="translate(33 12) rotate(-35 18 18) scale(.8)" />}
    <path className="art-clay" d="M23 60h38l-5 26H29Z" /><rect className="art-clay" x="20" y="55" width="44" height="8" rx="3" />
  </g>;
}
function WinterArt({ corner }: { corner: Corner }) {
  if (corner === "top-left" || corner === "top-right") return <>
    <g className="season-floater"><Snowflake x={8} y={3} scale={1.05} /><Snowflake x={54} y={8} scale={.7} /></g>
    {corner === "top-right" && <Pine transform="translate(42 18) scale(.9)" />}
  </>;
  if (corner === "bottom-left") return <g transform="translate(-16 -24) scale(1.35)">
    <ellipse className="art-ground" cx="46" cy="88" rx="32" ry="5" />
    <path className="art-twig" d="M29 58 16 47 10 47m6 0-2-7m47 18 14-13 7-1m-7 1 3-7" />
    <circle className="art-snow" cx="46" cy="64" r="21" /><circle className="art-snow" cx="46" cy="34" r="15" />
    <path className="art-winter-hat" d="M30 23q14-24 31 0l-1 5H31Z" /><path className="art-winter-scarf" d="M29 44q16 7 33 0l-2 8-10 1 4 14-9 1-4-15-11-2Z" />
    <g className="art-eye"><circle cx="41" cy="33" r="1.6" /><circle cx="51" cy="33" r="1.6" /><circle cx="47" cy="60" r="1.8" /><circle cx="47" cy="73" r="2" /></g>
    <path className="art-clay" d="m46 36 10 3-10 2Z" />
  </g>;
  return <>
    <Pine transform="translate(42 51) scale(.9)" />
    <rect className="art-scarf" x="13" y="46" width="43" height="36" rx="4" />
    <rect className="art-hat" x="10" y="39" width="49" height="10" rx="3" />
    <path className="art-ribbon" d="M31 40v42h7V40m-4 0q-21-3-15-12 8-6 15 12 9-19 17-12 6 9-17 12Z" />
    <g className="art-berry"><circle cx="72" cy="68" r="4" /><circle cx="80" cy="72" r="4" /><circle cx="75" cy="78" r="3" /></g>
  </>;
}
function SpringArt({ corner }: { corner: Corner }) {
  if (corner === "top-left") return <>
    <path className="art-stem" d="M8 65Q27 34 66 24" /><Leaf transform="translate(8 40) scale(.7)" />
    <Flower x={13} y={17} scale={.9} /><Flower x={42} y={10} scale={1.05} />
    <g className="season-floater art-butterfly"><path d="M75 22q-14-18-17-5 0 10 16 10-12 3-9 9 5 5 11-8m1-6q14-18 17-5 0 10-16 10 12 3 9 9-5 5-11-8" /></g>
  </>;
  if (corner === "top-right") return <>
    <path className="art-stem" d="M6 56Q42 50 83 16" />
    <Leaf transform="translate(12 30) rotate(15 18 18) scale(.8)" /><Leaf transform="translate(40 10) rotate(8 18 18)" />
    <g className="season-floater"><Flower x={64} y={22} scale={.65} /><path className="art-snow-line" d="m83 4 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" /></g>
  </>;
  if (corner === "bottom-left") return <><Pot /><Flower x={67} y={70} scale={.55} /></>;
  return <>
    <path className="art-stem" d="M48 75Q66 53 88 38" /><Leaf transform="translate(61 35) scale(.8)" />
    <path className="art-hat" d="M15 52h35l-3 25q-15 9-29 0Z M49 58l19-12 4 6-24 18Z" />
    <path className="art-vein" d="M17 56Q3 45 7 62q2 8 11 9" /><path className="art-hat" d="m66 44 9 4-3 7-7-4Z" />
    <Flower x={65} y={62} scale={.65} />
  </>;
}
function SummerArt({ corner }: { corner: Corner }) {
  if (corner === "top-right") return <>
    <g className="art-sun"><path d="m23 21 3 9 9 3-9 3-3 9-3-9-9-3 9-3Zm33 23 2 6 7 2-7 2-2 7-2-7-7-2 7-2Z" /></g>
    <g className="art-palm"><path d="M49 14Q70 22 84 55M66 28Q44 16 39 31q13-5 27-3-12 8-13 18 9-11 13-18 2-19 15-22-9 13-15 22 18-5 24 9-10-6-24-9Z" /></g>
  </>;
  if (corner === "top-left") return <>
    <g className="season-floater" transform="translate(4 1)"><SunArt /></g>
    <g className="art-palm"><path d="M61 68Q74 43 77 25M77 25Q61 10 48 23q18-3 29 2-17 1-22 16 14-10 22-16 13-18 24-10-12 2-24 10 18-5 24 8-14-6-24-8Z" /></g>
  </>;
  if (corner === "bottom-left") return <>
    <Pot flower /><g className="art-sun" transform="translate(64 64)"><circle cx="13" cy="13" r="12" /><path d="M13 2v22M2 13h22M5 5l16 16M21 5 5 21" /></g>
  </>;
  return <>
    <path className="art-scarf" d="M5 40Q16 8 46 9 75 12 85 40 73 34 62 40 51 34 43 40 31 34 21 40 12 35 5 40Z" />
    <path className="art-vein" d="M45 9Q28 19 21 40M45 9Q59 22 62 40M45 9v69" />
    <g className="art-hat"><circle cx="43" cy="79" r="10" /><circle cx="68" cy="79" r="10" /></g>
    <path className="art-vein" d="M53 78q3-4 5 0M33 76l-8-4m53 4 7-4" />
  </>;
}
function FallArt({ corner }: { corner: Corner }) {
  if (corner === "top-right") return <>
    <path className="art-stem" d="M8 10Q42 26 84 76M38 32l-5-18m22 33 3-23m9 37 18-15" />
    <Leaf maple transform="translate(6 0) rotate(-20 18 18) scale(.8)" />
    <Leaf maple transform="translate(24 13) rotate(-34 18 18) scale(.8)" />
    <Leaf maple transform="translate(43 17) rotate(18 18 18) scale(.7)" />
    <Leaf maple transform="translate(47 40) rotate(50 18 18) scale(.8)" />
    <Leaf maple transform="translate(67 43) rotate(24 18 18) scale(.7)" />
  </>;
  if (corner === "top-left") return <g className="season-floater">
    <Leaf maple transform="translate(5 10) rotate(-18 18 18) scale(1.15)" />
    <Leaf maple transform="translate(43 25) rotate(24 18 18) scale(.85)" />
    <Leaf transform="translate(61 4) rotate(18 18 18) scale(.75)" />
  </g>;
  if (corner === "bottom-left") return <>
    <ellipse className="art-ground" cx="42" cy="84" rx="31" ry="5" />
    <g className="art-maple"><ellipse cx="42" cy="62" rx="28" ry="22" /><ellipse cx="42" cy="62" rx="14" ry="22" /></g>
    <path className="art-pine" d="M38 41q-1-10 8-13l4 4-7 10Z" /><Leaf maple transform="translate(64 61) rotate(20 18 18) scale(.7)" />
  </>;
  return <>
    <Leaf maple transform="translate(1 20) rotate(-24 18 18) scale(1.1)" />
    <Leaf maple transform="translate(27 43) rotate(24 18 18) scale(.9)" />
    <path className="art-clay" d="M54 59q-8 16 7 24 17-7 11-24Z" />
    <path className="art-pine" d="M52 60q1-14 12-14 11 3 11 14Z" />
    <g className="art-clay"><ellipse cx="81" cy="51" rx="9" ry="15" /><path className="art-vein" d="m74 44 13 7-13 5 12 6m-11-22 10 4" /></g>
  </>;
}

const art = { winter: WinterArt, spring: SpringArt, summer: SummerArt, fall: FallArt };
const corners: Corner[] = ["top-left", "top-right", "bottom-left", "bottom-right"];

function CornerDetails({ season }: { season: SeasonId }) {
  return <>
    {(["left", "right"] as const).map(side => <svg key={side} className={"season-crown crown-" + side}
      viewBox="0 0 140 48" focusable="false">
      {season === "winter" ? <g className="season-floater">
        <Snowflake x={12} y={8} scale={1.3} /><Snowflake x={79} y={15} scale={.8} />
      </g> : season === "spring" ? <g className="season-floater">
        <Flower x={12} y={7} scale={.85} /><Flower x={70} y={17} scale={.55} />
        <path className="art-flower" d="M113 12q12-10 15 0-7 8-15 0Z" />
      </g> : season === "summer" ? <g className="art-sun">
        <path d="m25 4 3 10 10 3-10 3-3 10-3-10-10-3 10-3Zm58 14 2 7 8 2-8 2-2 7-2-7-8-2 8-2Z" />
      </g> : <g className="season-floater">
        <Leaf maple transform="translate(10 1) rotate(-18 18 18)" />
        <Leaf transform="translate(72 12) rotate(22 18 18) scale(.7)" />
      </g>}
    </svg>)}
    {( ["left", "right"] as const).map(side => <svg key={side} className={"season-sprinkles sprinkles-" + side}
      viewBox="0 0 100 140" focusable="false">
      {season === "winter" ? <>
        <g className="season-floater"><Snowflake x={12} y={12} scale={1.05} /><Snowflake x={59} y={34} scale={.65} />
          <Snowflake x={25} y={87} scale={.55} /></g>
      </> : season === "spring" ? <>
        <g className="season-floater"><Flower x={12} y={12} scale={.8} /><Flower x={57} y={40} scale={.6} />
          <path className="art-flower" d="M18 75q10-8 12 1-7 7-12-1ZM63 100q9-9 12 0-6 6-12 0Z" /></g>
      </> : season === "summer" ? <>
        <g className="art-sun"><path d="m18 18 4 10 10 4-10 4-4 10-4-10-10-4 10-4Zm50 48 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" /></g>
        <g className="art-palm"><path d="M10 116Q29 83 49 75M49 75Q25 73 19 92q17-9 30-17-10 14-8 26 5-14 8-26 17-14 34-8-21 0-34 8Z" /></g>
      </> : <>
        <g className="season-floater"><Leaf maple transform="translate(12 8) rotate(-20 18 18)" />
          <Leaf transform="translate(56 40) rotate(25 18 18) scale(.7)" />
          <Leaf maple transform="translate(17 85) rotate(20 18 18) scale(.65)" /></g>
      </>}
    </svg>)}
    {season === "winter" && (["left", "right"] as const).map(side =>
      <svg key={side} className={"season-snow-cap snow-cap-" + side} viewBox="0 0 90 24" focusable="false">
        <path className="art-snow" d="M2 23Q4 12 15 13q9-12 24-8 16 3 28 1 14-2 20 8-14-3-25 2-20 4-34 2-14-1-26 5Z" />
      </svg>)}
  </>;
}

export function SeasonalDecor({ season, variant }: { season: SeasonId; variant: "desk" | "journey" }) {
  // Semua ilustrasi tersedia saat SSR agar pilihan bootstrap langsung cocok sebelum hydration.
  return <div className={"seasonal-decor decor-" + variant} data-resolved-season={season} aria-hidden="true">
    {(Object.keys(art) as SeasonId[]).map(id => {
      const Art = art[id];
      return <div key={id} className="season-art-set" data-art-season={id}>
        <CornerDetails season={id} />
        {corners.map(corner => <svg key={corner} className={"season-corner corner-" + corner} viewBox="0 0 100 100" focusable="false">
          <Art corner={corner} />
        </svg>)}
      </div>;
    })}
  </div>;
}

```

## components/journey/journey-shell.tsx
```tsx
"use client";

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
  const { season } = useSeason();
  const { data, now, updateData, streakStats } = useDesk();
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
            <Link className="journey-pill back-desk" href="/dashboard"><ArrowLeft size={16} /><span>Meja Belajar</span><span className="short-back">Meja</span></Link>
            <Link className="brand-link journey-brand" href="/dashboard"><BrandLogo /></Link>
            <SeasonPicker className="journey-season-picker" />
          </div>
          <strong className="mobile-month">{activeMonth ? formatDate(activeMonth, { month: "short", year: "numeric" }) : "Journey"}</strong>
          <div className="journey-header-actions">
            <button className="journey-pill today-link" type="button" onClick={goToday}><CalendarDays size={16} /> Hari Ini</button>
            <button className="journey-icon" type="button" aria-label={data?.theme === "dark" ? "Aktifkan tema siang" : "Aktifkan tema malam"}
              onClick={() => updateData({ theme: data?.theme === "dark" ? "light" : "dark" })}>{data?.theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
            <span className="avatar" aria-hidden="true">{(data?.nickname || "Teman").charAt(0).toUpperCase()}</span>
            <span className="header-name">{data?.nickname || "Teman"}</span>
          </div>
        </div>
      </header>
      <main className="journey-workspace">
        {!data || !selected ? <div className="journey-loading" aria-label="Memuat buku journey">Menyiapkan buku journey...</div> :
          <div className="journey-volume-wrap">
            <SeasonalDecor season={season} variant="journey" />
            <div className="journey-volume">
              <div className="journey-paper">
                {tab === "hari-ini" && <button className="journey-ribbon" type="button" onClick={goToday} aria-label="Lompat ke hari ini" title="Hari Ini" />}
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
                      <button type="button" aria-pressed={mobileView === "date"} onClick={() => setMobileView("date")}>Tanggal</button>
                      <button type="button" aria-pressed={mobileView === "today"} onClick={() => setMobileView("today")}>Hari Ini</button>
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
            <nav className="journey-side-tabs" aria-label="Tab buku Journey">
              {tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" className={"journey-tab tab-" + id}
                aria-current={tab === id ? "page" : undefined} onClick={() => changeTab(id)}><Icon size={15} /><span>{label}</span></button>)}
            </nav>
          </div>}
      </main>
      <nav className="journey-bottom-nav" aria-label="Tab buku Journey">
        {tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" aria-current={tab === id ? "page" : undefined}
          onClick={() => changeTab(id)}><Icon size={19} /><span>{label}</span></button>)}
      </nav>
    </div>
    </HolidayPreferencesProvider>
  );
}

```

## app/seasons.css
```css
/* Sambungkan token musim ke komponen yang sudah memakai token tema. */
html[data-season] body {
  background-color: var(--season-bg);
  background-image: radial-gradient(color-mix(in srgb, var(--season-dot) 30%, transparent) .9px, transparent .9px);
}
html[data-season] .desk-root, html[data-season] .journal-auth {
  --paper: var(--season-bg);
  --sage: var(--season-accent);
  --sage-hover: var(--season-accent-hover);
  --sage-deep: var(--season-action);
  --sage-deep-hover: var(--season-action-hover);
  --sage-light: var(--season-accent-soft);
  background-color: var(--season-bg);
  background-image: radial-gradient(color-mix(in srgb, var(--season-dot) 30%, transparent) 1px, transparent 1px);
}
html[data-season][data-theme="dark"] .desk-root,
html[data-season][data-theme="dark"] .journal-auth {
  color-scheme: dark;
  --surface: color-mix(in srgb, var(--season-bg) 93%, white);
  --white: var(--surface);
  --line: color-mix(in srgb, var(--season-bg) 83%, white);
  --ink: #f4efe6; --muted: #b5aea2;
}
html[data-season] .desk-root {
  --desk: var(--season-desk);
  --desk-line: color-mix(in srgb, var(--season-accent) 22%, var(--season-desk));
  --desk-pill: color-mix(in srgb, var(--season-desk) 70%, var(--surface));
}
html[data-season] .journey-root {
  --journal-cover: var(--season-cover);
  --holiday-national: var(--season-holiday);
}
html[data-season] .learning-desk {
  --glow-sage: color-mix(in srgb, var(--season-glow-1) 25%, transparent);
  --glow-peach: color-mix(in srgb, var(--season-glow-2) 23%, transparent);
  --lamp-warm: var(--season-lamp-beam);
}
html[data-season] .journal-auth {
  --auth-dot: var(--season-dot);
  --auth-highlight: color-mix(in srgb, var(--season-highlight) 65%, transparent);
  --auth-glow-sage: var(--season-glow-1);
  --auth-glow-peach: var(--season-glow-2);
}
html[data-season] .desk-root .book-cover {
  background-image: repeating-linear-gradient(90deg, #ffffff08 0 1px, transparent 1px 3px),
    repeating-linear-gradient(0deg, #263b2710 0 1px, transparent 1px 4px),
    linear-gradient(115deg, color-mix(in srgb, var(--season-cover) 80%, white), var(--season-cover) 65%, color-mix(in srgb, var(--season-cover) 82%, #242923));
  border-color: color-mix(in srgb, var(--season-cover) 75%, #242923);
}
html[data-season] .book-elastic, html[data-season] .book-ribbon, html[data-season] .journey-ribbon {
  background: var(--season-action);
}
html[data-season] #lamp-light stop, html[data-season] .lamp-glow-stop { stop-color: var(--season-lamp-beam); }
html[data-season] .avatar { background: var(--season-accent-soft); }
html[data-season] .desk-streak .streak-day.active i,
html[data-season] .streak-day.active i { background: var(--season-accent); }
.season-greeting { position: relative; isolation: isolate; }
.season-greeting::after {
  content: ""; position: absolute; z-index: -1; left: -2%; right: -2%; bottom: 2%; height: 25%;
  border-radius: 40% 20% 35% 25%; transform: rotate(-1deg);
  background: color-mix(in srgb, var(--season-highlight) 70%, transparent);
}

.season-picker { position: relative; display: inline-flex; z-index: 12; flex: none; }
.season-trigger {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 30px; padding: 4px 9px; border: 1px solid var(--line); border-radius: 999px;
  background: var(--season-accent-soft); color: var(--ink); font-size: 11px; font-weight: 700;
}
.season-trigger:hover { border-color: var(--season-accent); }
.season-menu {
  position: absolute; top: calc(100% + 6px); left: 0; width: 190px; padding: 5px;
  background: var(--surface); color: var(--ink); border: 1px solid var(--line);
  border-radius: 13px; box-shadow: 0 8px 22px rgb(40 32 20 / 17%);
}
.season-menu button {
  display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px;
  border: 0; border-radius: 8px; color: inherit; background: transparent; font-size: 12px; font-weight: 600; text-align: left;
}
.season-menu button span { flex: 1; }
.season-menu button:hover, .season-menu button[aria-pressed="true"] { background: var(--season-accent-soft); }
.auth-season-picker { position: absolute; top: max(14px, env(safe-area-inset-top, 0px)); right: calc(max(18px, 2.5vw) + 46px); }
.auth-season-picker .season-menu, .journey-header-actions .season-menu { left: auto; right: 0; }
.auth-season-picker .season-trigger { width: 38px; height: 38px; padding: 0; }
.desk-title-row { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 15px; }
.desk-title-row .desk-surface-title { margin-bottom: 0; }
.desk-frame { position: relative; min-width: 0; }
.seasonal-decor { position: absolute; inset: 0; pointer-events: none; user-select: none; }
.season-art-set { display: none; }
html[data-season="winter"] .season-art-set[data-art-season="winter"],
html[data-season="spring"] .season-art-set[data-art-season="spring"],
html[data-season="summer"] .season-art-set[data-art-season="summer"],
html[data-season="fall"] .season-art-set[data-art-season="fall"] { display: block; }
.season-corner {
  position: absolute; width: clamp(44px, 5vw, 82px); height: auto;
  stroke: #806e5a; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round;
}
.corner-top-left { right: calc(100% + 4px); top: 0; }
.corner-top-right { left: calc(100% + 4px); top: 0; }
.corner-bottom-left { right: calc(100% + 4px); bottom: 0; }
.corner-bottom-right { left: calc(100% + 4px); bottom: 0; }
.art-snow { fill: #e4eff5; stroke: #93acba; }
.art-snow-line { fill: none; stroke: #8caabd; }
.art-pine { fill: #8ca587; stroke: #597458; }
g.art-pine { fill: none; }
.art-stem, .art-vein { fill: none; stroke: #718565; }
.art-hat { fill: #b3a4c9; stroke: #827594; }
.art-scarf { fill: #e6ad91; stroke: #a56e57; }
.art-ribbon { fill: #e8cb87; stroke: #a58c50; }
.art-eye { fill: #61584c; stroke: none; }
.art-berry { fill: #c96f70; stroke: #965151; }
.art-ground { fill: #c1ae91; opacity: .25; stroke: none; }
.art-flower { fill: #efbdcc; stroke: #b97e93; }
.art-center { fill: #eac477; stroke: #a68a52; }
.art-sunflower, .art-sun { fill: #edce78; stroke: #a78b47; }
.art-leaf { fill: #a3bd91; stroke: #698360; }
.art-maple { fill: #d89555; stroke: #a56d3d; }
.art-clay { fill: #c98c6c; stroke: #986348; }
.art-butterfly { fill: #e8c8e1; stroke: #a982a3; }
.art-palm { fill: none; stroke: #92a482; }
.art-twig { fill: none; stroke: #92765e; stroke-width: 2; }
.art-winter-hat, .art-winter-scarf { fill: #c77f72; stroke: #946454; }
html[data-theme="dark"] .season-corner { opacity: .76; }
@media (min-width: 1024px) {
  .learning-desk .desk-main { padding-inline: clamp(66px, 6.5vw, 110px); }
  .desk-title-row { margin-bottom: clamp(8px, 1.5vh, 15px); }
}
@media (max-width: 1023px) {
  .seasonal-decor { display: none; }
  .desk-title-row { margin-bottom: 10px; }
  .desk-title-row .desk-surface-title { display: block; font-size: 13px; }
  .auth-season-picker { top: 10px; right: 54px; }
  .auth-season-picker .season-trigger { width: 34px; height: 34px; min-height: 34px; }
  .journey-header-actions { gap: 5px; }
  .journey-header-actions .season-trigger { width: 32px; height: 32px; padding: 0; }
}
@media (prefers-reduced-motion: no-preference) {
  .season-floater { transform-box: fill-box; transform-origin: center; animation: season-sway 9s ease-in-out infinite; }
  @keyframes season-sway {
    0%, 100% { transform: translate(0, 0) rotate(0); }
    50% { transform: translate(1px, -2px) rotate(2deg); }
  }
}

/* Meja dengan ornamen tersebar di luar bingkai. */
@media (min-width: 1024px) {
  html[data-season] .learning-desk:not([data-theme="dark"]) { --desk: #f1ece4; --desk-line: #e1d9cd; }
  .learning-desk .desk-main, .learning-desk .desk-header-inner {
    max-width: 1152px; padding-inline: clamp(74px, 7vw, 96px);
  }
  .learning-desk .desk-surface {
    background-image: none;
    border-radius: 18px;
    box-shadow: 0 2px 6px var(--mat-shadow);
  }
  .learning-desk .desk-surface::before { display: none; }
  .learning-desk .desk-pencil { display: none; }
  .learning-desk .season-corner { width: clamp(54px, 7vw, 100px); }
  .learning-desk .corner-top-left, .learning-desk .corner-top-right { top: -48px; }
  .learning-desk .corner-bottom-left, .learning-desk .corner-bottom-right { bottom: -26px; }
  .learning-desk .season-sprinkles {
    position: absolute; width: clamp(35px, 4vw, 60px); height: auto;
    top: 18%; opacity: .7; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round;
  }
  .learning-desk .season-crown {
    position: absolute; width: clamp(75px, 8vw, 120px); height: auto;
    bottom: calc(100% + 20px); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round;
  }
  .learning-desk .crown-left { left: -28px; }
  .learning-desk .crown-right { right: -28px; }
  .learning-desk .sprinkles-left { right: calc(100% + 12px); }
  .learning-desk .sprinkles-right { left: calc(100% + 12px); }
  .season-snow-cap { position: absolute; width: clamp(48px, 5.5vw, 78px); height: auto; bottom: 100%; }
  .snow-cap-left { left: -3px; }
  .snow-cap-right { right: -3px; transform: scaleX(-1); }
  .decor-desk::before, .decor-desk::after,
  .decor-desk .season-art-set::before, .decor-desk .season-art-set::after {
    content: ""; position: absolute; width: 210px; height: 190px; pointer-events: none;
    background: radial-gradient(ellipse, color-mix(in srgb, var(--season-glow-1) 55%, transparent), transparent 70%);
  }
  .decor-desk::before { top: -80px; left: -110px; }
  .decor-desk::after { top: -75px; right: -110px; background: radial-gradient(ellipse, color-mix(in srgb, var(--season-glow-2) 52%, transparent), transparent 70%); }
  .decor-desk .season-art-set::before { bottom: -85px; left: -110px; }
  .decor-desk .season-art-set::after { bottom: -85px; right: -110px; }
  html[data-theme="dark"] .decor-desk::before, html[data-theme="dark"] .decor-desk::after,
  html[data-theme="dark"] .decor-desk .season-art-set::before, html[data-theme="dark"] .decor-desk .season-art-set::after { opacity: .22; }
}
@media (min-width: 1536px) {
  .learning-desk .desk-main, .learning-desk .desk-header-inner { max-width: 1380px; }
}
@media (min-width: 1200px) {
  .learning-desk .desk-main, .learning-desk .desk-header-inner {
    --desk-gutter: clamp(74px, 7vw, 96px);
    max-width: min(1380px, calc(70vw + 2 * var(--desk-gutter)));
    padding-inline: var(--desk-gutter);
  }
  .learning-desk .corner-bottom-left { right: calc(100% - 28px); }
  .learning-desk .corner-bottom-right { left: calc(100% - 8px); }
}
@media (min-width: 1024px) and (min-height: 700px) {
  .learning-desk .desk-grid { row-gap: clamp(14px, 2.4vh, 22px); }
}

/* Journey: kertas dan kontrol memakai palet musim yang sama. */
html[data-season] .journey-root {
  --journal-cover: var(--season-cover);
  --journal-paper: color-mix(in srgb, var(--season-bg) 65%, #fffdf7);
  --journal-dot: color-mix(in srgb, var(--season-dot) 28%, transparent);
  --journal-edge: color-mix(in srgb, var(--season-accent) 42%, var(--season-bg));
  --journal-rule: color-mix(in srgb, var(--season-dot) 23%, var(--season-bg));
  --holiday-national: var(--season-holiday);
  overflow-x: clip;
  background-image:
    radial-gradient(color-mix(in srgb, var(--season-dot) 30%, transparent) 1px, transparent 1px),
    radial-gradient(ellipse at 16% 45%, color-mix(in srgb, var(--season-glow-1) 38%, transparent), transparent 46%),
    radial-gradient(ellipse at 86% 62%, color-mix(in srgb, var(--season-glow-2) 38%, transparent), transparent 45%);
  background-size: 19px 19px, 100% 100%, 100% 100%;
}
html[data-season][data-theme="dark"] .journey-root {
  --journal-paper: color-mix(in srgb, var(--season-bg) 92%, white);
  --journal-rule: color-mix(in srgb, var(--season-bg) 80%, white);
  --journal-edge: color-mix(in srgb, var(--season-cover) 65%, #aaa08d);
  background-image:
    radial-gradient(color-mix(in srgb, var(--season-dot) 23%, transparent) 1px, transparent 1px),
    radial-gradient(ellipse at 16% 45%, color-mix(in srgb, var(--season-glow-1) 10%, transparent), transparent 46%),
    radial-gradient(ellipse at 86% 62%, color-mix(in srgb, var(--season-glow-2) 10%, transparent), transparent 45%);
}
html[data-season] .journey-root .journey-ribbon,
html[data-season] .journey-root .day-cell.selected .day-number,
html[data-season] .journey-root .journey-tab[aria-current="page"],
html[data-season] .journey-root .journey-progress strong,
html[data-season] .journey-root .journey-header .avatar {
  background: var(--season-action); color: white;
}
html[data-season] .journey-root .day-cell.today:not(.selected) .day-number {
  box-shadow: inset 0 0 0 1px var(--season-accent);
}
html[data-season] .journey-root .journey-progress i { background: var(--season-action); }
html[data-season] .journey-root .day-cell.national-holiday:not(.selected) .day-number { color: var(--season-holiday); }
html[data-season] .journey-root .journey-header .brand-mark {
  background: var(--season-accent-soft); color: var(--season-action);
  border-color: color-mix(in srgb, var(--season-accent) 25%, transparent);
}
.journey-root .journey-header-left { display: flex; align-items: center; flex-wrap: nowrap; gap: 10px; min-width: 0; }
.journey-root .journey-header-actions { flex: none; }
.journey-root .back-desk { flex: none; }
.journey-root .journey-season-picker .season-menu { left: 0; right: auto; width: min(190px, calc(100vw - 24px)); }
.journey-root .journey-icon:hover, .journey-root .journey-pill:hover {
  background: var(--season-accent-soft);
}
.journey-root .decor-journey { display: none; }

@media (min-width: 1280px) {
  .journey-root {
    --journey-gutter: clamp(72px, 7vw, 110px);
    --journey-width: min(1400px, calc(70vw + 30px + 2 * var(--journey-gutter)));
  }
  .journey-root .journey-workspace, .journey-root .journey-header-inner {
    max-width: var(--journey-width);
  }
  .journey-root .journey-workspace { padding-inline: var(--journey-gutter); }
  .journey-root .journey-header-inner {
    padding-left: var(--journey-gutter); padding-right: calc(var(--journey-gutter) + 30px);
  }
  .journey-root .journey-volume { height: clamp(500px, calc(100dvh - 132px), 780px); }
  .journey-root .decor-journey {
    display: block; position: absolute; inset: 0 30px 0 0;
    pointer-events: none; user-select: none; z-index: 0;
  }
  .journey-root .journey-volume { position: relative; z-index: 1; }
  .journey-root .journey-side-tabs { z-index: 2; }
  .decor-journey .season-corner { width: clamp(50px, 5.7vw, 82px); }
  .decor-journey .corner-top-left { right: calc(100% + 5px); top: -20px; }
  .decor-journey .corner-top-right { left: calc(100% + 46px); top: -20px; }
  .decor-journey .corner-bottom-left { right: calc(100% + 2px); bottom: -12px; }
  .decor-journey .corner-bottom-right { left: calc(100% + 46px); bottom: -12px; }
  .decor-journey .season-snow-cap {
    position: absolute; width: clamp(42px, 4vw, 60px); height: auto; bottom: 100%;
  }
  .decor-journey .snow-cap-left { left: -2px; }
  .decor-journey .snow-cap-right { right: -2px; transform: scaleX(-1); }
  .decor-journey .season-crown, .decor-journey .season-sprinkles {
    position: absolute; height: auto; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round;
  }
  .decor-journey .season-crown { width: clamp(50px, 5vw, 80px); bottom: calc(100% + 8px); }
  .decor-journey .crown-left { left: -20px; }
  .decor-journey .crown-right { right: -40px; }
  .decor-journey .season-sprinkles { width: clamp(25px, 3vw, 42px); top: 18%; opacity: .75; }
  .decor-journey .sprinkles-left { right: calc(100% + 10px); }
  .decor-journey .sprinkles-right { left: calc(100% + 49px); }
  html[data-theme="dark"] .decor-journey .season-crown,
  html[data-theme="dark"] .decor-journey .season-sprinkles,
  html[data-theme="dark"] .decor-journey .season-snow-cap { opacity: .72; }
}
@media (min-width: 1440px) {
  .decor-journey .season-corner { width: clamp(78px, 6.5vw, 110px); }
  .decor-journey .season-crown { width: clamp(70px, 5.5vw, 90px); }
  .decor-journey .season-sprinkles { width: clamp(35px, 3.3vw, 50px); }
}
@media (min-width: 1280px) and (max-height: 680px) {
  .decor-journey .season-crown { display: none; }
  .decor-journey .season-corner { width: 54px; }
  .decor-journey .corner-top-left, .decor-journey .corner-top-right { top: -8px; }
  .decor-journey .corner-bottom-left, .decor-journey .corner-bottom-right { bottom: 0; }
}
@media (max-width: 1023px) {
  html[data-season] .journey-root {
    background-image:
      radial-gradient(color-mix(in srgb, var(--season-dot) 25%, transparent) 1px, transparent 1px),
      radial-gradient(ellipse at 10% 30%, color-mix(in srgb, var(--season-glow-1) 16%, transparent), transparent 55%),
      radial-gradient(ellipse at 95% 75%, color-mix(in srgb, var(--season-glow-2) 16%, transparent), transparent 55%);
    background-size: 19px 19px, 100% 100%, 100% 100%;
  }
  html[data-season][data-theme="dark"] .journey-root {
    background-image:
      radial-gradient(color-mix(in srgb, var(--season-dot) 22%, transparent) 1px, transparent 1px),
      radial-gradient(ellipse at 10% 30%, color-mix(in srgb, var(--season-glow-1) 7%, transparent), transparent 55%),
      radial-gradient(ellipse at 95% 75%, color-mix(in srgb, var(--season-glow-2) 7%, transparent), transparent 55%);
  }
  .journey-root .journey-header-inner {
    display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(32px, 1fr);
    align-items: center; gap: 4px; padding-inline: 10px;
  }
  .journey-root .mobile-month { position: static; transform: none; justify-self: center; font-size: 13px; }
  .journey-root .journey-header-actions { justify-self: end; }
  .journey-root .journey-header-left { gap: 6px; }
  .journey-root .journey-season-picker .season-trigger { width: 30px; height: 30px; min-height: 30px; padding: 0; }
  .journey-root .journey-season-picker .season-trigger span { display: none; }
  .journey-root .journey-season-picker { z-index: 15; }
  .journey-root .journey-season-picker .season-menu { max-width: calc(100vw - 112px); }
}

```
