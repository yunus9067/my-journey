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
