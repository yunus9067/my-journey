import { translate, type Language } from "./i18n";

export type SeasonId = "winter" | "spring" | "summer" | "fall";
export type SeasonPreference = "auto" | SeasonId;

export const SEASON_STORAGE_KEY = "aturharimu_season_pref";
export const MONTH_SEASONS: readonly SeasonId[] = [
  "winter", "winter", "spring", "spring", "spring", "summer",
  "summer", "summer", "fall", "fall", "fall", "winter",
];

export const SEASONS: Record<SeasonId, { name: string; range: string; symbol: string }> = {
  winter: { name: "Winter", range: "Des–Feb", symbol: "snowflake" },
  spring: { name: "Spring", range: "Mar–Mei", symbol: "flower" },
  summer: { name: "Summer", range: "Jun–Agu", symbol: "sun" },
  fall: { name: "Autumn", range: "Sep–Nov", symbol: "leaf" },
};

export function seasonLabel(season: SeasonId, lang: Language) {
  const { name, range } = SEASONS[season];
  return name + " · " + translate(lang, range);
}

export function isSeasonPreference(value: unknown): value is SeasonPreference {
  return value === "auto" || value === "winter" || value === "spring" || value === "summer" || value === "fall";
}

export function resolveSeason(pref: SeasonPreference, date: Date): SeasonId {
  return pref === "auto" ? MONTH_SEASONS[date.getMonth()] ?? "spring" : pref;
}

// Dijalankan sebelum paint. Peta bulan dan key memakai konstanta yang sama dengan hook.
export const seasonBootstrap = `(function(){try{
  var p=localStorage.getItem(${JSON.stringify(SEASON_STORAGE_KEY)});
  var ids=${JSON.stringify(MONTH_SEASONS)};
  var valid=p==="winter"||p==="spring"||p==="summer"||p==="fall";
  document.documentElement.dataset.season=valid?p:ids[new Date().getMonth()];
  try {
    var desk=JSON.parse(localStorage.getItem("aturharimu-desk-v1")||"{}");
    document.documentElement.dataset.theme=desk && desk.theme==="dark"?"dark":"light";
  } catch(e) { document.documentElement.dataset.theme="light"; }
}catch(e){document.documentElement.dataset.season=${JSON.stringify(MONTH_SEASONS)}[new Date().getMonth()];
document.documentElement.dataset.theme="light";}})();`;
