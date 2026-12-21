"use client";

import { useLanguage } from "@/hooks/use-language";

import { useEffect, useRef, useState } from "react";
import { Check, Leaf, Snowflake, Sun, Flower2, Palette } from "lucide-react";
import { useSeason } from "@/hooks/use-season";
import { useDeskCustomization } from "@/hooks/use-desk-customization";
import { SEASONS, seasonLabel, type SeasonId, type SeasonPreference } from "@/lib/seasons";

const icons = { winter: Snowflake, spring: Flower2, summer: Sun, fall: Leaf };
const choices: SeasonPreference[] = ["auto", "winter", "spring", "summer", "fall"];

export function SeasonPicker({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  const { t, lang } = useLanguage();
  const { season } = useSeason();
  const { preferences, save } = useDeskCustomization();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const Icon = icons[season];
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) { if (!root.current?.contains(event.target as Node)) setOpen(false); }
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return <div ref={root} className={"season-picker " + className}>
    <button ref={trigger} type="button" className="season-trigger" aria-label={t("Pilih tema musim, saat ini") + " " + SEASONS[season].name}
      aria-expanded={open} onClick={() => setOpen(!open)}>
      <Icon size={15} aria-hidden="true" />{!compact && <span>{seasonLabel(season, lang)}</span>}
    </button>
    {open && <div className="season-menu" role="group" aria-label={t("Pilihan tema musim")}>
      {choices.map(choice => {
        const ChoiceIcon = choice === "auto" ? Palette : icons[choice as SeasonId];
        const selected = preferences.seasonMode === (choice === "fall" ? "autumn" : choice);
        return <button key={choice} type="button" aria-pressed={selected} onClick={() => {
          void save({ ...preferences, seasonMode: choice === "fall" ? "autumn" : choice }).catch(() => {});
          setOpen(false); trigger.current?.focus();
        }}><ChoiceIcon size={16} aria-hidden="true" /><span>{choice === "auto" ? t("Otomatis (Ikut Bulan)") : choice === "fall" ? t("Autumn") : SEASONS[choice].name}</span>
          {selected && <Check size={15} aria-hidden="true" />}</button>;
      })}
    </div>}
  </div>;
}
