"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { SeasonContext } from "@/hooks/use-season";
import { syncPreferencesPatch } from "@/lib/cloud-sync";
import {
  isSeasonPreference,
  resolveSeason,
  SEASON_STORAGE_KEY,
  type SeasonPreference,
} from "@/lib/seasons";

export function SeasonProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<SeasonPreference>("auto");
  const [season, setSeason] = useState<ReturnType<typeof resolveSeason>>("spring");

  useEffect(() => {
    let current: SeasonPreference = "auto";
    function apply() {
      const resolved = resolveSeason(current, new Date());
      document.documentElement.dataset.season = resolved;
      setSeason(resolved);
      setPreferenceState(current);
    }
    function read() {
      try {
        const saved = window.localStorage.getItem(SEASON_STORAGE_KEY);
        current = isSeasonPreference(saved) ? saved : "auto";
      } catch { /* Tetap gunakan preferensi dalam memori. */ }
      apply();
    }
    function onPreference(event: Event) {
      current = (event as CustomEvent<SeasonPreference>).detail;
      apply();
    }
    function onStorage(event: StorageEvent) {
      if (event.key === SEASON_STORAGE_KEY || event.key === null) read();
    }
    read();
    const timer = window.setInterval(apply, 60000);
    window.addEventListener("focus", apply);
    document.addEventListener("visibilitychange", apply);
    window.addEventListener("storage", onStorage);
    window.addEventListener("aturharimu-season-change", onPreference);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", apply);
      document.removeEventListener("visibilitychange", apply);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("aturharimu-season-change", onPreference);
    };
  }, []);

  const setPreference = useCallback((next: SeasonPreference) => {
    try {
      window.localStorage.setItem(SEASON_STORAGE_KEY, next);
    } catch { /* Tetap gunakan pilihan dalam memori. */ }
    window.dispatchEvent(new CustomEvent("aturharimu-season-change", { detail: next }));
    syncPreferencesPatch({ seasonPref: next });
  }, []);

  return (
    <SeasonContext.Provider value={{ season, preference, setPreference }}>
      {children}
    </SeasonContext.Provider>
  );
}
