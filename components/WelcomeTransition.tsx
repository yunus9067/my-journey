"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useLanguage } from "@/hooks/use-language";
import { useSeason } from "@/hooks/use-season";
import { displayNickname } from "@/lib/i18n";
import { loadDeskData } from "@/lib/storage";
import { getWelcomeCopy, WELCOME_PENDING_KEY } from "@/lib/welcome";
import type { SeasonId } from "@/lib/seasons";

const useClientLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const TOTAL_MS = 1650;
const EXIT_MS = 1300;

function CloudIllustration({ season }: { season: SeasonId }) {
  return <svg className="welcome-cloud" width="96" height="72" viewBox="0 0 96 72" fill="none" aria-hidden="true">
    <path d="M20 52c-8 0-14-6-14-14 0-7 5-13 12-14C20 13 29 7 39 9c8 1 15 7 17 15 3-2 6-3 10-3 8 0 14 6 15 14 6 1 10 6 10 12 0 8-6 14-15 14H22Z"
      fill="var(--welcome-cloud-fill)" stroke="var(--welcome-cloud-stroke)" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M25 45c4 3 8 3 12 0m11 0c4 3 8 3 12 0" stroke="var(--welcome-cloud-stroke)" strokeWidth="2" strokeLinecap="round" />
    <g stroke="var(--welcome-cloud-stroke)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {season === "winter" ? <path d="M79 6v14m-6-11 12 8m0-8-12 8" /> :
        season === "spring" ? <path d="M78 15c-5-8 3-13 6-7 6-2 9 5 3 8-2 6-8 5-9-1Z" /> :
        season === "summer" ? <><circle cx="81" cy="11" r="4" /><path d="M81 2v2m0 14v2m-9-9h2m14 0h2" /></> :
        <path d="M75 17c-1-8 5-13 13-13 0 8-4 14-13 13Zm0 0 9-9" />}
    </g>
  </svg>;
}

export function WelcomeTransition({ children }: { children: ReactNode }) {
  const { lang } = useLanguage();
  const { season } = useSeason();
  const checked = useRef(false);
  const overlay = useRef<HTMLDivElement>(null);
  const [copy, setCopy] = useState<ReturnType<typeof getWelcomeCopy> | null>(null);
  const [leaving, setLeaving] = useState(false);

  useClientLayoutEffect(() => {
    if (checked.current) return;
    checked.current = true;
    try {
      if (sessionStorage.getItem(WELCOME_PENDING_KEY) !== "1") return;
      // Consume immediately so refreshing during the welcome never replays it.
      sessionStorage.removeItem(WELCOME_PENDING_KEY);
    } catch { return; }
    const now = new Date();
    const data = loadDeskData(now);
    setCopy(getWelcomeCopy(lang, season, displayNickname(lang, data.nickname, data.nicknameIsDefault), now.getHours()));
  }, [lang, season]);

  useEffect(() => {
    if (!copy) return;
    overlay.current?.focus();
    const exit = window.setTimeout(() => setLeaving(true), EXIT_MS);
    const end = window.setTimeout(() => { setCopy(null); setLeaving(false); }, TOTAL_MS);
    function key(event: KeyboardEvent) {
      if (event.key === "Escape" || event.key === "Enter") {
        event.preventDefault();
        setCopy(null);
        setLeaving(false);
      }
    }
    window.addEventListener("keydown", key);
    return () => {
      window.clearTimeout(exit);
      window.clearTimeout(end);
      window.removeEventListener("keydown", key);
    };
  }, [copy]);

  function skip() { setCopy(null); setLeaving(false); }
  return <>
    <div inert={!!copy}>{children}</div>
    {copy && <div ref={overlay} className={"welcome-overlay" + (leaving ? " welcome-leaving" : "")}
      role="dialog" aria-modal="true" aria-label={copy.headline} tabIndex={-1} onClick={skip}>
      <div className="welcome-content">
        <CloudIllustration season={season} />
        <h1 className="welcome-headline">{copy.headline}</h1>
        <p className="welcome-subtitle">{copy.subtitle}</p>
        <div className="welcome-progress" aria-hidden="true"><span /></div>
        <p className="welcome-skip">{copy.skip}</p>
      </div>
    </div>}
  </>;
}
