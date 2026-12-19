"use client";

import { useEffect, useState } from "react";
import { bootstrapCloud, syncPreferencesPatch, syncUserName } from "./cloud-sync";
import { getStreakStats, isCloudMode, loadDeskData, mutateDeskData, subscribeDesk } from "./storage";
import type { DeskData } from "./types";

export function useDesk() {
  const [data, setData] = useState<DeskData | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let active = true;
    const current = new Date();
    setNow(current);

    if (isCloudMode()) {
      setData(loadDeskData(current));
    } else {
      bootstrapCloud().then(ok => {
        if (active && ok) setData(loadDeskData(new Date()));
      });
    }

    const unsubscribe = subscribeDesk(() => {
      if (isCloudMode()) setData(loadDeskData(new Date()));
    });
    const interval = window.setInterval(() => setNow(new Date()), 15000);
    return () => {
      active = false;
      unsubscribe();
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (data) document.documentElement.dataset.theme = data.theme;
  }, [data]);

  function updateData(patch: Partial<DeskData>) {
    mutateDeskData(previous => ({ ...previous, ...patch }));
    if (patch.theme) syncPreferencesPatch({ theme: patch.theme });
    if (patch.nickname) syncUserName(patch.nickname);
  }

  const streakStats =
    data && now
      ? getStreakStats(data, now)
      : { currentStreak: 0, weekActiveDays: Array<boolean>(7).fill(false) };
  return { data, now, updateData, streakStats };
}
