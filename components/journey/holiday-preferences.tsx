"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { syncPreferencesPatch } from "@/lib/cloud-sync";

const KEY = "aturharimu-show-commemorations-v1";
const HolidayPreferences = createContext({ showCommemorations: true, toggleCommemorations: () => {} });

export function HolidayPreferencesProvider({ children }: { children: ReactNode }) {
  const [showCommemorations, setShowCommemorations] = useState(true);

  useEffect(() => {
    function read() {
      try {
        setShowCommemorations(window.localStorage.getItem(KEY) !== "false");
      } catch { /* Keep the default. */ }
    }
    function onChange(event: Event) {
      setShowCommemorations(Boolean((event as CustomEvent<boolean>).detail));
    }
    read();
    function onStorage(event: StorageEvent) {
      if (event.key === KEY || event.key === null) read();
    }
    window.addEventListener("storage", onStorage);
    window.addEventListener("cloudsdays-commemorations-change", onChange);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("cloudsdays-commemorations-change", onChange);
    };
  }, []);

  function toggleCommemorations() {
    const next = !showCommemorations;
    setShowCommemorations(next);
    try {
      window.localStorage.setItem(KEY, String(next));
    } catch { /* Keep the in-memory preference. */ }
    syncPreferencesPatch({ showCommemorations: next });
  }

  return (
    <HolidayPreferences.Provider value={{ showCommemorations, toggleCommemorations }}>
      {children}
    </HolidayPreferences.Provider>
  );
}

export function useHolidayPreferences() {
  return useContext(HolidayPreferences);
}
