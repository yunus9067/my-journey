export type Theme = "light" | "dark";
export type PastelColor = "sage" | "peach" | "lavender";
export type JourneyTask = { id: string; title: string; date: string; done: boolean; color: PastelColor };
export type StudySchedule = { id: string; title: string; date: string; time: string; color: PastelColor };
export type DeskData = {
  nickname: string;
  theme: Theme;
  note: string;
  tasks: JourneyTask[];
  schedules: StudySchedule[];
  streak: number;
};
export type QuickItem = {
  kind: "task" | "schedule";
  title: string;
  time: string;
  color: PastelColor;
};
