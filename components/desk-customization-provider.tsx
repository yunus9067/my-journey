"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { useSeason } from "@/hooks/use-season";
import { DeskCustomizationContextProvider } from "@/hooks/use-desk-customization";
import { DEFAULT_DESK_PREFERENCES, type DeskPreferences } from "@/lib/desk-preferences";
import { SEASON_STORAGE_KEY, isSeasonPreference } from "@/lib/seasons";

const CACHE_KEY = "cloudsdays_desk_preferences";
function validCache(value: unknown): value is DeskPreferences {
  if (!value || typeof value !== "object") return false;
  const item = value as DeskPreferences;
  return ["auto", "spring", "summer", "autumn", "winter"].includes(item.seasonMode) &&
    ["slate", "sage", "lavender", "dusty-rose", "terracotta", "sand"].includes(item.bookColor) && Array.isArray(item.bookStickers);
}
function modeToPreference(mode: DeskPreferences["seasonMode"]) {
  return mode === "autumn" ? "fall" : mode;
}
function readCache(): DeskPreferences {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    if (validCache(value)) return value;
    const legacySeason = localStorage.getItem(SEASON_STORAGE_KEY);
    return isSeasonPreference(legacySeason)
      ? { ...DEFAULT_DESK_PREFERENCES, seasonMode: legacySeason === "fall" ? "autumn" : legacySeason }
      : DEFAULT_DESK_PREFERENCES;
  } catch { return DEFAULT_DESK_PREFERENCES; }
}

export function DeskCustomizationProvider({ children }: { children: ReactNode }) {
  const { setPreference } = useSeason();
  const [preferences, setState] = useState<DeskPreferences>(DEFAULT_DESK_PREFERENCES);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    const cached = readCache();
    setState(cached);
    setPreference(modeToPreference(cached.seasonMode));
    fetch("/api/desk/preferences", { cache: "no-store" }).then(async response => {
      if (!response.ok) return;
      const payload = await response.json() as { stored?: boolean; item?: unknown };
      if (!payload.stored || !validCache(payload.item) || !active) return;
      setState(payload.item);
      localStorage.setItem(CACHE_KEY, JSON.stringify(payload.item));
      setPreference(modeToPreference(payload.item.seasonMode));
    }).catch(() => {}).finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, [setPreference]);
  const save = useCallback(async (next: DeskPreferences) => {
    const previous = preferences;
    setState(next);
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(next)); } catch { /* Offline/private mode: keep in memory. */ }
    setPreference(modeToPreference(next.seasonMode));
    const response = await fetch("/api/desk/preferences", {
      method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(next),
    });
    if (response.status === 401) return;
    if (!response.ok) {
      setState(previous);
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(previous)); } catch { /* Keep fallback state in memory. */ }
      setPreference(modeToPreference(previous.seasonMode));
      throw new Error("Could not save desk preferences");
    }
    const payload = await response.json() as { item: DeskPreferences };
    setState(payload.item);
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(payload.item)); } catch { /* DB remains canonical. */ }
  }, [preferences, setPreference]);
  const value = useMemo(() => ({ preferences, ready, save }), [preferences, ready, save]);
  return <DeskCustomizationContextProvider value={value}>{children}</DeskCustomizationContextProvider>;
}
