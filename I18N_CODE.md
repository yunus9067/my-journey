# CloudsDays — kode fitur bahasa ID / EN

Salinan lengkap file fitur bahasa. Key penyimpanan jurnal lama tetap dipertahankan.

## app/layout.tsx

```tsx
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { APP_NAME } from "@/config/constants";
import { seasonBootstrap } from "@/lib/seasons";
import { SeasonProvider } from "@/components/season-provider";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";
import "./desk.css";
import "./journey.css";
import "./seasons.css";
import "./language.css";

const jakarta = localFont({
  src: [
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff2", weight: "500" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff2", weight: "600" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2", weight: "700" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff2", weight: "800" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: APP_NAME,
  applicationName: APP_NAME,
  description: `${APP_NAME} adalah buku journey untuk kegiatan, jadwal belajar, dan catatan harianmu.`,
  appleWebApp: { capable: true, title: APP_NAME },
  openGraph: { title: APP_NAME, siteName: APP_NAME },
  twitter: { title: APP_NAME },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#FAF9F6" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: seasonBootstrap }} /></head>
    <body className={jakarta.className}><LanguageProvider><SeasonProvider>{children}</SeasonProvider></LanguageProvider></body></html>;
}
```

## app/page.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { AuthForm } from "@/components/auth-form";
import { BrandLogo } from "@/components/brand-logo";
import { DashboardPreview } from "@/components/dashboard-preview";
import { Sparkles } from "lucide-react";
import { AuthJournalShell } from "@/components/auth-journal-shell";
import { APP_NAME } from "@/config/constants";

export default function HomePage() {
  const { t } = useLanguage();
  return (
    <AuthJournalShell>
      <div className="auth-layout">
      <header className="brand-area"><BrandLogo /></header>
      <section className="intro-area">
        <div className="eyebrow"><span /> {t("JOURNAL HARIAN")}</div>
        <h1>{APP_NAME}<br className="heading-break" /> <span className="heading-end"><span className="heading-highlight">{t("Lebih Seru")}</span> <Sparkles className="heading-sparkle" size={31} aria-hidden="true" /></span></h1>
        <p>{t("Tracker kegiatan, jadwal belajar, dan catatan cepat dalam satu buku journey yang hangat.")}</p>
      </section>
      <aside className="preview-area"><DashboardPreview /></aside>
      <div className="form-area"><AuthForm /></div>
      </div>
    </AuthJournalShell>
  );
}
```

## app/language.css

```css
.language-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  min-width: 34px;
  height: 34px;
  padding: 0 7px;
  border: 1px solid var(--line, #e6e0d6);
  border-radius: 999px;
  background: var(--season-accent-soft, #e5ebdf);
  color: var(--ink, #2d2c2a);
  font: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}
.language-toggle:hover { border-color: var(--season-accent, #566b53); }
.language-toggle:focus-visible { outline: 2px solid var(--season-accent, #566b53); outline-offset: 2px; }
.auth-language-toggle {
  position: absolute;
  top: max(14px, env(safe-area-inset-top, 0px));
  right: calc(max(18px, 2.5vw) + 92px);
  z-index: 5;
}
.journey-header-actions, .desk-header-actions { align-items: center; }
@media (max-width: 480px) {
  .auth-language-toggle { top: 10px; right: 96px; }
  .auth-language-toggle .language-toggle { height: 34px; }
  .journey-header-inner { gap: 4px; }
  .journey-header-actions, .journey-header-left, .desk-header-actions { gap: 4px; }
  .journey-header-actions .language-toggle, .desk-header-actions .language-toggle { min-width: 30px; height: 30px; padding: 0 5px; }
}
@media (max-width: 380px) {
  .journey-root .journey-header-inner .mobile-month { display: none; }
  .journey-root .journey-header-inner { grid-template-columns: minmax(0, 1fr) auto; }
  .desk-header-inner { padding-inline: 10px; }
  .desk-header-actions .avatar { display: none; }
}
```

## lib/i18n.ts

```ts
export type Language = "id" | "en";
export const LANGUAGE_STORAGE_KEY = "cloudsdays_lang";

// Keys are the Indonesian UI labels. User-entered text never passes through this dictionary.
export const messages = {
  "Meja Belajar": "Study Desk", "Keluar": "Sign Out", "Hari Ini": "Today",
  "Jadwal": "Schedule", "Catatan": "Notes", "Arsip": "Archive", "Tanggal": "Date", "Meja": "Desk",
  "Selamat pagi": "Good morning", "Selamat siang": "Good afternoon",
  "Selamat sore": "Good afternoon", "Selamat malam": "Good evening",
  "Tidak ada kegiatan tersisa hari ini": "No tasks left today",
  "1 kegiatan tersisa hari ini": "1 task left today",
  "{n} kegiatan tersisa hari ini": "{n} tasks left today",
  "Tema (Siang)": "Theme (Day)", "Tema (Malam)": "Theme (Night)",
  "Mode Fokus": "Focus Mode", "Buka Buku": "Open Book", "Terdekat": "Upcoming",
  "Belum ada jadwal berikutnya.": "No upcoming schedule.",
  "+ Tambah jadwal": "+ Add schedule", "Berikutnya": "Next",
  "Catatan Cepat": "Quick Note", "{n} Hari": "{n} Days", "1 Hari": "1 Day",
  "Tambah": "Add", "Memuat tanggal...": "Loading date...",
  "Otomatis (Ikut Bulan)": "Auto (Follow Month)",
  "Des–Feb": "Dec–Feb", "Mar–Mei": "Mar–May", "Jun–Agu": "Jun–Aug", "Sep–Nov": "Sep–Nov",
  "Pilih tema musim, saat ini": "Choose season, currently", "Pilihan tema musim": "Season choices",
  "Aktifkan tema terang": "Enable light theme", "Aktifkan Cozy Dark Mode": "Enable Cozy Dark Mode",
  "Aktifkan tema siang": "Enable day theme", "Aktifkan tema malam": "Enable night theme",
  "Ubah ke mode terang": "Switch to light mode", "Ubah ke Cozy Dark Mode": "Switch to Cozy Dark Mode",
  "Nyalakan tema siang": "Enable day theme", "Nyalakan tema malam": "Enable night theme",
  "Teman": "Friend", "Buka kontrol Mode Fokus": "Open Focus Mode controls",
  "Pilih durasi dan nikmati waktu fokusmu.": "Choose a duration and enjoy your focus time.",
  "{n} menit": "{n} min", "Jeda": "Pause", "Lanjut": "Resume", "Mulai": "Start",
  "Buka buku Journey": "Open Journey book", "Edit catatan cepat": "Edit quick note",
  "Klik untuk menulis catatan...": "Click to write a note...",
  "{n} dari 7 hari aktif": "{n} of 7 active days", "Tutup dialog": "Close dialog",
  "Tambah kegiatan": "Add activity", "Isi judulnya dulu, ya.": "Please enter a title.",
  "Pilih jam belajar dulu, ya.": "Please select a study time.",
  "Jenis kegiatan": "Activity type", "Tugas / Checklist": "Task / Checklist",
  "Jadwal Belajar": "Study Schedule", "Judul": "Title", "Contoh: Review bab 4": "Example: Review chapter 4",
  "Jam": "Time", "Warna": "Color", "Simpan": "Save", "Kuning": "Yellow",
  "Sage": "Sage", "Peach": "Peach", "Lavender": "Lavender",
  "JOURNAL HARIAN": "DAILY JOURNAL", "Lebih Seru": "More Fun",
  "Tracker kegiatan, jadwal belajar, dan catatan cepat dalam satu buku journey yang hangat.": "Track activities, study schedules, and quick notes in one cozy journey book.",
  "Lanjut dengan Google": "Continue with Google", "atau masuk dengan email": "or sign in with email",
  "atau": "or", "Nama Panggilan": "Nickname", "(opsional)": "(optional)", "Nama kamu": "Your name",
  "Minimal 6 karakter": "At least 6 characters", "Sembunyikan password": "Hide password",
  "Tampilkan password": "Show password", "Sebentar...": "Please wait...",
  "Daftar Akun": "Create Account", "Masuk": "Sign In", "Daftar": "Sign Up",
  "Sudah punya akun?": "Already have an account?", "Belum punya akun?": "Don't have an account?",
  "Masukkan alamat email yang valid, ya.": "Enter a valid email address.",
  "Password minimal 6 karakter, ya.": "Password must be at least 6 characters.",
  "Pratinjau Dashboard": "Dashboard Preview", "Buka Mode Fokus di Meja Belajar": "Open Focus Mode at Study Desk",
  "Fokus": "Focus", "Mood Fokus": "Focus Mood", "Coba klik!": "Try clicking!",
  "Semua selesai": "All done", "Progres kegiatan": "Activity progress",
  "Review bab 3": "Review chapter 3", "Latihan soal": "Practice questions", "Rapikan catatan": "Organize notes",
  "Matematika": "Mathematics", "Fisika": "Physics", "Bawa buku latihan untuk besok!": "Bring the workbook tomorrow!",
  "Min": "Sun", "Sen": "Mon", "Sel": "Tue", "Rab": "Wed", "Kam": "Thu", "Jum": "Fri", "Sab": "Sat",
  "Bulan sebelumnya": "Previous month", "Bulan berikutnya": "Next month", "Bulan Ini": "This Month",
  "Kalender bulanan": "Monthly calendar", "Kalender bulanan mobile": "Mobile monthly calendar",
  "Selesai": "Done", "Penting": "Important", "Belajar": "Study", "Hari besar": "Holiday",
  "Peringatan": "Commemoration", "Sembunyikan hari peringatan": "Hide commemorations",
  "Tampilkan hari peringatan": "Show commemorations", "Hari besar tanggal ini": "Holidays on this date",
  "Libur Nasional": "National Holiday", "Cuti Bersama": "Collective Leave",
  "Penanda": "Markers", "Hapus stabilo": "Clear highlight", "Senang": "Happy", "Tenang": "Calm",
  "Lelah": "Tired", "Toggle stiker bintang": "Toggle star sticker", "Stiker bintang": "Star sticker",
  "Otomatis": "Automatic", "Checklist Harian": "Daily Checklist", "Progres checklist": "Checklist progress",
  "Belum ada tugas untuk tanggal ini.": "No tasks for this date.", "Tambah tugas": "Add task",
  "Tambah tugas...": "Add task...", "Ya, hapus": "Yes, delete", "Hapus tugas": "Delete task",
  "Belum ada jadwal belajar.": "No study schedule yet.", "Edit jadwal": "Edit schedule",
  "Tambah jadwal...": "Add schedule...", "Tambah jadwal": "Add schedule",
  "Minggu sebelumnya": "Previous week", "Minggu berikutnya": "Next week", "Minggu Ini": "This Week",
  "+ Jadwal": "+ Schedule", "Edit catatan": "Edit note", "Catatan baru": "New note", "Catatan Baru": "New Note",
  "Cari catatan...": "Search notes...", "Cari catatan": "Search notes", "Semua": "All",
  "Pribadi": "Personal", "Ide": "Ideas", "Disematkan": "Pinned", "Tersimpan": "Saved",
  "Tambah catatan baru": "Add new note", "Belum ada catatan yang cocok.": "No matching notes.",
  "Isi": "Content", "Kategori": "Category", "Sematkan ke Meja Belajar": "Pin to Study Desk",
  "Judul catatan perlu diisi.": "Please enter a note title.", "Hapus": "Delete", "Batal": "Cancel",
  "Lengkapi judul, tanggal, dan jam terlebih dahulu.": "Enter a title, date, and time first.",
  "Jam selesai perlu setelah jam mulai.": "End time must be after start time.",
  "Nama sesi belajar": "Study session name", "Catatan (opsional)": "Note (optional)",
  "Rekap Mood": "Mood Summary", "Per Bulan": "By Month", "Arsip Journey": "Journey Archive",
  "Tugas selesai": "Tasks completed", "Sesi belajar": "Study sessions", "Hari ditandai": "Marked days",
  "Arsip akan terisi saat kamu mulai menulis journey.": "Your archive will fill as you write in your journey.",
  "Kembali ke Meja Belajar": "Back to Study Desk", "Tab buku Journey": "Journey book tabs",
  "Memuat buku journey": "Loading journey book", "Menyiapkan buku journey...": "Preparing your journey book...",
  "Lompat ke hari ini": "Jump to today", "Streak": "Streak",
} as const;

export type TranslationKey = keyof typeof messages;
export type TranslationValues = Record<string, string | number>;
export function translate(lang: Language, key: string, values: TranslationValues = {}): string {
  const entry = messages[key as TranslationKey];
  const text = lang === "en" && entry ? entry : key;
  return text.replace(/\{(\w+)\}/g, (match, name: string) => String(values[name] ?? match));
}
export function localeForLanguage(lang: Language) { return lang === "en" ? "en-US" : "id-ID"; }
export function remainingLabel(lang: Language, count: number) {
  return translate(lang, count === 0 ? "Tidak ada kegiatan tersisa hari ini" :
    count === 1 ? "1 kegiatan tersisa hari ini" : "{n} kegiatan tersisa hari ini", { n: count });
}
export function daysLabel(lang: Language, count: number) {
  return translate(lang, count === 1 ? "1 Hari" : "{n} Hari", { n: count });
}
export function displayNickname(lang: Language, name?: string, isDefault?: boolean) {
  return !name || (isDefault ?? name === "Teman") ? translate(lang, "Teman") : name;
}
```

## lib/seasons.ts

```ts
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
  fall: { name: "Fall", range: "Sep–Nov", symbol: "leaf" },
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
```

## lib/mock-data.ts

```ts
import type { DayMarker, DeskData } from "./types";
import { localeForLanguage, type Language } from "./i18n";

export function formatLocalDate(date: Date) {
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
}
export const localDate = formatLocalDate;
export function parseLocalDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}
export function addDays(value: string, count: number) {
  const date = parseLocalDate(value);
  date.setDate(date.getDate() + count);
  return localDate(date);
}
export function monthStart(value: string) { return value.slice(0, 7) + "-01"; }
export function shiftMonth(value: string, count: number) {
  const date = parseLocalDate(monthStart(value));
  date.setMonth(date.getMonth() + count);
  return localDate(date);
}
export function formatDate(value: string, options: Intl.DateTimeFormatOptions, lang: Language = "id") {
  return new Intl.DateTimeFormat(localeForLanguage(lang), options).format(parseLocalDate(value));
}
export const emptyMarker: DayMarker = { highlighter: "none", completedSticker: null, mood: "none" };

export function createMockData(now: Date): DeskData {
  const date = localDate(now);
  const stamp = now.toISOString();
  const first = monthStart(date);
  const mark = (highlighter: DayMarker["highlighter"], mood: DayMarker["mood"]): DayMarker => ({ highlighter, mood, completedSticker: null });
  return {
    nickname: "Teman", nicknameIsDefault: true, theme: "light",
    tasks: [
      { id: "review", title: "Review bab 3", date, done: false, createdAt: stamp },
      { id: "practice", title: "Latihan soal", date, done: false, createdAt: stamp },
      { id: "notes", title: "Rapikan catatan", date, done: false, createdAt: stamp },
    ],
    schedules: [
      { id: "math", title: "Matematika", date, startTime: "09:00", endTime: "11:00", color: "sage" },
      { id: "physics", title: "Fisika", date, startTime: "14:00", endTime: "16:00", color: "peach" },
    ],
    notes: [
      { id: "desk-note", title: "Persiapan besok", content: "Bawa buku latihan besok!", color: "yellow", category: "Belajar", pinnedToDesk: true, updatedAt: stamp, date },
      { id: "idea-note", title: "Ide belajar", content: "Coba rangkum materi dengan peta konsep.", color: "lavender", category: "Ide", pinnedToDesk: false, updatedAt: stamp, date },
      { id: "personal-note", title: "Jeda sore", content: "Sisihkan waktu untuk istirahat sejenak.", color: "peach", category: "Pribadi", pinnedToDesk: false, updatedAt: stamp, date },
    ],
    markers: {
      [first]: mark("yellow", "calm"),
      [addDays(first, 3)]: mark("peach", "happy"),
      [addDays(first, 6)]: mark("lavender", "focused"),
      [date]: mark("sage", "focused"),
    },
  };
}
```

## lib/holidays.ts

```ts
import type { TranslationKey } from "./i18n";

export type HolidayCategory = "libur_nasional" | "cuti_bersama" | "peringatan";

export type HolidayItem = {
  date: string;
  name: string;
  category: HolidayCategory;
};

// Tanggal tetap berulang setiap tahun, dalam format MM-DD.
const annualHolidays: ReadonlyArray<{ day: string; name: string; category: HolidayCategory }> = [
  { day: "01-01", name: "Tahun Baru Masehi", category: "libur_nasional" },
  { day: "05-01", name: "Hari Buruh", category: "libur_nasional" },
  { day: "06-01", name: "Hari Lahir Pancasila", category: "libur_nasional" },
  { day: "08-17", name: "Hari Kemerdekaan RI", category: "libur_nasional" },
  { day: "12-25", name: "Hari Natal", category: "libur_nasional" },
  { day: "05-02", name: "Hari Pendidikan Nasional", category: "peringatan" },
  { day: "11-25", name: "Hari Guru Nasional", category: "peringatan" },
  { day: "12-22", name: "Hari Ibu", category: "peringatan" },
];

type YearHoliday = Omit<HolidayItem, "date">;

// TODO: Isi tanggal YYYY-MM-DD setelah memeriksa SKB 3 Menteri resmi
// untuk masing-masing tahun. Tambahkan juga tahun baru di sini bila diperlukan.
// Setiap tanggal menerima beberapa entri jika hari libur bertepatan.
const yearlyHolidays: Record<number, Record<string, readonly YearHoliday[]>> = {
  2026: {
    // "2026-MM-DD": [{ name: "Nama sesuai SKB", category: "libur_nasional" }],
    // "2026-MM-DD": [{ name: "Nama sesuai SKB", category: "cuti_bersama" }],
  },
  2027: {
    // Verifikasi tanggal hari raya dan cuti bersama dari SKB resmi tahun 2027.
  },
};

export const holidayCategoryLabels: Record<HolidayCategory, TranslationKey> = {
  libur_nasional: "Libur Nasional",
  cuti_bersama: "Cuti Bersama",
  peringatan: "Peringatan",
};

function validDateKey(key: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(0);
  date.setHours(12, 0, 0, 0);
  date.setFullYear(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

export function getHolidaysForDate(dateKey: string): HolidayItem[] {
  if (!validDateKey(dateKey)) return [];
  const year = Number(dateKey.slice(0, 4));
  const fixed = annualHolidays.filter(item => item.day === dateKey.slice(5))
    .map(({ name, category }) => ({ date: dateKey, name, category }));
  const variable = (yearlyHolidays[year]?.[dateKey] ?? [])
    .map(item => ({ ...item, date: dateKey }));
  return [...fixed, ...variable];
}

export function getHolidaysForMonth(year: number, monthIndex: number): Map<string, HolidayItem[]> {
  const result = new Map<string, HolidayItem[]>();
  if (!Number.isInteger(year) || year < 1000 || year > 9999 || !Number.isInteger(monthIndex) || monthIndex < 0 || monthIndex > 11) return result;
  const prefix = String(year) + "-" + String(monthIndex + 1).padStart(2, "0") + "-";
  for (let day = 1; day <= 31; day++) {
    const key = prefix + String(day).padStart(2, "0");
    const items = getHolidaysForDate(key);
    if (items.length) result.set(key, items);
  }
  return result;
}
```

## lib/types.ts

```ts
export type Theme = "light" | "dark";
export type PastelColor = "sage" | "peach" | "lavender" | "yellow";
export type Highlighter = "none" | PastelColor;
export type Mood = "none" | "happy" | "focused" | "calm" | "tired";
export type JourneyTab = "hari-ini" | "jadwal" | "catatan" | "arsip";
export type DayMarker = { highlighter: Highlighter; completedSticker: boolean | null; mood: Mood };
export type ChecklistItem = { id: string; date: string; title: string; done: boolean; createdAt: string; color?: PastelColor };
export type JourneyTask = ChecklistItem;
export type StudySchedule = {
  id: string; date: string; title: string; startTime: string; endTime: string;
  color: PastelColor; note?: string;
};
export type NoteCategory = "Belajar" | "Pribadi" | "Ide" | "Penting";
export type JournalNote = {
  id: string; title: string; content: string; color: PastelColor; category: NoteCategory;
  pinnedToDesk: boolean; updatedAt: string; date?: string;
};
export type DeskData = {
  nickname: string; nicknameIsDefault?: boolean; theme: Theme; tasks: ChecklistItem[]; schedules: StudySchedule[];
  notes: JournalNote[]; markers: Record<string, DayMarker>;
};
export type StreakStats = { currentStreak: number; weekActiveDays: boolean[] };
export type FocusTimerState = {
  status: "idle" | "running" | "paused" | "finished";
  durationSeconds: number;
  remainingSeconds: number;
  endTime: number | null;
};
export type QuickItem = {
  kind: "task" | "schedule"; title: string; time: string; color: PastelColor;
};
```

## lib/storage.ts

```ts
import type { DeskData, FocusTimerState, PastelColor, StudySchedule, StreakStats } from "./types";
import { addDays, createMockData, formatLocalDate, parseLocalDate } from "./mock-data";

export { formatLocalDate };

const FOCUS_KEY = "aturharimu-focus-timer-v1";
const FOCUS_EVENT = "aturharimu-focus-timer-change";
let focusMemory: FocusTimerState | null = null;

export function createFocusTimer(durationSeconds = 25 * 60): FocusTimerState {
  const duration = Number.isFinite(durationSeconds) && durationSeconds >= 1 ? Math.floor(durationSeconds) : 25 * 60;
  return { status: "idle", durationSeconds: duration, remainingSeconds: duration, endTime: null };
}

export function resolveFocusTimer(state: FocusTimerState, now = Date.now()): FocusTimerState {
  if (state.status !== "running" || state.endTime === null) return state;
  const remainingSeconds = Math.max(0, Math.ceil((state.endTime - now) / 1000));
  return remainingSeconds === 0
    ? { ...state, status: "finished", remainingSeconds: 0, endTime: null }
    : { ...state, remainingSeconds };
}

export function loadFocusTimer(): FocusTimerState {
  // TODO: Sinkronisasi opsional ke backend nanti
  try {
    const raw = window.localStorage.getItem(FOCUS_KEY);
    if (!raw) return resolveFocusTimer(focusMemory ?? createFocusTimer());
    const saved = JSON.parse(raw) as Partial<FocusTimerState>;
    if (!saved || typeof saved.durationSeconds !== "number" || !Number.isFinite(saved.durationSeconds) || saved.durationSeconds < 1) return createFocusTimer();
    const initial = createFocusTimer(saved.durationSeconds);
    if (!["idle", "running", "paused", "finished"].includes(saved.status ?? "")) return initial;
    if (typeof saved.remainingSeconds !== "number" || !Number.isFinite(saved.remainingSeconds)) return initial;
    if (saved.status === "running" && (typeof saved.endTime !== "number" || !Number.isFinite(saved.endTime))) return initial;
    const state: FocusTimerState = {
      status: saved.status!, durationSeconds: initial.durationSeconds,
      remainingSeconds: saved.status === "idle" ? initial.durationSeconds : saved.status === "finished" ? 0 :
        Math.max(0, Math.min(initial.durationSeconds, Math.ceil(saved.remainingSeconds))),
      endTime: saved.status === "running" ? saved.endTime! : null,
    };
    const resolved = resolveFocusTimer(state);
    if (state.status === "running" && resolved.status === "finished") {
      focusMemory = resolved;
      try { window.localStorage.setItem(FOCUS_KEY, JSON.stringify(resolved)); } catch { /* Keep the in-memory copy. */ }
    }
    return resolved;
  } catch {
    return resolveFocusTimer(focusMemory ?? createFocusTimer());
  }
}

export function saveFocusTimer(state: FocusTimerState) {
  // TODO: Sinkronisasi opsional ke backend nanti
  focusMemory = state;
  try { window.localStorage.setItem(FOCUS_KEY, JSON.stringify(state)); } catch { /* Keep the in-memory copy. */ }
  window.dispatchEvent(new Event(FOCUS_EVENT));
}

export function subscribeFocusTimer(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === FOCUS_KEY || event.key === null) {
      if (event.newValue === null) focusMemory = null;
      listener();
    }
  };
  window.addEventListener(FOCUS_EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(FOCUS_EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function getStreakStats(data: Pick<DeskData, "tasks" | "markers">, now: Date = new Date()): StreakStats {
  const completedDates = new Set(data.tasks.filter(task => task.done).map(task => task.date));
  function isActive(date: string) {
    const override = data.markers[date]?.completedSticker;
    return typeof override === "boolean" ? override : completedDates.has(date);
  }
  const today = formatLocalDate(now);
  let cursor = isActive(today) ? today : addDays(today, -1);
  let currentStreak = 0;
  while (isActive(cursor)) {
    currentStreak++;
    cursor = addDays(cursor, -1);
  }
  const monday = addDays(today, -((parseLocalDate(today).getDay() + 6) % 7));
  const weekActiveDays = Array.from({ length: 7 }, (_, index) => isActive(addDays(monday, index)));
  return { currentStreak, weekActiveDays };
}

const STORAGE_KEY = "aturharimu-desk-v1";
const CHANGE_EVENT = "aturharimu-desk-change";
let memory: DeskData | null = null;

function endAfterHour(time: string) {
  const [hour, minute] = time.split(":").map(Number);
  return String(Math.min(23, hour + 1)).padStart(2, "0") + ":" + String(hour >= 23 ? 59 : minute).padStart(2, "0");
}

export function loadDeskData(now: Date): DeskData {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return memory ?? createMockData(now);
    const saved = JSON.parse(raw) as Partial<DeskData> & { note?: string; streak?: unknown; tasks?: Array<DeskData["tasks"][number]> };
    if (!saved || !Array.isArray(saved.tasks) || !Array.isArray(saved.schedules)) return memory ?? createMockData(now);
    const stamp = now.toISOString();
    const schedules = saved.schedules.map(item => {
      const legacy = item as StudySchedule & { time?: string };
      const startTime = legacy.startTime || legacy.time || "09:00";
      return { id: item.id, date: item.date, title: item.title, color: item.color as PastelColor,
        startTime, endTime: item.endTime || endAfterHour(startTime), note: item.note };
    });
    const notes = Array.isArray(saved.notes) ? saved.notes : saved.note ? [{
      id: "legacy-desk-note", title: "Catatan Cepat", content: saved.note, color: "yellow" as const,
      category: "Belajar" as const, pinnedToDesk: true, updatedAt: stamp,
    }] : [];
    return {
      nickname: saved.nickname || "Teman", nicknameIsDefault: saved.nicknameIsDefault ?? (!saved.nickname || saved.nickname === "Teman"),
      theme: saved.theme === "dark" ? "dark" : "light",
      tasks: saved.tasks.map(task => ({ ...task, createdAt: task.createdAt || stamp })),
      schedules, notes, markers: saved.markers || {},
    };
  } catch {
    return memory ?? createMockData(now);
  }
}

export function saveDeskData(data: DeskData) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  memory = data;
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* Keep the in-memory copy. */ }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function mutateDeskData(change: (data: DeskData) => DeskData) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  const next = change(loadDeskData(new Date()));
  saveDeskData(next);
  return next;
}

export function subscribeDesk(listener: () => void) {
  const onStorage = (event: StorageEvent) => { if (event.key === STORAGE_KEY || event.key === null) listener(); };
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}
```

## hooks/use-language.ts

```ts
"use client";

import { createContext, useContext } from "react";
import type { Language, TranslationKey, TranslationValues } from "@/lib/i18n";

export type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (key: TranslationKey, values?: TranslationValues) => string;
};
export const LanguageContext = createContext<LanguageContextValue | null>(null);
export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage requires LanguageProvider");
  return value;
}
```

## components/LanguageProvider.tsx

```tsx
"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { LanguageContext } from "@/hooks/use-language";
import { LANGUAGE_STORAGE_KEY, translate, type Language, type TranslationKey, type TranslationValues } from "@/lib/i18n";

function readLanguage(): Language {
  try { return localStorage.getItem(LANGUAGE_STORAGE_KEY) === "en" ? "en" : "id"; }
  catch { return "id"; }
}
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, updateLang] = useState<Language>("id");
  useEffect(() => {
    const sync = () => updateLang(readLanguage());
    sync();
    function storage(event: StorageEvent) {
      if (event.key === LANGUAGE_STORAGE_KEY || event.key === null) sync();
    }
    window.addEventListener("storage", storage);
    return () => window.removeEventListener("storage", storage);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = useCallback((next: Language) => {
    updateLang(next);
    try { localStorage.setItem(LANGUAGE_STORAGE_KEY, next); } catch { /* Storage may be unavailable. */ }
  }, []);
  const toggleLang = useCallback(() => {
    setLang(lang === "id" ? "en" : "id");
  }, [lang, setLang]);
  const value = useMemo(() => ({
    lang, setLang, toggleLang,
    t: (key: TranslationKey, values?: TranslationValues) => translate(lang, key, values),
  }), [lang, setLang, toggleLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
```

## components/language-toggle.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

export function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();
  const label = lang === "id" ? "Ganti ke bahasa Inggris" : "Switch to Indonesian";
  return <button type="button" className="language-toggle" onClick={toggleLang}
    aria-label={label} title={label}>{lang.toUpperCase()}</button>;
}
```

## components/auth-form.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { loadDeskData, saveDeskData } from "@/lib/storage";
import type { TranslationKey } from "@/lib/i18n";

type Errors = { email?: TranslationKey; password?: TranslationKey };

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M43.6 24.5c0-1.5-.1-2.8-.4-4.2H24v8h11.1a9.5 9.5 0 0 1-4.1 6.2v5.2h6.6c3.9-3.6 6-8.8 6-15.2Z" />
      <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.6-5l-6.6-5.2c-1.8 1.2-4.1 2-7 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20.5 20.5 0 0 0 24 44Z" />
      <path fill="#FBBC05" d="M12.6 27.4a12.4 12.4 0 0 1 0-7.8v-5.3H5.8a20.1 20.1 0 0 0 0 18.4l6.8-5.3Z" />
      <path fill="#EA4335" d="M24 11.2c3 0 5.6 1 7.7 3l5.8-5.8A19.5 19.5 0 0 0 24 3C16 3 9.1 7.6 5.8 14.3l6.8 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z" />
    </svg>
  );
}

export function AuthForm() {
  const { t } = useLanguage();
  const router = useRouter();
  const [register, setRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  function enterDashboard() {
    setLoading(true);
    window.setTimeout(() => router.push("/dashboard"), 650);
  }

  function login() {
    // TODO: Supabase Auth
    enterDashboard();
  }

  function registerAccount() {
    // TODO: Supabase Auth
    const data = loadDeskData(new Date());
    saveDeskData({ ...data, nickname: name.trim() || "Teman", nicknameIsDefault: !name.trim() });
    enterDashboard();
  }

  function signInWithGoogle() {
    // TODO: Supabase Auth
    enterDashboard();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Masukkan alamat email yang valid, ya.";
    }
    if (password.length < 6) nextErrors.password = "Password minimal 6 karakter, ya.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    if (register) registerAccount();
    else login();
  }

  function toggleMode() {
    setRegister(!register);
    setErrors({});
    setVisible(false);
  }

  return (
    <div className="auth-controls">
      <button className="google-button" type="button" onClick={signInWithGoogle} disabled={loading}>
        <GoogleIcon /> {t("Lanjut dengan Google")}
      </button>
      <div className="divider"><span className="desktop-divider">{t("atau masuk dengan email")}</span><span className="mobile-divider">{t("atau")}</span></div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-fields" key={register ? "register" : "login"}>
          {register && (
            <div className="field">
              <label htmlFor="nickname">{t("Nama Panggilan")} <span className="optional">{t("(opsional)")}</span></label>
              <input id="nickname" autoComplete="nickname" value={name} onChange={e => setName(e.target.value)} placeholder={t("Nama kamu")} />
            </div>
          )}
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nama@email.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
            {errors.email && <p className="field-error" id="email-error" role="alert">{t(errors.email)}</p>}
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <div className="password-wrap">
              <input id="password" type={visible ? "text" : "password"} autoComplete={register ? "new-password" : "current-password"} value={password} onChange={e => setPassword(e.target.value)} placeholder={t("Minimal 6 karakter")} aria-invalid={!!errors.password} aria-describedby={errors.password ? "password-error" : undefined} />
              <button type="button" className="eye-button" onClick={() => setVisible(!visible)} aria-label={visible ? t("Sembunyikan password") : t("Tampilkan password")} aria-pressed={visible}>
                {visible ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
            {errors.password && <p className="field-error" id="password-error" role="alert">{t(errors.password)}</p>}
          </div>
        </div>
        <button type="submit" className="primary-button" disabled={loading}>
          {loading ? <><LoaderCircle className="spin" size={19} /> {t("Sebentar...")}</> : register ? t("Daftar Akun") : t("Masuk")}
        </button>
      </form>
      <p className="mode-switch">{register ? t("Sudah punya akun?") : t("Belum punya akun?")}{" "}
        <button type="button" onClick={toggleMode} disabled={loading}>{register ? t("Masuk") : t("Daftar")}</button>
      </p>
    </div>
  );
}
```

## components/auth-journal-shell.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useEffect, useState, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { SeasonPicker } from "./season-picker";
import { LanguageToggle } from "./language-toggle";

export function AuthJournalShell({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === "dark"); }, []);
  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
  }
  return (
    <main className="auth-shell journal-auth" data-theme={dark ? "dark" : "light"}>
      <div className="auth-atmosphere" aria-hidden="true">
        <i className="auth-glow glow-sage" /><i className="auth-glow glow-peach" /><i className="auth-glow glow-lavender" />
        <svg className="auth-doodle doodle-left" viewBox="0 0 110 80" fill="none"><path d="M8 61c21-3 19-34 41-34 17 0 17 22 34 17 10-3 13-15 18-26M92 20l10-4 1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <svg className="auth-doodle doodle-right" viewBox="0 0 80 70" fill="none"><path d="m38 9 4 13 13 4-13 4-4 13-4-13-13-4 13-4 4-13Zm23 33 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
      </div>
      <SeasonPicker compact className="auth-season-picker" />
      <div className="auth-language-toggle"><LanguageToggle /></div>
      <button type="button" className="auth-theme-toggle" aria-label={dark ? t("Aktifkan tema terang") : t("Aktifkan Cozy Dark Mode")} aria-pressed={dark} onClick={toggleTheme}>
        {dark ? <Sun size={19} /> : <Moon size={19} />}
      </button>
      {children}
    </main>
  );
}
```

## components/dashboard-preview.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { Coffee, Flame, NotebookText, Pin, Sparkles, Star } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { daysLabel } from "@/lib/i18n";

const tasks = ["Review bab 3", "Latihan soal", "Rapikan catatan"] as const;

export function DashboardPreview() {
  const { t, lang } = useLanguage();
  const [checked, setChecked] = useState([true, false, false]);
  const [interacted, setInteracted] = useState(false);
  const progress = Math.round(checked.filter(Boolean).length / tasks.length * 100);
  const complete = progress === 100;
  const streak = complete ? 6 : 5;

  return (
    <section className="preview-frame" aria-label={t("Pratinjau Dashboard")}>
      <span className="preview-tape" aria-hidden="true" />
      <Link href="/dashboard" className="preview-float float-focus" aria-label={t("Buka Mode Fokus di Meja Belajar")}><Coffee size={15} aria-hidden="true" /> {t("Fokus")} 25:00</Link>
      <div className="preview-float float-mood" aria-hidden="true"><Star size={14} /> {t("Mood Fokus")}</div>
      <div className="preview-heading"><span className="preview-dot" /> {t("Pratinjau Dashboard")} <Sparkles size={18} aria-hidden="true" /></div>
      <div className="bento-grid">
        <article className="preview-card today-card">
          <div className="preview-card-heading"><h2>{t("Hari Ini")}</h2>{!interacted && <span className="preview-hint">{t("Coba klik!")}</span>}
            {complete && <Sparkles className="preview-complete" size={18} aria-label={t("Semua selesai")} />}</div>
          <div className="progress-row">
            <div className="progress-track" role="progressbar" aria-label={t("Progres kegiatan")} aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span>{progress}%</span>
          </div>
          <div className="task-list">
            {tasks.map((task, index) => (
              <label className="task" key={task}>
                <input type="checkbox" checked={checked[index]} onChange={() => { setInteracted(true); setChecked(old => old.map((value, i) => i === index ? !value : value)); }} />
                <span>{t(task)}</span>
              </label>
            ))}
          </div>
        </article>
        <article className="preview-card schedule-card">
          <h2>{t("Jadwal Belajar")}</h2>
          <div className="schedule-slot sage-slot"><small>09:00 - 11:00</small><strong>{t("Matematika")}</strong></div>
          <div className="schedule-slot peach-slot"><small>14:00 - 16:00</small><strong>{t("Fisika")}</strong></div>
        </article>
        <article className="preview-card note-card">
          <h2><NotebookText size={18} aria-hidden="true" /> {t("Catatan Cepat")}</h2>
          <div className="sticky-note"><Pin className="note-pin" size={17} aria-hidden="true" /><p>{t("Bawa buku latihan untuk besok!")}</p></div>
        </article>
        <article className="preview-card streak-card">
          <h2>{t("Streak")}</h2>
          <div className="streak-value"><span className="flame-icon"><Flame size={32} fill="currentColor" aria-hidden="true" /></span><strong>{daysLabel(lang, streak)}</strong></div>
          <div className="streak-days" aria-label={t("{n} dari 7 hari aktif", { n: streak })}>
            {(["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"] as const).map((day, index) => (
              <span className={index < streak ? "streak-day active" : "streak-day"} key={day} aria-hidden="true">
                <i /><small>{t(day)}</small>
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
```

## components/season-picker.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useEffect, useRef, useState } from "react";
import { Check, Leaf, Snowflake, Sun, Flower2, Palette } from "lucide-react";
import { useSeason } from "@/hooks/use-season";
import { SEASONS, seasonLabel, type SeasonId, type SeasonPreference } from "@/lib/seasons";

const icons = { winter: Snowflake, spring: Flower2, summer: Sun, fall: Leaf };
const choices: SeasonPreference[] = ["auto", "winter", "spring", "summer", "fall"];

export function SeasonPicker({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  const { t, lang } = useLanguage();
  const { season, preference, setPreference } = useSeason();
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
        return <button key={choice} type="button" aria-pressed={preference === choice} onClick={() => {
          setPreference(choice); setOpen(false); trigger.current?.focus();
        }}><ChoiceIcon size={16} aria-hidden="true" /><span>{choice === "auto" ? t("Otomatis (Ikut Bulan)") : SEASONS[choice].name}</span>
          {preference === choice && <Check size={15} aria-hidden="true" />}</button>;
      })}
    </div>}
  </div>;
}
```

## components/dashboard/desk-dialog.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export function DeskDialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    return () => {
      dialog?.close();
      previous?.focus();
    };
  }, []);

  return (
    <dialog ref={ref} className="desk-dialog" onCancel={event => { event.preventDefault(); closeRef.current(); }}
      onClick={event => { if (event.target === event.currentTarget) closeRef.current(); }} aria-label={title}>
      <div className="dialog-content">
        <div className="dialog-heading"><h2>{title}</h2><button className="icon-button" type="button" onClick={onClose} aria-label={t("Tutup dialog")}><X size={19} /></button></div>
        {children}
      </div>
    </dialog>
  );
}
```

## components/dashboard/desk-header.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import Link from "next/link";
import { LogOut, Moon, Sun } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import type { Theme } from "@/lib/types";
import { LanguageToggle } from "@/components/language-toggle";
import { displayNickname } from "@/lib/i18n";

export function DeskHeader({ nickname, nicknameIsDefault, theme, onToggleTheme }: {
  nickname: string;
  nicknameIsDefault?: boolean;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const { t, lang } = useLanguage();
  const displayName = displayNickname(lang, nickname, nicknameIsDefault);
  return (
    <header className="desk-header">
      <div className="desk-header-inner">
        <Link href="/dashboard" className="brand-link"><BrandLogo /></Link>
        <div className="desk-header-actions">
          <LanguageToggle />
          <span className="avatar" aria-hidden="true">{displayName.charAt(0).toUpperCase()}</span>
          <span className="header-name">{displayName}</span>
          <button className="icon-button theme-header-button" type="button" onClick={onToggleTheme} aria-label={theme === "dark" ? t("Aktifkan tema siang") : t("Aktifkan tema malam")}>
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link className="exit-button" href="/" aria-label={t("Keluar")}><LogOut size={17} /><span>{t("Keluar")}</span></Link>
        </div>
      </div>
    </header>
  );
}
```

## components/dashboard/desk-lamp-toggle.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import type { Theme } from "@/lib/types";

export function DeskLampToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const { t } = useLanguage();
  return (
    <button className="lamp-control desk-art-button" type="button" onClick={onToggle} title={theme === "dark" ? t("Ubah ke mode terang") : t("Ubah ke Cozy Dark Mode")} aria-label={theme === "dark" ? t("Nyalakan tema siang") : t("Nyalakan tema malam")}>
      <svg className="lamp-art" viewBox="0 0 180 145" aria-hidden="true">
        <defs>
          <linearGradient id="lamp-light" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffe6a0" stopOpacity=".85" />
            <stop offset="1" stopColor="#ffe6a0" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="desk-lamp-pool">
            <stop className="lamp-glow-stop" stopOpacity=".65" />
            <stop offset="1" className="lamp-glow-stop" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path className="lamp-beam" d="M108 48 170 111 95 83 88 57Z" fill="url(#lamp-light)" />
        <ellipse className="lamp-pool" cx="133" cy="100" rx="42" ry="17" fill="url(#desk-lamp-pool)" />
        <ellipse className="desk-contact" cx="53" cy="132" rx="38" ry="5" />
        <g stroke="#756c5e" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <path d="M47 122 29 77 66 36" fill="none" strokeWidth="8" />
          <path d="M47 122 29 77 66 36" fill="none" stroke="#c8bfab" strokeWidth="4" />
          <circle cx="29" cy="77" r="6" fill="#d7ceba" />
          <circle cx="66" cy="36" r="6" fill="#d7ceba" />
          <path d="M65 31 Q76 21 89 34 L111 56 Q102 69 83 73 L63 43 Q59 37 65 31Z" fill="#c7bda7" />
          <path d="M83 73 Q97 51 111 56 Q109 68 83 73Z" fill="#f6d995" />
          <path d="M31 121 Q53 115 71 121 L78 129 H25Z" fill="#b7ad98" />
        </g>
      </svg>
      <span className="art-pill">{t(theme === "dark" ? "Tema (Malam)" : "Tema (Siang)")}</span>
    </button>
  );
}
```

## components/dashboard/focus-coffee-timer.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { formatFocusTime, useFocusTimer } from "@/hooks/use-focus-timer";
import { CoffeeArt } from "./coffee-art";
import { DeskDialog } from "./desk-dialog";

export function FocusCoffeeTimer() {
  const { t } = useLanguage();
  const timer = useFocusTimer();
  const [open, setOpen] = useState(false);
  const running = timer.status === "running";
  const display = formatFocusTime(timer.remainingSeconds);

  return (
    <div className="coffee-control">
      <button className="coffee-trigger desk-art-button" type="button" onClick={() => setOpen(true)} aria-label={t("Buka kontrol Mode Fokus")}>
        <CoffeeArt running={running} />
        <span className="coffee-label"><span className="art-pill">{display}</span><strong>{t("Mode Fokus")}</strong></span>
      </button>
      {open && <DeskDialog title={t("Mode Fokus")} onClose={() => setOpen(false)}>
        <p className="dialog-description">{t("Pilih durasi dan nikmati waktu fokusmu.")}</p>
        <div className="duration-options">
          {[25, 15, 5].map(duration => <button type="button" className="choice-button" aria-pressed={timer.durationSeconds === duration * 60} onClick={() => timer.setDuration(duration * 60)} key={duration}>{t("{n} menit", { n: duration })}</button>)}
        </div>
        <div className="timer-display" aria-live="off">{display}</div>
        <div className="dialog-actions">
          <button className="desk-primary" type="button" onClick={running ? timer.pause : timer.status === "paused" ? timer.resume : timer.start}>
            {running ? <Pause size={17} /> : <Play size={17} />} {running ? t("Jeda") : timer.status === "paused" ? t("Lanjut") : t("Mulai")}
          </button>
          <button className="choice-button" type="button" onClick={() => timer.reset()}><RotateCcw size={17} /> Reset</button>
        </div>
      </DeskDialog>}
    </div>
  );
}
```

## components/dashboard/journey-book-cover.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";

export function JourneyBookCover({ year }: { year: number | null }) {
  const { t } = useLanguage();
  const router = useRouter();
  const [opening, setOpening] = useState(false);
  const timeout = useRef<number | null>(null);

  useEffect(() => () => { if (timeout.current !== null) window.clearTimeout(timeout.current); }, []);

  function openBook() {
    if (opening) return;
    setOpening(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timeout.current = window.setTimeout(() => router.push("/journey"), reduced ? 0 : 520);
  }

  return (
    <div className={"book-area" + (opening ? " book-opening" : "")}>
      <button className="book-illustration" type="button" onClick={openBook} aria-label={t("Buka buku Journey")}>
        <span className="book-ribbon" />
        <span className="book-pages" />
        <span className="book-cover">
          <span className="book-spine" />
          <span className="book-stars"><Sparkles size={22} fill="#f5d995" /><Sparkles size={13} fill="#f5d995" /></span>
          <span className="book-patch">Journey<br />{year ?? "····"}</span>
          <span className="book-elastic" />
        </span>
      </button>
      <button className="desk-primary book-open-button" type="button" onClick={openBook}>{t("Buka Buku")} <ArrowRight size={17} /></button>
      <svg className="desk-pencil" viewBox="0 0 100 26" aria-hidden="true">
        <path className="pencil-body" d="M16 7H85V19H16L3 13Z" />
        <path className="pencil-wood" d="M16 7 3 13 16 19Z" />
        <path className="pencil-tip" d="M3 13 8 10.5V15.5Z" />
        <path className="pencil-eraser" d="M85 7H93Q98 7 98 13T93 19H85Z" />
        <path className="pencil-line" d="M18 11H82M83 7V19" />
      </svg>
    </div>
  );
}
```

## components/dashboard/learning-desk.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useState } from "react";
import { Plus, Sparkles } from "lucide-react";
import { useDesk } from "@/lib/use-desk";
import { localDate } from "@/lib/mock-data";
import type { QuickItem } from "@/lib/types";
import { addTask, newId, saveSchedule, updateDeskNote } from "@/lib/journal-actions";
import { DeskHeader } from "./desk-header";
import { DeskLampToggle } from "./desk-lamp-toggle";
import { FocusCoffeeTimer } from "./focus-coffee-timer";
import { JourneyBookCover } from "./journey-book-cover";
import { NearestScheduleCard } from "./nearest-schedule-card";
import { QuickStickyNote } from "./quick-sticky-note";
import { StreakCard } from "./streak-card";
import { QuickAddModal } from "./quick-add-modal";
import { useSeason } from "@/hooks/use-season";
import { SeasonalDecor } from "@/components/SeasonalDecor";
import { SeasonPicker } from "@/components/season-picker";
import { localeForLanguage, remainingLabel, type TranslationKey } from "@/lib/i18n";

function greeting(hour: number): TranslationKey {
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}

export function LearningDesk() {
  const { t, lang } = useLanguage();
  const { season } = useSeason();
  const { data, now, updateData, streakStats } = useDesk();
  const [adding, setAdding] = useState<QuickItem["kind"] | null>(null);
  const theme = data?.theme ?? "light";
  const today = now ? localDate(now) : "";
  const remaining = data?.tasks.filter(task => task.date === today && !task.done).length ?? 0;
  const dateLabel = now ? new Intl.DateTimeFormat(localeForLanguage(lang), { weekday: "long", day: "numeric", month: "short", year: "numeric" }).format(now) : "";

  function toggleTheme() {
    updateData({ theme: theme === "light" ? "dark" : "light" });
  }

  function addItem(item: QuickItem) {
    if (!data || !now) return;
    const id = newId();
    const date = localDate(now);
    if (item.kind === "task") {
      addTask(date, item.title);
    } else {
      const [hour, minute] = item.time.split(":").map(Number);
      const endTime = String(Math.min(23, hour + 1)).padStart(2, "0") + ":" + String(hour >= 23 ? 59 : minute).padStart(2, "0");
      saveSchedule({ id, title: item.title, date, startTime: item.time, endTime, color: item.color });
    }
    setAdding(null);
  }

  return (
    <div className="desk-root learning-desk" data-theme={theme}>
      <div className="desk-atmosphere" aria-hidden="true"><span /><span /></div>
      <DeskHeader nickname={data?.nickname || "Teman"} nicknameIsDefault={data?.nicknameIsDefault} theme={theme} onToggleTheme={toggleTheme} />
      <main className="desk-main">
        <section className="desk-welcome">
          <h1><span className="season-greeting">{now ? t(greeting(now.getHours())) : t("Meja Belajar")}</span> <Sparkles size={25} aria-hidden="true" /></h1>
          <p>{dateLabel || t("Memuat tanggal...")} {now && <> · {remainingLabel(lang, remaining)}</>}</p>
        </section>
        <div className="desk-frame">
        <SeasonalDecor season={season} variant="desk" />
        <section className="desk-surface" aria-label={t("Meja Belajar")}>
          <div className="desk-title-row"><h2 className="desk-surface-title">{t("Meja Belajar")}</h2><SeasonPicker /></div>
          <div className="desk-grid">
            <DeskLampToggle theme={theme} onToggle={toggleTheme} />
            <FocusCoffeeTimer />
            <JourneyBookCover year={now?.getFullYear() ?? null} />
            <NearestScheduleCard schedules={data?.schedules ?? []} now={now} onAdd={() => setAdding("schedule")} />
            <QuickStickyNote note={data?.notes.find(note => note.pinnedToDesk)?.content ?? ""} onChange={updateDeskNote} />
            <StreakCard streak={streakStats.currentStreak} weekActiveDays={streakStats.weekActiveDays} />
          </div>
        </section>
        </div>
        <div className="desk-add-wrap">
          <button className="desk-add-button" type="button" onClick={() => setAdding("task")} disabled={!data}><Plus size={18} /> {t("Tambah")}</button>
        </div>
      </main>
      {adding && <QuickAddModal initialKind={adding} onClose={() => setAdding(null)} onAdd={addItem} />}
    </div>
  );
}
```

## components/dashboard/nearest-schedule-card.tsx

```tsx
import { useLanguage } from "@/hooks/use-language";
import { CalendarDays, Clock3 } from "lucide-react";
import { localDate } from "@/lib/mock-data";
import type { StudySchedule } from "@/lib/types";

export function NearestScheduleCard({ schedules, now, onAdd }: { schedules: StudySchedule[]; now: Date | null; onAdd: () => void }) {
  const { t } = useLanguage();
  const today = now ? localDate(now) : "";
  const time = now ? String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0") : "";
  const upcoming = now ? [...schedules]
    .filter(item => item.date > today || (item.date === today && item.startTime >= time))
    .sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime))[0] : undefined;
  const next = upcoming;

  return (
    <article className="desk-card nearest-card">
      <h2><Clock3 size={17} /> {t("Terdekat")}</h2>
      {next ? <>
        <strong className="schedule-time">{next.startTime}</strong>
        <p>{next.title}</p>
        <span className={"nearest-badge schedule-color-" + next.color}>{next.date === today ? t("Terdekat") : t("Berikutnya")}</span>
      </> : <div className="schedule-empty"><p className="card-muted"><CalendarDays size={15} aria-hidden="true" /> {t("Belum ada jadwal berikutnya.")}</p>
        <button type="button" className="text-action" onClick={onAdd}>{t("+ Tambah jadwal")}</button></div>}
    </article>
  );
}
```

## components/dashboard/quick-add-modal.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useState, type FormEvent } from "react";
import type { PastelColor, QuickItem } from "@/lib/types";
import { DeskDialog } from "./desk-dialog";
import type { TranslationKey } from "@/lib/i18n";

export function QuickAddModal({ onClose, onAdd, initialKind = "task" }: { onClose: () => void; onAdd: (item: QuickItem) => void; initialKind?: QuickItem["kind"] }) {
  const { t } = useLanguage();
  const [kind, setKind] = useState<QuickItem["kind"]>(initialKind);
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("09:00");
  const [color, setColor] = useState<PastelColor>("sage");
  const [error, setError] = useState<TranslationKey | "">("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) { setError("Isi judulnya dulu, ya."); return; }
    if (kind === "schedule" && !time) { setError("Pilih jam belajar dulu, ya."); return; }
    onAdd({ kind, title: title.trim(), time, color });
  }

  return (
    <DeskDialog title={t("Tambah kegiatan")} onClose={onClose}>
      <form className="quick-form" onSubmit={submit}>
        <div className="duration-options" aria-label={t("Jenis kegiatan")}>
          <button type="button" className="choice-button" aria-pressed={kind === "task"} onClick={() => setKind("task")}>{t("Tugas / Checklist")}</button>
          <button type="button" className="choice-button" aria-pressed={kind === "schedule"} onClick={() => setKind("schedule")}>{t("Jadwal Belajar")}</button>
        </div>
        <label>{t("Judul")}<input value={title} onChange={event => { setTitle(event.target.value); setError(""); }} maxLength={80} placeholder={t("Contoh: Review bab 4")} /></label>
        {kind === "schedule" && <label>{t("Jam")}<input type="time" value={time} onChange={event => setTime(event.target.value)} /></label>}
        <fieldset className="color-options">
          <legend>{t("Warna")}</legend>
          {([["sage", "Sage"], ["peach", "Peach"], ["lavender", "Lavender"]] as const).map(([value, label]) => (
            <button type="button" key={value} className={"color-choice color-" + value} aria-pressed={color === value} onClick={() => setColor(value)}>{t(label)}</button>
          ))}
        </fieldset>
        {error && <p className="field-error" role="alert">{t(error)}</p>}
        <button className="desk-primary" type="submit">{t("Simpan")}</button>
      </form>
    </DeskDialog>
  );
}
```

## components/dashboard/quick-sticky-note.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useState } from "react";
import { NotebookText, Pin } from "lucide-react";

export function QuickStickyNote({ note, onChange }: { note: string; onChange: (note: string) => void }) {
  const { t } = useLanguage();
  const [editing, setEditing] = useState(false);
  return (
    <article className="desk-note">
      <Pin className="desk-note-pin" size={19} aria-hidden="true" />
      <h2><NotebookText size={16} /> {t("Catatan Cepat")}</h2>
      {editing
        ? <textarea autoFocus aria-label={t("Edit catatan cepat")} value={note} maxLength={3000} onChange={event => onChange(event.target.value)} onBlur={() => setEditing(false)} />
        : <button type="button" className="note-edit-button" onClick={() => setEditing(true)} aria-label={t("Edit catatan cepat")}>{note || t("Klik untuk menulis catatan...")}</button>}
    </article>
  );
}
```

## components/dashboard/streak-card.tsx

```tsx
import { useLanguage } from "@/hooks/use-language";
import { Flame } from "lucide-react";
import type { StreakStats } from "@/lib/types";
import { daysLabel } from "@/lib/i18n";

export function StreakCard({ streak, weekActiveDays }: { streak: number; weekActiveDays: StreakStats["weekActiveDays"] }) {
  const { t, lang } = useLanguage();
  return (
    <article className="desk-card desk-streak">
      <h2><span className={"desk-flame" + (streak > 0 ? " flame-active" : "")}><Flame size={18} fill="currentColor" /></span><span className="streak-heading"><span>{t("Streak")}</span><strong>{daysLabel(lang, streak)}</strong></span></h2>
      <div className="streak-days" aria-label={t("{n} dari 7 hari aktif", { n: weekActiveDays.filter(Boolean).length })}>
        {(["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"] as const).map((day, index) => (
          <span key={day} className={"streak-day" + (weekActiveDays[index] ? " active" : "")} aria-hidden="true"><i /><small>{t(day)}</small></span>
        ))}
      </div>
    </article>
  );
}
```

## components/journey/archive-summary-tab.tsx

```tsx
import { useLanguage } from "@/hooks/use-language";
import { BookOpen, CheckCircle2, Highlighter, Smile } from "lucide-react";
import { formatDate, monthStart } from "@/lib/mock-data";
import type { DeskData, Mood } from "@/lib/types";
import type { TranslationKey } from "@/lib/i18n";

export function ArchiveSummaryTab({ data, onMonth }: { data: DeskData; onMonth: (date: string) => void }) {
  const { t, lang } = useLanguage();
  const dates = [...data.tasks.map(item => item.date), ...data.schedules.map(item => item.date),
    ...data.notes.flatMap(item => item.date ? [item.date] : []), ...Object.keys(data.markers)];
  const months = [...new Set(dates.map(monthStart))].sort().reverse();
  const moods: { value: Mood; label: TranslationKey }[] = [
    { value: "happy", label: "Senang" }, { value: "focused", label: "Fokus" },
    { value: "calm", label: "Tenang" }, { value: "tired", label: "Lelah" },
  ];
  const totalMood = Object.values(data.markers).filter(marker => marker.mood !== "none").length;
  const stats: { title: TranslationKey; value: number; icon: typeof BookOpen }[] = [
    { title: "Tugas selesai", value: data.tasks.filter(item => item.done).length, icon: CheckCircle2 },
    { title: "Sesi belajar", value: data.schedules.length, icon: BookOpen },
    { title: "Hari ditandai", value: Object.values(data.markers).filter(item => item.highlighter !== "none").length, icon: Highlighter },
  ];
  return (
    <section className="journey-board">
      <h2>{t("Arsip Journey")}</h2>
      <div className="archive-stats">{stats.map(({ title, value, icon: Icon }) => <article key={title}><Icon size={20} /><strong>{value}</strong><span>{t(title)}</span></article>)}</div>
      <div className="archive-panels">
        <section className="archive-panel">
          <h3 className="archive-heading"><Smile size={17} /> {t("Rekap Mood")}</h3>
          <div className="mood-summary">{moods.map(({ value, label }) => {
            const count = Object.values(data.markers).filter(item => item.mood === value).length;
            const percent = totalMood ? Math.round(count / totalMood * 100) : 0;
            return <div key={value}><span>{t(label)}</span><i><b className={value} style={{ width: percent + "%" }} /></i><small>{percent}%</small></div>;
          })}</div>
        </section>
        <section className="archive-panel">
          <h3 className="archive-heading">{t("Per Bulan")}</h3>
          <div className="archive-months">{months.map(month => <button type="button" className="journey-pill" key={month} onClick={() => onMonth(month)}>
            {formatDate(month, { month: "long", year: "numeric" }, lang)}</button>)}</div>
          {!months.length && <p className="journey-muted">{t("Arsip akan terisi saat kamu mulai menulis journey.")}</p>}
        </section>
      </div>
    </section>
  );
}
```

## components/journey/daily-checklist.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { addTask, deleteTask, toggleTask } from "@/lib/journal-actions";
import type { ChecklistItem } from "@/lib/types";

export function DailyChecklist({ date, tasks }: { date: string; tasks: ChecklistItem[] }) {
  const { t } = useLanguage();
  const [title, setTitle] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);
  const items = tasks.filter(task => task.date === date);
  const percent = items.length ? Math.round(items.filter(task => task.done).length / items.length * 100) : 0;
  function submit(event: FormEvent) {
    event.preventDefault();
    if (title.trim()) { addTask(date, title); setTitle(""); }
  }
  return (
    <section className="journey-section">
      <h3>{t("Checklist Harian")}</h3>
      <div className="journey-progress"><div role="progressbar" aria-label={t("Progres checklist")} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><i style={{ width: percent + "%" }} /></div><strong>{percent}%</strong></div>
      <div className="checklist-items">
        {!items.length && <p className="journey-muted">{t("Belum ada tugas untuk tanggal ini.")}</p>}
        {items.map(task => <div className="checklist-row" key={task.id}>
          <label className={task.done ? "done" : ""}><input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} /><span>{task.title}</span></label>
          {deleting === task.id ? <button className="text-action" type="button" onClick={() => { deleteTask(task.id); setDeleting(null); }}>{t("Ya, hapus")}</button>
            : <button className="row-action" type="button" aria-label={t("Hapus tugas") + " " + task.title} onClick={() => setDeleting(task.id)}><Trash2 size={14} /></button>}
        </div>)}
      </div>
      <form className="inline-add" onSubmit={submit}><Plus size={15} /><input aria-label={t("Tambah tugas")} placeholder={t("Tambah tugas...")} value={title} maxLength={100} onChange={event => setTitle(event.target.value)} /></form>
    </section>
  );
}
```

## components/journey/day-detail-panel.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { QuickStickyNote } from "@/components/dashboard/quick-sticky-note";
import { updateDeskNote } from "@/lib/journal-actions";
import { emptyMarker, formatDate } from "@/lib/mock-data";
import type { DeskData } from "@/lib/types";
import { DayMarkerBar } from "./day-marker-bar";
import { dayComplete, HolidayVisibilityToggle } from "./journey-calendar";
import { getHolidaysForDate, holidayCategoryLabels } from "@/lib/holidays";
import { useHolidayPreferences } from "./holiday-preferences";
import { CalendarDays } from "lucide-react";
import { DailyChecklist } from "./daily-checklist";
import { ScheduleList } from "./schedule-list";
import { daysLabel } from "@/lib/i18n";

export function DayDetailPanel({ date, data, streak }: { date: string; data: DeskData; streak: number }) {
  const { t, lang } = useLanguage();
  const marker = data.markers[date] ?? emptyMarker;
  const { showCommemorations } = useHolidayPreferences();
  const holidays = getHolidaysForDate(date).filter(item => showCommemorations || item.category !== "peringatan");
  return (
    <div className="day-detail">
      <div className="detail-heading">
        <h2>{formatDate(date, { weekday: "long", day: "numeric", month: "short" }, lang)}</h2>
        <span className="journey-streak-badge">🔥 Streak {daysLabel(lang, streak)}</span>
      </div>
      {holidays.length > 0 && <div className="holiday-info" aria-label={t("Hari besar tanggal ini")}>
        <CalendarDays size={16} aria-hidden="true" />
        <div>{holidays.map(item => <p key={item.category + item.name}>
          <strong>{item.name}</strong> <span>· {t(holidayCategoryLabels[item.category])}</span>
        </p>)}</div>
      </div>}
      <HolidayVisibilityToggle className="detail-holiday-toggle" />
      <DayMarkerBar date={date} marker={marker} complete={dayComplete(data, date)} />
      <DailyChecklist key={date} date={date} tasks={data.tasks} />
      <ScheduleList key={"schedule-" + date} date={date} schedules={data.schedules} />
      <QuickStickyNote note={data.notes.find(note => note.pinnedToDesk)?.content ?? ""} onChange={updateDeskNote} />
    </div>
  );
}
```

## components/journey/day-marker-bar.tsx

```tsx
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
```

## components/journey/journey-calendar.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { BookOpen, ChevronLeft, ChevronRight, Eye, EyeOff, Star } from "lucide-react";
import { addDays, emptyMarker, formatDate, localDate, monthStart, parseLocalDate, shiftMonth } from "@/lib/mock-data";
import type { DeskData, Mood } from "@/lib/types";
import { getHolidaysForDate } from "@/lib/holidays";
import { useHolidayPreferences } from "./holiday-preferences";

const weekdays = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"] as const;
export const moodClass: Record<Mood, string> = { none: "", happy: "happy", focused: "focused", calm: "calm", tired: "tired" };

export function dayComplete(data: DeskData, date: string) {
  const marker = data.markers[date] ?? emptyMarker;
  if (marker.completedSticker !== null) return marker.completedSticker;
  const tasks = data.tasks.filter(task => task.date === date);
  return tasks.length > 0 && tasks.every(task => task.done);
}

export function DayCell({ date, selected, today, data, onSelect, compact = false }: {
  date: string; selected: string; today: string; data: DeskData; onSelect: (date: string) => void; compact?: boolean;
}) {
  const { t, lang } = useLanguage();
  const marker = data.markers[date] ?? emptyMarker;
  const hasSchedule = data.schedules.some(item => item.date === date);
  const complete = dayComplete(data, date);
  const { showCommemorations } = useHolidayPreferences();
  const holidays = getHolidaysForDate(date).filter(item => showCommemorations || item.category !== "peringatan");
  const national = holidays.some(item => item.category === "libur_nasional");
  const cuti = holidays.some(item => item.category === "cuti_bersama");
  const commemoration = holidays.some(item => item.category === "peringatan");
  const holidayNames = holidays.map(item => item.name).join(", ");
  return (
    <button type="button" className={["day-cell", "highlight-" + marker.highlighter, national ? "national-holiday" : "", date === selected ? "selected" : "", date === today ? "today" : ""].join(" ")}
      title={holidayNames || undefined} aria-pressed={date === selected} aria-label={formatDate(date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }, lang) + (complete ? ", " + t("Selesai") : "") + (holidayNames ? ", " + holidayNames : "")}
      onClick={() => onSelect(date)}>
      {compact && <small>{t(weekdays[parseLocalDate(date).getDay()])}</small>}
      <span className="day-number">{parseLocalDate(date).getDate()}
        {(cuti || commemoration) && <span className="holiday-cell-dots" aria-hidden="true">
          {cuti && <i className="holiday-dot cuti" />}{commemoration && <i className="holiday-dot commemoration" />}
        </span>}
      </span>
      <span className="day-indicators" aria-hidden="true">
        {hasSchedule && <BookOpen size={11} />}
        {complete && <Star size={11} fill="currentColor" className="day-star" />}
        {marker.mood !== "none" && <i className={"mood-dot " + moodClass[marker.mood]} />}
      </span>
    </button>
  );
}

export function HolidayVisibilityToggle({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  const { showCommemorations, toggleCommemorations } = useHolidayPreferences();
  const Icon = showCommemorations ? Eye : EyeOff;
  return <button type="button" className={"holiday-visibility " + className} aria-pressed={showCommemorations}
    title={t(showCommemorations ? "Sembunyikan hari peringatan" : "Tampilkan hari peringatan")}
    onClick={toggleCommemorations}><Icon size={13} aria-hidden="true" /> {t("Peringatan")}</button>;
}

export function CalendarNavigation({ month, onMonth, onToday }: {
  month: string; onMonth: (month: string, step: -1 | 1) => void; onToday: () => void;
}) {
  const { t, lang } = useLanguage();
  const first = monthStart(month);
  return <>
    <div className="calendar-heading">
      <button className="journey-icon" type="button" onClick={() => onMonth(shiftMonth(first, -1), -1)} aria-label={t("Bulan sebelumnya")}><ChevronLeft size={18} /></button>
      <div className="calendar-title-window"><h2 className="calendar-month-title">{formatDate(first, { month: "long", year: "numeric" }, lang)}</h2></div>
      <button className="journey-icon" type="button" onClick={() => onMonth(shiftMonth(first, 1), 1)} aria-label={t("Bulan berikutnya")}><ChevronRight size={18} /></button>
    </div>
    <button className="journey-pill month-today" type="button" onClick={onToday}>{t("Bulan Ini")}</button>
  </>;
}

export function JourneyCalendar({ selected, month, today, data, onSelect, onMonth, onToday, locked = false, hideNavigation = false }: {
  selected: string; month: string; today: string; data: DeskData; onSelect: (date: string) => void;
  onMonth: (month: string, step: -1 | 1) => void; onToday?: () => void; locked?: boolean; hideNavigation?: boolean;
}) {
  const { t } = useLanguage();
  const first = monthStart(month);
  const start = parseLocalDate(first).getDay();
  const next = shiftMonth(first, 1);
  const count = parseLocalDate(addDays(next, -1)).getDate();
  return (
    <section className="journey-calendar" aria-label={t("Kalender bulanan")}>
      {!hideNavigation && <CalendarNavigation month={first} onMonth={onMonth} onToday={onToday ?? (() => onSelect(today))} />}
      <div className="calendar-content" inert={locked}>
      <div className="calendar-weekdays">{weekdays.map(day => <span key={day}>{t(day)}</span>)}</div>
      <div className="calendar-sheet-window">
      <div className="calendar-grid">
        {Array.from({ length: 42 }, (_, index) => index < start || index >= start + count
          ? <span key={index} aria-hidden="true" />
          : <DayCell key={index} date={addDays(first, index - start)} selected={selected} today={today} data={data} onSelect={onSelect} />)}
      </div>
      </div>
      <div className="calendar-legend">
        <span><Star size={14} className="day-star" fill="currentColor" /> {t("Selesai")}</span>
        <span><i className="legend-highlight" /> {t("Penting")}</span>
        <span><BookOpen size={14} /> {t("Belajar")}</span>
        <span><i className="mood-dot happy" /> Mood</span>
        <span><i className="holiday-legend-dot" /> {t("Hari besar")}</span>
        <HolidayVisibilityToggle />
      </div>
      </div>
    </section>
  );
}

export function WeekStrip({ selected, today, data, onSelect }: {
  selected: string; today: string; data: DeskData; onSelect: (date: string) => void;
}) {
  const start = addDays(selected, -parseLocalDate(selected).getDay());
  return (
    <div className="week-strip">
      {Array.from({ length: 7 }, (_, i) => {
        const date = addDays(start, i);
        return <DayCell key={date} date={date} selected={selected} today={today} data={data} onSelect={onSelect} compact />;
      })}
    </div>
  );
}
```

## components/journey/journey-shell.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, BookOpen, NotebookPen, Archive, Moon, Sun } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useDesk } from "@/lib/use-desk";
import { formatDate, localDate, monthStart, shiftMonth } from "@/lib/mock-data";
import type { JourneyTab } from "@/lib/types";
import { JourneyCalendar } from "./journey-calendar";
import { DayDetailPanel } from "./day-detail-panel";
import { ScheduleBoardTab } from "./schedule-board-tab";
import { NotesBoardTab } from "./notes-board-tab";
import { ArchiveSummaryTab } from "./archive-summary-tab";
import { JourneyPageTurn, type PageTurn } from "./journey-page-turn";
import { MobilePocketCalendar, MobileDayView } from "./mobile-pocket-page";
import { HolidayPreferencesProvider } from "./holiday-preferences";
import { SeasonPicker } from "@/components/season-picker";
import { SeasonalDecor } from "@/components/SeasonalDecor";
import { useSeason } from "@/hooks/use-season";
import { LanguageToggle } from "@/components/language-toggle";
import { displayNickname } from "@/lib/i18n";

const tabs = [
  { id: "hari-ini", label: "Hari Ini", icon: CalendarDays },
  { id: "jadwal", label: "Jadwal", icon: BookOpen },
  { id: "catatan", label: "Catatan", icon: NotebookPen },
  { id: "arsip", label: "Arsip", icon: Archive },
] as const;

function readTab(): JourneyTab {
  const value = new URLSearchParams(window.location.search).get("tab");
  return tabs.find(tab => tab.id === value)?.id ?? "hari-ini";
}

export function JourneyShell() {
  const { t, lang } = useLanguage();
  const { season } = useSeason();
  const { data, now, updateData, streakStats } = useDesk();
  const nickname = displayNickname(lang, data?.nickname, data?.nicknameIsDefault);
  const [tab, setTab] = useState<JourneyTab>("hari-ini");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [month, setMonth] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<"date" | "today">("today");
  const [turn, setTurn] = useState<PageTurn | null>(null);
  const turnRef = useRef<PageTurn | null>(null);
  const turnTimer = useRef<number | null>(null);
  const turnId = useRef(0);
  const commitDate = useCallback((date: string) => {
    setSelectedDate(date);
    setMonth(monthStart(date));
  }, []);
  const finishTurn = useCallback((id?: number) => {
    const pending = turnRef.current;
    if (!pending || (id !== undefined && pending.id !== id)) return;
    if (turnTimer.current !== null) window.clearTimeout(turnTimer.current);
    turnTimer.current = null;
    turnRef.current = null;
    commitDate(pending.toDate);
    setTurn(null);
  }, [commitDate]);
  useEffect(() => {
    const sync = () => { finishTurn(); setTab(readTab()); };
    sync();
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      if (turnTimer.current !== null) window.clearTimeout(turnTimer.current);
      turnRef.current = null;
    };
  }, [finishTurn]);

  function changeTab(next: JourneyTab) {
    finishTurn();
    setTab(next);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", next);
    window.history.pushState(null, "", url);
  }
  const today = now ? localDate(now) : "";
  const selected = selectedDate ?? today;
  const activeMonth = month ?? (selected ? monthStart(selected) : "");
  function selectDate(date: string) {
    finishTurn();
    commitDate(date);
  }
  function navigateTo(date: string) {
    const fromDate = turnRef.current?.toDate ?? selected;
    const fromMonth = monthStart(fromDate);
    const toMonth = monthStart(date);
    // Complete the previous turn before starting the next one on rapid clicks.
    finishTurn();
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fromDate || fromMonth === toMonth || !desktop || reduced || tab !== "hari-ini") {
      commitDate(date);
      return;
    }
    const nextTurn: PageTurn = {
      id: ++turnId.current, fromMonth, fromDate, toMonth, toDate: date,
      direction: toMonth > fromMonth ? "next" : "prev",
    };
    turnRef.current = nextTurn;
    setTurn(nextTurn);
    turnTimer.current = window.setTimeout(() => finishTurn(nextTurn.id), 650);
  }
  function navigateMonth(target: string, step: -1 | 1) {
    const destination = turnRef.current ? shiftMonth(turnRef.current.toMonth, step) : target;
    navigateTo(destination);
  }
  function goToday() {
    if (!today) return;
    if (tab === "hari-ini") navigateTo(today);
    else selectDate(today);
    setMobileView("today");
    if (tab !== "hari-ini") changeTab("hari-ini");
  }
  function openDay(date: string) {
    selectDate(date);
    setMobileView("today");
    changeTab("hari-ini");
  }
  return (
    <HolidayPreferencesProvider>
    <div className="desk-root journey-root" data-theme={data?.theme ?? "light"}>
      <header className="desk-header journey-header">
        <div className="journey-header-inner">
          <div className="journey-header-left">
            <Link className="journey-pill back-desk" href="/dashboard" aria-label={t("Kembali ke Meja Belajar")}><ArrowLeft size={16} /><span>{t("Meja Belajar")}</span><span className="short-back">{t("Meja")}</span></Link>
            <Link className="brand-link journey-brand" href="/dashboard"><BrandLogo /></Link>
            <SeasonPicker className="journey-season-picker" />
          </div>
          <strong className="mobile-month">{activeMonth ? formatDate(activeMonth, { month: "short", year: "numeric" }, lang) : "Journey"}</strong>
          <div className="journey-header-actions">
            <LanguageToggle />
            <button className="journey-pill today-link" type="button" onClick={goToday}><CalendarDays size={16} /> {t("Hari Ini")}</button>
            <button className="journey-icon" type="button" aria-label={data?.theme === "dark" ? t("Aktifkan tema siang") : t("Aktifkan tema malam")}
              onClick={() => updateData({ theme: data?.theme === "dark" ? "light" : "dark" })}>{data?.theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
            <span className="avatar" aria-hidden="true">{nickname.charAt(0).toUpperCase()}</span>
            <span className="header-name">{nickname}</span>
          </div>
        </div>
      </header>
      <main className="journey-workspace">
        {!data || !selected ? <div className="journey-loading" aria-label={t("Memuat buku journey")}>{t("Menyiapkan buku journey...")}</div> :
          <div className="journey-volume-wrap">
            <SeasonalDecor season={season} variant="journey" />
            <div className="journey-volume">
              <div className="journey-paper">
                {tab === "hari-ini" && <button className="journey-ribbon" type="button" onClick={goToday} aria-label={t("Lompat ke hari ini")} title={t("Hari Ini")} />}
                {tab === "hari-ini" ? <>
                  <div className={"journey-spread" + (turn ? " is-turning" : "")}>
                    <div className="paper-page calendar-page"><JourneyCalendar
                      selected={turn ? (turn.direction === "next" ? turn.fromDate : turn.toDate) : selected}
                      month={turn ? (turn.direction === "next" ? turn.fromMonth : turn.toMonth) : activeMonth} today={today} data={data}
                      onSelect={selectDate} onMonth={navigateMonth} onToday={() => navigateTo(today)} locked={!!turn} /></div>
                    <div className="paper-page detail-page" inert={!!turn}><DayDetailPanel
                      date={turn ? (turn.direction === "next" ? turn.toDate : turn.fromDate) : selected}
                      data={data} streak={streakStats.currentStreak} /></div>
                    {turn && <JourneyPageTurn key={turn.id} turn={turn} today={today} data={data}
                      streak={streakStats.currentStreak} onFinish={finishTurn} />}
                  </div>
                  <div className="mobile-day-view">
                    <div className="segmented-view">
                      <button type="button" aria-pressed={mobileView === "date"} onClick={() => setMobileView("date")}>{t("Tanggal")}</button>
                      <button type="button" aria-pressed={mobileView === "today"} onClick={() => setMobileView("today")}>{t("Hari Ini")}</button>
                    </div>
                    {mobileView === "date"
                      ? <MobilePocketCalendar date={selected} today={today} data={data} onNavigate={selectDate}
                        onSelect={date => { selectDate(date); setMobileView("today"); }} />
                      : <MobileDayView date={selected} today={today} data={data} streak={streakStats.currentStreak} onNavigate={selectDate} />}
                  </div>
                </> : <div className={"paper-page wide-page" + (tab === "jadwal" ? " schedule-page" : "")} key={tab}>
                  {tab === "jadwal" && <ScheduleBoardTab selected={selected} today={today} data={data} onSelect={openDay} />}
                  {tab === "catatan" && <NotesBoardTab notes={data.notes} date={selected} />}
                  {tab === "arsip" && <ArchiveSummaryTab data={data} onMonth={date => { openDay(date); setMobileView("date"); }} />}
                </div>}
              </div>
            </div>
            <nav className="journey-side-tabs" aria-label={t("Tab buku Journey")}>
              {tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" className={"journey-tab tab-" + id}
                aria-current={tab === id ? "page" : undefined} onClick={() => changeTab(id)}><Icon size={15} /><span>{t(label)}</span></button>)}
            </nav>
          </div>}
      </main>
      <nav className="journey-bottom-nav" aria-label={t("Tab buku Journey")}>
        {tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" aria-current={tab === id ? "page" : undefined}
          onClick={() => changeTab(id)}><Icon size={19} /><span>{t(label)}</span></button>)}
      </nav>
    </div>
    </HolidayPreferencesProvider>
  );
}
```

## components/journey/mobile-pocket-page.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useCallback, useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, formatDate, monthStart, shiftMonth } from "@/lib/mock-data";
import type { DeskData } from "@/lib/types";
import { CalendarNavigation, JourneyCalendar, WeekStrip } from "./journey-calendar";
import { DayDetailPanel } from "./day-detail-panel";

type PocketTurn = { id: number; fromDate: string; toDate: string; direction: "next" | "prev" };

function usePocketTurn(date: string, onNavigate: (date: string) => void) {
  const [turn, setTurn] = useState<PocketTurn | null>(null);
  const pending = useRef<PocketTurn | null>(null);
  const timer = useRef<number | null>(null);
  const sequence = useRef(0);
  const navigateRef = useRef(onNavigate);
  navigateRef.current = onNavigate;

  const finish = useCallback((id?: number) => {
    const current = pending.current;
    if (!current || (id !== undefined && id !== current.id)) return;
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    pending.current = null;
    navigateRef.current(current.toDate);
    setTurn(null);
  }, []);
  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    pending.current = null;
  }, []);

  function currentDate() { return pending.current?.toDate ?? date; }
  function go(destination: string) {
    const fromDate = currentDate();
    finish();
    if (monthStart(fromDate) === monthStart(destination) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      navigateRef.current(destination);
      return;
    }
    const next: PocketTurn = { id: ++sequence.current, fromDate, toDate: destination, direction: destination > fromDate ? "next" : "prev" };
    pending.current = next;
    setTurn(next);
    timer.current = window.setTimeout(() => finish(next.id), 550);
  }
  return { turn, finish, go,
    stepMonth: (step: -1 | 1) => go(shiftMonth(monthStart(currentDate()), step)) };
}

function PocketSheet({ turn, date, renderPage, onFinish, swipe }: {
  turn: PocketTurn | null; date: string; renderPage: (date: string) => ReactNode;
  onFinish: (id: number) => void; swipe?: (step: -1 | 1) => void;
}) {
  const touch = useRef<{ x: number; y: number } | null>(null);
  function touchStart(event: TouchEvent) {
    const target = event.target as Element;
    if (!swipe || target.closest("input, textarea, button, select, [contenteditable]") || event.touches.length !== 1) { touch.current = null; return; }
    touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }
  function touchEnd(event: TouchEvent) {
    const start = touch.current;
    touch.current = null;
    if (!start || !swipe || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) swipe(dx < 0 ? 1 : -1);
  }
  const baseDate = turn ? (turn.direction === "next" ? turn.toDate : turn.fromDate) : date;
  const leafDate = turn ? (turn.direction === "next" ? turn.fromDate : turn.toDate) : date;
  return <div className="pocket-sheet-viewport" onTouchStart={touchStart} onTouchEnd={touchEnd} onTouchCancel={() => { touch.current = null; }}>
    <div key={"base-" + (turn?.id ?? "idle")} className={"pocket-base" + (turn ? " base-" + turn.direction : "")} inert={!!turn}>{renderPage(baseDate)}</div>
    {turn && <>
      <div key={"shade-" + turn.id} className={"pocket-under-shadow pocket-" + turn.direction} aria-hidden="true" />
      <div key={turn.id} className={"pocket-leaf pocket-" + turn.direction} inert aria-hidden="true"
        onAnimationEnd={event => { if (event.target === event.currentTarget) onFinish(turn.id); }}>
        {renderPage(leafDate)}
        <span className="pocket-leaf-shade" aria-hidden="true" />
      </div>
    </>}
  </div>;
}

export function MobilePocketCalendar({ date, today, data, onNavigate, onSelect }: {
  date: string; today: string; data: DeskData; onNavigate: (date: string) => void; onSelect: (date: string) => void;
}) {
  const { t } = useLanguage();
  const pocket = usePocketTurn(date, onNavigate);
  const headingMonth = pocket.turn?.direction === "next" ? pocket.turn.toDate : pocket.turn?.fromDate ?? date;
  return <section className="pocket-calendar" aria-label={t("Kalender bulanan mobile")}>
    <CalendarNavigation month={headingMonth} onMonth={(_, step) => pocket.stepMonth(step)} onToday={() => pocket.go(today)} />
    <PocketSheet turn={pocket.turn} date={date} onFinish={pocket.finish} swipe={step => pocket.stepMonth(step)} renderPage={pageDate =>
      <JourneyCalendar selected={pageDate} month={monthStart(pageDate)} today={today} data={data} hideNavigation
        onSelect={onSelect} onMonth={(_, step) => pocket.stepMonth(step)} />} />
  </section>;
}

export function MobileDayView({ date, today, data, streak, onNavigate }: {
  date: string; today: string; data: DeskData; streak: number; onNavigate: (date: string) => void;
}) {
  const { t, lang } = useLanguage();
  return <section className="mobile-day-panel">
    <div className="mobile-week-controls">
      <button className="journey-icon" type="button" aria-label={t("Minggu sebelumnya")} onClick={() => onNavigate(addDays(date, -7))}><ChevronLeft size={16} /></button>
      <span>{formatDate(date, { month: "long", year: "numeric" }, lang)}</span>
      <button className="journey-icon" type="button" aria-label={t("Minggu berikutnya")} onClick={() => onNavigate(addDays(date, 7))}><ChevronRight size={16} /></button>
    </div>
    <WeekStrip selected={date} today={today} data={data} onSelect={onNavigate} />
    <DayDetailPanel date={date} data={data} streak={streak} />
  </section>;
}
```

## components/journey/note-editor-modal.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useState, type FormEvent } from "react";
import { DeskDialog } from "@/components/dashboard/desk-dialog";
import { deleteNote, newId, saveNote } from "@/lib/journal-actions";
import type { JournalNote, NoteCategory, PastelColor } from "@/lib/types";
import type { TranslationKey } from "@/lib/i18n";

const noteColors: { value: PastelColor; label: TranslationKey }[] = [
  { value: "yellow", label: "Kuning" }, { value: "sage", label: "Sage" },
  { value: "peach", label: "Peach" }, { value: "lavender", label: "Lavender" },
];

export function NoteEditorModal({ note, date, onClose, onSaved }: {
  note?: JournalNote; date: string; onClose: () => void; onSaved: () => void;
}) {
  const { t } = useLanguage();
  const [title, setTitle] = useState(note?.title ?? "");
  const [content, setContent] = useState(note?.content ?? "");
  const [color, setColor] = useState<PastelColor>(note?.color ?? "yellow");
  const [category, setCategory] = useState<NoteCategory>(note?.category ?? "Belajar");
  const [pinned, setPinned] = useState(note?.pinnedToDesk ?? false);
  const [error, setError] = useState<TranslationKey | "">("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim()) { setError("Judul catatan perlu diisi."); return; }
    saveNote({ id: note?.id ?? newId(), title: title.trim(), content: content.trim(), color, category,
      pinnedToDesk: pinned, updatedAt: new Date().toISOString(), date: note?.date ?? date });
    onSaved();
  }
  return (
    <DeskDialog title={note ? t("Edit catatan") : t("Catatan baru")} onClose={onClose}>
      <form className="quick-form note-editor-form" onSubmit={submit}>
        <label>{t("Judul")}<input value={title} onChange={e => setTitle(e.target.value)} maxLength={80} /></label>
        <label>{t("Isi")}<textarea value={content} onChange={e => setContent(e.target.value)} maxLength={3000} rows={4} /></label>
        <label>{t("Kategori")}<select value={category} onChange={e => setCategory(e.target.value as NoteCategory)}>
          {(["Belajar", "Pribadi", "Ide", "Penting"] as const).map(value => <option key={value} value={value}>{t(value)}</option>)}
        </select></label>
        <fieldset className="color-options"><legend>{t("Warna")}</legend>
          {noteColors.map(({ value, label }) => <button type="button" key={value} aria-pressed={color === value}
            className={"color-choice color-" + value} onClick={() => setColor(value)}>
            <span className={"color-swatch color-" + value} aria-hidden="true" />{t(label)}
          </button>)}
        </fieldset>
        <label className="pin-checkbox"><input type="checkbox" checked={pinned} onChange={e => setPinned(e.target.checked)} /><span>{t("Sematkan ke Meja Belajar")}</span></label>
        {error && <p role="alert" className="field-error">{t(error)}</p>}
        <div className="dialog-actions">
          {note && <button className="choice-button delete-note" type="button" onClick={() => {
            if (confirmDelete) { deleteNote(note.id); onSaved(); } else setConfirmDelete(true);
          }}>{confirmDelete ? t("Ya, hapus") : t("Hapus")}</button>}
          <button className="choice-button" type="button" onClick={onClose}>{t("Batal")}</button>
          <button className="desk-primary" type="submit">{t("Simpan")}</button>
        </div>
      </form>
    </DeskDialog>
  );
}
```

## components/journey/notes-board-tab.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useState } from "react";
import { Pin, Plus, Search } from "lucide-react";
import type { JournalNote, NoteCategory } from "@/lib/types";
import { NoteEditorModal } from "./note-editor-modal";

export function NotesBoardTab({ notes, date }: { notes: JournalNote[]; date: string }) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<NoteCategory | "Semua">("Semua");
  const [editing, setEditing] = useState<JournalNote | "new" | null>(null);
  const [saved, setSaved] = useState(false);
  const filtered = notes.filter(note => (category === "Semua" || note.category === category) &&
    (note.title + " " + note.content).toLocaleLowerCase("id").includes(query.toLocaleLowerCase("id")));
  return (
    <section className="journey-board">
      <div className="board-heading"><h2>{t("Catatan")}</h2><button className="desk-primary" type="button" onClick={() => { setSaved(false); setEditing("new"); }}><Plus size={16} /> {t("Catatan Baru")}</button></div>
      <label className="note-search"><Search size={17} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder={t("Cari catatan...")} aria-label={t("Cari catatan")} /></label>
      <div className="filter-chips">
        {(["Semua", "Belajar", "Pribadi", "Ide", "Penting"] as const).map(value => <button key={value} type="button" className="journey-pill"
          aria-pressed={category === value} onClick={() => setCategory(value)}>{t(value)}</button>)}
      </div>
      {saved && <p role="status" className="save-feedback">{t("Tersimpan")}</p>}
      <div className="notes-board">
        {filtered.map(note => <button type="button" className={"journal-note color-" + note.color} key={note.id} onClick={() => { setSaved(false); setEditing(note); }}>
          <span className="note-card-heading"><span className="note-category">{t(note.category)}</span>{note.pinnedToDesk && <Pin size={14} aria-label={t("Disematkan")} />}</span>
          <strong>{note.title}</strong><span className="note-excerpt">{note.content}</span>
        </button>)}
        {filtered.length < 3 && category === "Semua" && !query.trim() &&
          <button type="button" className="journal-note note-placeholder" onClick={() => { setSaved(false); setEditing("new"); }}>
            <Plus size={18} /> {t("Tambah catatan baru")}
          </button>}
      </div>
      {!filtered.length && <p className="journey-muted">{t("Belum ada catatan yang cocok.")}</p>}
      {editing && <NoteEditorModal date={date} note={editing === "new" ? undefined : editing} onClose={() => setEditing(null)}
        onSaved={() => { setEditing(null); setSaved(true); }} />}
    </section>
  );
}
```

## components/journey/schedule-board-tab.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Pencil } from "lucide-react";
import { addDays, formatDate, parseLocalDate } from "@/lib/mock-data";
import type { DeskData } from "@/lib/types";
import { ScheduleModal } from "./schedule-modal";

function monday(date: string) { return addDays(date, -((parseLocalDate(date).getDay() + 6) % 7)); }

export function ScheduleBoardTab({ selected, today, data, onSelect }: {
  selected: string; today: string; data: DeskData; onSelect: (date: string) => void;
}) {
  const { t, lang } = useLanguage();
  const [start, setStart] = useState(() => monday(selected));
  const [editing, setEditing] = useState<{ date: string; id?: string } | null>(null);
  const schedule = editing?.id ? data.schedules.find(item => item.id === editing.id) : undefined;
  return (
    <section className="journey-board schedule-board">
      <div className="board-heading"><h2>{t("Jadwal Belajar")}</h2><div className="board-controls">
        <button className="journey-icon" type="button" aria-label={t("Minggu sebelumnya")} onClick={() => setStart(addDays(start, -7))}><ChevronLeft size={18} /></button>
        <button className="journey-pill" type="button" onClick={() => setStart(monday(today))}>{t("Minggu Ini")}</button>
        <button className="journey-icon" type="button" aria-label={t("Minggu berikutnya")} onClick={() => setStart(addDays(start, 7))}><ChevronRight size={18} /></button>
      </div></div>
      <p className="journey-muted">{formatDate(start, { day: "numeric", month: "short" }, lang)} – {formatDate(addDays(start, 6), { day: "numeric", month: "short", year: "numeric" }, lang)}</p>
      <div className="weekly-board">
        {Array.from({ length: 7 }, (_, i) => {
          const date = addDays(start, i);
          const items = data.schedules.filter(item => item.date === date).sort((a, b) => a.startTime.localeCompare(b.startTime));
          return <article className="week-column" key={date}>
            <button className="week-date" type="button" onClick={() => onSelect(date)}>{formatDate(date, { weekday: "short", day: "numeric" }, lang)}</button>
            {items.map(item => <div className={"week-schedule color-" + item.color} key={item.id}>
              <button className="week-schedule-open" type="button" onClick={() => onSelect(date)}>
                <small>{item.startTime} – {item.endTime}</small><strong>{item.title}</strong>
              </button>
              <button className="row-action" type="button" aria-label={t("Edit jadwal") + " " + item.title} onClick={() => setEditing({ date, id: item.id })}><Pencil size={14} /></button>
            </div>)}
            <button className="text-action" type="button" onClick={() => setEditing({ date })}>{t("+ Jadwal")}</button>
          </article>;
        })}
      </div>
      {editing && <ScheduleModal date={editing.date} schedule={schedule} onClose={() => setEditing(null)} />}
    </section>
  );
}
```

## components/journey/schedule-list.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import type { StudySchedule } from "@/lib/types";
import { ScheduleModal } from "./schedule-modal";

export function ScheduleList({ date, schedules }: { date: string; schedules: StudySchedule[] }) {
  const { t } = useLanguage();
  const [editing, setEditing] = useState<StudySchedule | "new" | null>(null);
  const items = schedules.filter(item => item.date === date).sort((a, b) => a.startTime.localeCompare(b.startTime));
  return (
    <section className="journey-section">
      <h3>{t("Jadwal Belajar")}</h3>
      <div className="journey-schedule-list">
        {items.map(item => <button key={item.id} type="button" className={"journey-schedule color-" + item.color}
          onClick={() => setEditing(item)} aria-label={t("Edit jadwal") + " " + item.title}>
          <span><small>{item.startTime} – {item.endTime}</small><strong>{item.title}</strong>{item.note && <small>{item.note}</small>}</span><Pencil size={14} />
        </button>)}
        {!items.length && <p className="journey-muted">{t("Belum ada jadwal belajar.")}</p>}
      </div>
      <button type="button" className="text-action" onClick={() => setEditing("new")}><Plus size={15} /> {t("Tambah jadwal")}</button>
      {editing && <ScheduleModal date={date} schedule={editing === "new" ? undefined : editing} onClose={() => setEditing(null)} />}
    </section>
  );
}
```

## components/journey/schedule-modal.tsx

```tsx
"use client";

import { useLanguage } from "@/hooks/use-language";

import { useState, type FormEvent } from "react";
import { DeskDialog } from "@/components/dashboard/desk-dialog";
import { deleteSchedule, newId, saveSchedule } from "@/lib/journal-actions";
import type { PastelColor, StudySchedule } from "@/lib/types";
import type { TranslationKey } from "@/lib/i18n";

export function ScheduleModal({ date, schedule, onClose }: { date: string; schedule?: StudySchedule; onClose: () => void }) {
  const { t } = useLanguage();
  const [day, setDay] = useState(schedule?.date ?? date);
  const [title, setTitle] = useState(schedule?.title ?? "");
  const [start, setStart] = useState(schedule?.startTime ?? "09:00");
  const [end, setEnd] = useState(schedule?.endTime ?? "10:00");
  const [color, setColor] = useState<PastelColor>(schedule?.color ?? "sage");
  const [note, setNote] = useState(schedule?.note ?? "");
  const [error, setError] = useState<TranslationKey | "">("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim() || !day || !start || !end) { setError("Lengkapi judul, tanggal, dan jam terlebih dahulu."); return; }
    if (end <= start) { setError("Jam selesai perlu setelah jam mulai."); return; }
    saveSchedule({ id: schedule?.id ?? newId(), date: day, title: title.trim(), startTime: start, endTime: end, color, note: note.trim() });
    onClose();
  }
  return (
    <DeskDialog title={schedule ? t("Edit jadwal") : t("Tambah jadwal")} onClose={onClose}>
      <form className="quick-form" onSubmit={submit}>
        <label>{t("Judul")}<input value={title} onChange={e => setTitle(e.target.value)} maxLength={100} placeholder={t("Nama sesi belajar")} /></label>
        <label>{t("Tanggal")}<input type="date" value={day} onChange={e => setDay(e.target.value)} /></label>
        <div className="time-fields">
          <label>{t("Mulai")}<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
          <label>{t("Selesai")}<input type="time" value={end} onChange={e => setEnd(e.target.value)} /></label>
        </div>
        <label>{t("Catatan (opsional)")}<input value={note} onChange={e => setNote(e.target.value)} maxLength={160} /></label>
        <fieldset className="color-options"><legend>{t("Warna")}</legend>
          {(["sage", "peach", "lavender", "yellow"] as const).map(value => <button type="button" key={value} aria-pressed={color === value}
            className={"color-choice color-" + value} onClick={() => setColor(value)}>{t(({ sage: "Sage", peach: "Peach", lavender: "Lavender", yellow: "Kuning" } as const)[value])}</button>)}
        </fieldset>
        {error && <p role="alert" className="field-error">{t(error)}</p>}
        <div className="dialog-actions">
          {schedule && <button type="button" className="choice-button" onClick={() => {
            if (confirmDelete) { deleteSchedule(schedule.id); onClose(); } else setConfirmDelete(true);
          }}>{confirmDelete ? t("Ya, hapus") : t("Hapus")}</button>}
          <button type="submit" className="desk-primary">{t("Simpan")}</button>
        </div>
      </form>
    </DeskDialog>
  );
}
```

## tests/i18n.test.cjs

```js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  module._compile(output, filename);
};

const { translate, remainingLabel, daysLabel, displayNickname, localeForLanguage, LANGUAGE_STORAGE_KEY } = require("../lib/i18n.ts");
const { formatDate } = require("../lib/mock-data.ts");
const { seasonLabel } = require("../lib/seasons.ts");

test("terjemahan dan pluralisasi mengikuti bahasa", () => {
  assert.equal(LANGUAGE_STORAGE_KEY, "cloudsdays_lang");
  assert.equal(translate("en", "Meja Belajar"), "Study Desk");
  assert.equal(remainingLabel("en", 0), "No tasks left today");
  assert.equal(remainingLabel("en", 1), "1 task left today");
  assert.equal(remainingLabel("en", 3), "3 tasks left today");
  assert.equal(daysLabel("en", 1), "1 Day");
  assert.equal(daysLabel("en", 4), "4 Days");
  assert.equal(translate("id", "Judul"), "Judul");
});

test("tanggal, musim, dan nama panggilan tetap sesuai konteks", () => {
  assert.equal(localeForLanguage("en"), "en-US");
  assert.equal(formatDate("2026-12-01", { month: "long", year: "numeric" }, "en"), "December 2026");
  assert.equal(seasonLabel("spring", "en"), "Spring · Mar–May");
  assert.equal(displayNickname("en", "Teman", true), "Friend");
  assert.equal(displayNickname("en", "Teman", false), "Teman");
  assert.equal(displayNickname("en", "Ayu"), "Ayu");
});
```
