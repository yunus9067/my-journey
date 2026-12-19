"use client";

import { useCallback, useEffect, useState } from "react";
import { syncFocusTimer } from "@/lib/cloud-sync";
import {
  createFocusTimer,
  loadFocusTimer,
  resolveFocusTimer,
  saveFocusTimer,
  subscribeFocusTimer,
} from "@/lib/storage";
import type { FocusTimerState } from "@/lib/types";

export function formatFocusTime(seconds: number) {
  const safe = Math.max(0, Math.floor(seconds));
  return String(Math.floor(safe / 60)).padStart(2, "0") + ":" + String(safe % 60).padStart(2, "0");
}

export function useFocusTimer() {
  const [state, setState] = useState<FocusTimerState>(() => createFocusTimer());

  const refresh = useCallback(() => {
    const next = loadFocusTimer();
    setState(previous =>
      previous.status === next.status &&
      previous.durationSeconds === next.durationSeconds &&
      previous.remainingSeconds === next.remainingSeconds &&
      previous.endTime === next.endTime
        ? previous
        : next,
    );
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeFocusTimer(refresh);
    refresh();
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      unsubscribe();
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [refresh]);

  useEffect(() => {
    if (state.status !== "running") return;
    const interval = window.setInterval(refresh, 500);
    return () => window.clearInterval(interval);
  }, [state.status, refresh]);

  function commit(next: FocusTimerState) {
    saveFocusTimer(next);
    const resolved = resolveFocusTimer(next);
    setState(resolved);
    syncFocusTimer(resolved);
  }

  function start() {
    const current = loadFocusTimer();
    if (current.status === "running") return;
    const seconds = current.status === "paused" ? current.remainingSeconds : current.durationSeconds;
    if (seconds <= 0) return;
    commit({
      ...current,
      status: "running",
      remainingSeconds: seconds,
      endTime: Date.now() + seconds * 1000,
    });
  }

  function pause() {
    const current = resolveFocusTimer(loadFocusTimer());
    if (current.status !== "running") {
      setState(current);
      return;
    }
    commit({ ...current, status: "paused", endTime: null });
  }

  function resume() {
    if (loadFocusTimer().status === "paused") start();
  }

  function reset(customSeconds?: number) {
    commit(createFocusTimer(customSeconds ?? loadFocusTimer().durationSeconds));
  }

  function setDuration(seconds: number) {
    reset(seconds);
  }

  return { ...state, start, pause, resume, reset, setDuration };
}
