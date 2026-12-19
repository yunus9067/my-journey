"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const KEY = "aturharimu-show-commemorations-v1";
const HolidayPreferences = createContext({ showCommemorations: true, toggleCommemorations: () => {} });

export function HolidayPreferencesProvider({ children }: { children: ReactNode }) {
  const [showCommemorations, setShowCommemorations] = useState(true);

  useEffect(() => {
    function read() {
      try { setShowCommemorations(window.localStorage.getItem(KEY) !== "false"); } catch { /* Keep the default. */ }
    }
    read();
    function onStorage(event: StorageEvent) { if (event.key === KEY || event.key === null) read(); }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function toggleCommemorations() {
    const next = !showCommemorations;
    setShowCommemorations(next);
    try { window.localStorage.setItem(KEY, String(next)); } catch { /* Keep the in-memory preference. */ }
  }

  return <HolidayPreferences.Provider value={{ showCommemorations, toggleCommemorations }}>{children}</HolidayPreferences.Provider>;
}

export function useHolidayPreferences() { return useContext(HolidayPreferences); }
