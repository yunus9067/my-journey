"use client";

import { Star, Smile, Focus, Leaf, BatteryLow, X } from "lucide-react";
import { emptyMarker } from "@/lib/mock-data";
import { setMarker } from "@/lib/journal-actions";
import type { DayMarker, Highlighter, Mood } from "@/lib/types";

const colors: { value: Highlighter; label: string }[] = [
  { value: "none", label: "Hapus stabilo" }, { value: "yellow", label: "Kuning" },
  { value: "peach", label: "Peach" }, { value: "lavender", label: "Lavender" }, { value: "sage", label: "Sage" },
];
const moods: { value: Mood; label: string; icon: typeof Smile }[] = [
  { value: "happy", label: "Senang", icon: Smile }, { value: "focused", label: "Fokus", icon: Focus },
  { value: "calm", label: "Tenang", icon: Leaf }, { value: "tired", label: "Lelah", icon: BatteryLow },
];

export function DayMarkerBar({ date, marker = emptyMarker, complete }: { date: string; marker?: DayMarker; complete: boolean }) {
  function update(patch: Partial<DayMarker>) { setMarker(date, { ...marker, ...patch }); }
  return (
    <div className="marker-bar">
      <div className="marker-group highlight-group"><span>Penanda</span>
        {colors.map(color => <button key={color.value} className={"marker-color highlight-" + color.value} type="button" title={color.label}
          aria-label={color.label} aria-pressed={marker.highlighter === color.value} onClick={() => update({ highlighter: color.value })}>
          {color.value === "none" && <X size={12} strokeWidth={2} aria-hidden="true" />}
        </button>)}
      </div>
      <button className="marker-star" type="button" aria-label="Toggle stiker bintang" title="Stiker bintang"
        aria-pressed={complete} onClick={() => update({ completedSticker: !complete })}><Star size={17} fill={complete ? "currentColor" : "none"} /></button>
      {marker.completedSticker !== null && <button className="journey-pill" type="button" onClick={() => update({ completedSticker: null })}>Otomatis</button>}
      <div className="marker-group">
        {moods.map(({ value, label, icon: Icon }) => <button type="button" className={"mood-button " + value} key={value} title={label}
          aria-label={label} aria-pressed={marker.mood === value} onClick={() => update({ mood: marker.mood === value ? "none" : value })}><Icon size={17} /></button>)}
      </div>
    </div>
  );
}
