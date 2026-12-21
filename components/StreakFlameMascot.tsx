"use client";

import { useEffect, useRef, useState } from "react";

export type StreakMascotState = "idle" | "increase" | "decrease";

export function StreakFlameMascot({
  state = "idle", size = "sm", showEffects = true, className = "", interactive = false, streak = 1,
}: {
  state?: StreakMascotState;
  size?: "sm" | "lg";
  showEffects?: boolean;
  className?: string;
  interactive?: boolean;
  streak?: number;
}) {
  const [tapReaction, setTapReaction] = useState<"none" | "poke" | "combo">("none");
  const [message, setMessage] = useState("");
  const taps = useRef<number[]>([]);
  const resetTimer = useRef<number | null>(null);
  useEffect(() => () => { if (resetTimer.current) window.clearTimeout(resetTimer.current); }, []);

  function reactToTap(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    const now = Date.now();
    taps.current = [...taps.current.filter(time => now - time <= 1500), now];
    const isCombo = taps.current.length >= 3;
    const nextReaction = isCombo ? "combo" : "poke";
    const activeMessages = streak > 0
      ? ["Semangat terus!", "Kamu pasti bisa!", "Menyala terus!", "Satu langkah lagi!"]
      : ["Ayo mulai pelan-pelan!", "Satu tugas dulu yuk!", "Yuk, nyalakan semangat!"];
    setTapReaction(nextReaction);
    setMessage(isCombo ? activeMessages[Math.floor(Math.random() * activeMessages.length)] : "");
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => {
      setTapReaction("none");
      setMessage("");
      taps.current = [];
      resetTimer.current = null;
    }, isCombo ? 1600 : 900);
  }

  return (
    <span className={`streak-mascot streak-mascot-${size} streak-mascot-${state}${showEffects ? " has-effects" : ""}${tapReaction !== "none" ? ` mascot-reaction-${tapReaction}` : ""}${tapReaction === "poke" && streak === 0 ? " mascot-awake" : ""} ${className}`.trim()}>
      {interactive ? <button type="button" className="mascot-tap-target" onClick={reactToTap} aria-label="Colek maskot api streak" aria-describedby={message ? `streak-mascot-message-${size}` : undefined}><MascotArt state={state} showEffects={showEffects} tapReaction={tapReaction} streak={streak} /></button> :
        <MascotArt state={state} showEffects={showEffects} tapReaction={tapReaction} streak={streak} />}
      {message && <span id={`streak-mascot-message-${size}`} className="mascot-message" role="status" aria-live="polite">{message}</span>}
    </span>
  );
}

function MascotArt({ state, showEffects, tapReaction, streak }: {
  state: StreakMascotState; showEffects: boolean; tapReaction: "none" | "poke" | "combo"; streak: number;
}) {
  return (
      <svg viewBox="0 0 64 72" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="streak-flame-gradient" x1="12%" y1="4%" x2="82%" y2="96%">
            <stop offset="0" stopColor="#f5eeff" />
            <stop offset=".48" stopColor="#d8b4fe" />
            <stop offset="1" stopColor="#9f7aea" />
          </linearGradient>
          <linearGradient id="streak-core-gradient" x1="20%" y1="0" x2="70%" y2="100%">
            <stop offset="0" stopColor="#fffdf5" />
            <stop offset="1" stopColor="#f4eaff" />
          </linearGradient>
        </defs>
        {state === "decrease" && <g className="mascot-smoke" fill="none" stroke="#a99bb7" strokeWidth="2" strokeLinecap="round"><path d="M23 23c-4-4 4-6 0-11" /><path d="M33 18c-4-4 4-6 0-11" /><path d="M43 23c-4-4 4-6 0-11" /></g>}
        <g className="mascot-body">
          <path className="mascot-flame" d="M32 67C20 67 10 61 8 52c-2-9 3-17 11-23-1 7 2 11 6 13-2-10 1-19 7-28 0 10 3 14 7 17-1-11 4-19 10-25-1 14 7 20 10 30 4 14-3 28-14 30-4 1-8 1-13 1Z" fill="url(#streak-flame-gradient)" stroke="#78678f" strokeWidth="1.55" strokeLinejoin="round" />
          <path className="mascot-lick mascot-lick-left" d="M15 54c-5-7-1-14 4-18-1 6 2 9 6 11l-2 10Z" fill="#c39af2" opacity=".78" />
          <path className="mascot-lick mascot-lick-right" d="M49 56c6-7 4-14 0-20 0 7-3 10-7 12l1 10Z" fill="#a982df" opacity=".74" />
          <path className="mascot-core" d="M32 37c1 5 7 7 7 14 0 6-3 10-8 10s-9-4-9-10c0-4 3-7 6-10 1 3 2 4 4 5 1-3 1-6 0-9Z" fill="url(#streak-core-gradient)" />
          <g className="mascot-face">
            {state === "increase" || tapReaction === "combo" || (tapReaction === "poke" && streak > 0) ? <path d="M23 39q3 4 6 0M36 39q3 4 6 0" fill="none" stroke="#55476b" strokeWidth="2.1" strokeLinecap="round" /> : tapReaction === "poke" && streak === 0 ? <><circle cx="26" cy="39" r="2.2" fill="#55476b" /><circle cx="38" cy="39" r="2.2" fill="#55476b" /></> :
              <><ellipse className="mascot-eye" cx="26" cy="39" rx="1.55" ry="2.4" fill="#55476b" /><ellipse className="mascot-eye" cx="38" cy="39" rx="1.55" ry="2.4" fill="#55476b" /></>}
            <ellipse className="mascot-blush" cx="19.5" cy="45" rx={tapReaction !== "none" && streak > 0 ? "4" : "3.1"} ry="1.7" fill="#e9a2bd" opacity={tapReaction !== "none" ? ".95" : ".75"} />
            <ellipse className="mascot-blush" cx="44.5" cy="45" rx={tapReaction !== "none" && streak > 0 ? "4" : "3.1"} ry="1.7" fill="#e9a2bd" opacity={tapReaction !== "none" ? ".95" : ".75"} />
            {tapReaction === "poke" && streak === 0 ? <ellipse cx="32" cy="49" rx="2.2" ry="2.8" fill="#55476b" /> : state === "decrease" ? <path d="M29 51q3-3 6 0" fill="none" stroke="#55476b" strokeWidth="1.7" strokeLinecap="round" /> :
              <path d="M29 48q3 3 6 0" fill="none" stroke="#55476b" strokeWidth="1.7" strokeLinecap="round" />}
          </g>
        </g>
        {showEffects && <g className="mascot-embers" fill="#fff1ba"><path d="M13 29c2-2 2-4 2-6 2 3 2 5 0 7Z" /><path d="M52 30c2-2 2-4 2-6 2 3 2 5 0 7Z" /><circle cx="8" cy="42" r="1.2" fill="#d7b5f3" /></g>}
        {showEffects && <g className="mascot-sparkles" fill="none" stroke="#b79bcf" strokeWidth="1.4" strokeLinecap="round">
          <path className="mascot-sparkle-one" d="M7 19v5m-2.5-2.5h5M54 42v4m-2-2h4" />
          <path className="mascot-sparkle-two" d="M48 6c.8 2.4 1.6 3.2 4 4-2.4.8-3.2 1.6-4 4-.8-2.4-1.6-3.2-4-4 2.4-.8 3.2-1.6 4-4Z" fill="#fff4cf" />
        </g>}
        {(state === "increase" || tapReaction === "combo") && showEffects && <g className="mascot-confetti">
          <path d="m6 35 4-3 2 4-5 3ZM54 27l5-2 1 4-5 3ZM14 11l4 2-2 5-4-3Z" fill="#efd486" />
          <path d="m48 58 4-4 3 4-4 4Z" fill="#c39af2" />
        </g>}
      </svg>
  );
}

export function useStreakMascotState(streak: number): StreakMascotState {
  const [state, setState] = useState<StreakMascotState>("idle");
  const previousStreak = useRef(streak);
  const ready = useRef(false);
  useEffect(() => {
    if (!ready.current) { ready.current = true; previousStreak.current = streak; return; }
    const previous = previousStreak.current;
    if (previous === streak) return;
    previousStreak.current = streak;
    setState(streak > previous ? "increase" : "decrease");
    const timeout = window.setTimeout(() => setState("idle"), 2300);
    return () => window.clearTimeout(timeout);
  }, [streak]);
  return state;
}
