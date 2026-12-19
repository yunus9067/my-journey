"use client";

import { useLanguage } from "@/hooks/use-language";

import { Star, Smile, Focus, Leaf, BatteryLow, X } from "lucide-react";
import { emptyMarker } from "@/lib/mock-data";
import { setMarker } from "@/lib/journal-actions";
import type { DayMarker, Highlighter, Mood } from "@/lib/types";
import type { TranslationKey } from "@/lib/i18n";

const colors: { value: Highlighter; label: TranslationKey }[] = [
  { value: "none", label: "Hapus stabilo" }, { value: "yellow", label: "Kuning" },
  { value: "peach", label: "Peach" }, { value: "lavender", label: "Lavender" }, { value: "sage", label: "Sage" },
];
const moods: { value: Mood; label: TranslationKey; icon: typeof Smile }[] = [
  { value: "happy", label: "Senang", icon: Smile }, { value: "focused", label: "Fokus", icon: Focus },
  { value: "calm", label: "Tenang", icon: Leaf }, { value: "tired", label: "Lelah", icon: BatteryLow },
];

export function DayMarkerBar({ date, marker = emptyMarker, complete }: { date: string; marker?: DayMarker; complete: boolean }) {
  const { t } = useLanguage();
  function update(patch: Partial<DayMarker>) { setMarker(date, { ...marker, ...patch }); }
  return (
    <div className="marker-bar">
      <div className="marker-group highlight-group"><span>{t("Penanda")}</span>
        {colors.map(color => <button key={color.value} className={"marker-color highlight-" + color.value} type="button" title={t(color.label)}
          aria-label={t(color.label)} aria-pressed={marker.highlighter === color.value} onClick={() => update({ highlighter: color.value })}>
          {color.value === "none" && <X size={12} strokeWidth={2} aria-hidden="true" />}
        </button>)}
      </div>
      <button className="marker-star" type="button" aria-label={t("Toggle stiker bintang")} title={t("Stiker bintang")}
        aria-pressed={complete} onClick={() => update({ completedSticker: !complete })}><Star size={17} fill={complete ? "currentColor" : "none"} /></button>
      {marker.completedSticker !== null && <button className="journey-pill" type="button" onClick={() => update({ completedSticker: null })}>{t("Otomatis")}</button>}
      <div className="marker-group">
        {moods.map(({ value, label, icon: Icon }) => <button type="button" className={"mood-button " + value} key={value} title={t(label)}
          aria-label={t(label)} aria-pressed={marker.mood === value} onClick={() => update({ mood: marker.mood === value ? "none" : value })}><Icon size={17} /></button>)}
      </div>
    </div>
  );
}
