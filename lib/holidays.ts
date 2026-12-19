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
