"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { CoffeeArt } from "./coffee-art";
import { DeskDialog } from "./desk-dialog";

export function FocusCoffeeTimer() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [open, setOpen] = useState(false);
  const deadline = useRef(0);
  const display = String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      setSeconds(remaining);
      if (!remaining) setRunning(false);
    }, 250);
    return () => window.clearInterval(interval);
  }, [running]);

  function reset(duration = minutes) {
    setRunning(false);
    setMinutes(duration);
    setSeconds(duration * 60);
  }

  function toggle() {
    if (running) {
      setRunning(false);
    } else {
      const remaining = seconds || minutes * 60;
      setSeconds(remaining);
      deadline.current = Date.now() + remaining * 1000;
      setRunning(true);
    }
  }

  return (
    <div className="coffee-control">
      <button className="coffee-trigger desk-art-button" type="button" onClick={() => setOpen(true)} aria-label="Buka kontrol Mode Fokus">
        <CoffeeArt running={running} />
        <span className="coffee-label"><span className="art-pill">{display}</span><strong>Mode Fokus</strong></span>
      </button>
      {open && <DeskDialog title="Mode Fokus" onClose={() => setOpen(false)}>
        <p className="dialog-description">Pilih durasi dan nikmati waktu fokusmu.</p>
        <div className="duration-options">
          {[25, 15, 5].map(duration => <button type="button" className="choice-button" aria-pressed={minutes === duration} onClick={() => reset(duration)} key={duration}>{duration} menit</button>)}
        </div>
        <div className="timer-display" aria-live="off">{display}</div>
        <div className="dialog-actions">
          <button className="desk-primary" type="button" onClick={toggle}>{running ? <Pause size={17} /> : <Play size={17} />} {running ? "Jeda" : "Mulai"}</button>
          <button className="choice-button" type="button" onClick={() => reset()}><RotateCcw size={17} /> Reset</button>
        </div>
      </DeskDialog>}
    </div>
  );
}
