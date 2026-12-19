"use client";

import { useEffect, useState } from "react";
import { loadDeskData, saveDeskData } from "./storage";
import type { DeskData } from "./types";

export function useDesk() {
  const [data, setData] = useState<DeskData | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const current = new Date();
    setNow(current);
    setData(loadDeskData(current));
    const interval = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (data) saveDeskData(data);
  }, [data]);

  function updateData(patch: Partial<DeskData>) {
    setData(previous => previous ? { ...previous, ...patch } : previous);
  }

  return { data, now, updateData };
}
