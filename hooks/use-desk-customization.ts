"use client";

import { createContext, useContext } from "react";
import type { DeskPreferences } from "@/lib/desk-preferences";

export type DeskCustomizationValue = {
  preferences: DeskPreferences;
  ready: boolean;
  save: (next: DeskPreferences) => Promise<void>;
};
const DeskCustomizationContext = createContext<DeskCustomizationValue | null>(null);
export const DeskCustomizationContextProvider = DeskCustomizationContext.Provider;
export function useDeskCustomization() {
  const value = useContext(DeskCustomizationContext);
  if (!value) throw new Error("useDeskCustomization must be used within DeskCustomizationProvider");
  return value;
}
