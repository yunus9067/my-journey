"use client";

import { useEffect, useState } from "react";
import { getStreakStats, loadDeskData, mutateDeskData, saveDeskData, subscribeDesk } from "./storage";
import type { DeskData } from "./types";

export function useDesk() {
  const [data, setData] = useState<DeskData | null>(null);
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const current = new Date();
    setNow(current);
    const initial = loadDeskData(current);
    saveDeskData(initial);
    setData(initial);
    const unsubscribe = subscribeDesk(() => setData(loadDeskData(new Date())));
    const interval = window.setInterval(() => setNow(new Date()), 15000);
    return () => { unsubscribe(); window.clearInterval(interval); };
  }, []);
  useEffect(() => {
    if (data) document.documentElement.dataset.theme = data.theme;
  }, [data]);
  function updateData(patch: Partial<DeskData>) {
    mutateDeskData(previous => ({ ...previous, ...patch }));
  }
  const streakStats = data && now ? getStreakStats(data, now) : { currentStreak: 0, weekActiveDays: Array<boolean>(7).fill(false) };
  return { data, now, updateData, streakStats };
}
