"use client";

import type { DeskData } from "@/lib/types";
import { JourneyCalendar } from "./journey-calendar";
import { DayDetailPanel } from "./day-detail-panel";

export type PageTurn = {
  id: number;
  fromMonth: string;
  fromDate: string;
  toMonth: string;
  toDate: string;
  direction: "next" | "prev";
};

export function JourneyPageTurn({ turn, today, data, streak, onFinish }: {
  turn: PageTurn; today: string; data: DeskData; streak: number; onFinish: (id: number) => void;
}) {
  const next = turn.direction === "next";
  const calendar = <JourneyCalendar selected={next ? turn.toDate : turn.fromDate}
    month={next ? turn.toMonth : turn.fromMonth} today={today} data={data}
    onSelect={() => {}} onMonth={() => {}} locked />;
  const detail = <DayDetailPanel date={next ? turn.fromDate : turn.toDate} data={data} streak={streak} />;

  return <>
    <div className={"turn-cast-shadow turn-shadow-" + turn.direction} aria-hidden="true" />
    <div key={turn.id} className={"flipping-leaf leaf-" + turn.direction} aria-hidden="true" inert
      onAnimationEnd={event => { if (event.target === event.currentTarget) onFinish(turn.id); }}>
      <div className={"leaf-face leaf-front " + (next ? "detail-page" : "calendar-page")}>
        <div className="paper-page">{next ? detail : calendar}</div>
      </div>
      <div className={"leaf-face leaf-back " + (next ? "calendar-page" : "detail-page")}>
        <div className="paper-page">{next ? calendar : detail}</div>
      </div>
    </div>
  </>;
}
