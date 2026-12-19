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
