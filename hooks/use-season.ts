"use client";

import { createContext, useContext } from "react";
import type { SeasonId, SeasonPreference } from "@/lib/seasons";

export type SeasonContextValue = {
  season: SeasonId;
  preference: SeasonPreference;
  setPreference: (preference: SeasonPreference) => void;
};

export const SeasonContext = createContext<SeasonContextValue>({
  season: "spring", preference: "auto", setPreference: () => {},
});

export function useSeason() { return useContext(SeasonContext); }
