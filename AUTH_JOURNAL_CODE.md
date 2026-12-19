# Kode lengkap halaman utama interaktif

## app/page.tsx

```tsx
import { AuthForm } from "@/components/auth-form";
import { BrandLogo } from "@/components/brand-logo";
import { DashboardPreview } from "@/components/dashboard-preview";
import { Sparkles } from "lucide-react";
import { AuthJournalShell } from "@/components/auth-journal-shell";

export default function HomePage() {
  return (
    <AuthJournalShell>
      <div className="auth-layout">
      <header className="brand-area"><BrandLogo /></header>
      <section className="intro-area">
        <div className="eyebrow"><span /> JOURNAL HARIAN</div>
        <h1>CloudsDays<br className="heading-break" /> <span className="heading-end"><span className="heading-highlight">Lebih Seru</span> <Sparkles className="heading-sparkle" size={31} aria-hidden="true" /></span></h1>
        <p>Tracker kegiatan, jadwal belajar, dan catatan cepat dalam satu buku journey yang hangat.</p>
      </section>
      <aside className="preview-area"><DashboardPreview /></aside>
      <div className="form-area"><AuthForm /></div>
      </div>
    </AuthJournalShell>
  );
}
```

## components/auth-journal-shell.tsx

```tsx
"use client";

import { useState, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";

export function AuthJournalShell({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  return (
    <main className="auth-shell journal-auth" data-theme={dark ? "dark" : "light"}>
      <div className="auth-atmosphere" aria-hidden="true">
        <i className="auth-glow glow-sage" /><i className="auth-glow glow-peach" /><i className="auth-glow glow-lavender" />
        <svg className="auth-doodle doodle-left" viewBox="0 0 110 80" fill="none"><path d="M8 61c21-3 19-34 41-34 17 0 17 22 34 17 10-3 13-15 18-26M92 20l10-4 1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <svg className="auth-doodle doodle-right" viewBox="0 0 80 70" fill="none"><path d="m38 9 4 13 13 4-13 4-4 13-4-13-13-4 13-4 4-13Zm23 33 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
      </div>
      <button type="button" className="auth-theme-toggle" aria-label={dark ? "Aktifkan tema terang" : "Aktifkan Cozy Dark Mode"} aria-pressed={dark} onClick={() => setDark(!dark)}>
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

import { Coffee, Flame, NotebookText, Pin, Sparkles, Star } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const tasks = ["Review bab 3", "Latihan soal", "Rapikan catatan"];

export function DashboardPreview() {
  const [checked, setChecked] = useState([true, false, false]);
  const [interacted, setInteracted] = useState(false);
  const progress = Math.round(checked.filter(Boolean).length / tasks.length * 100);
  const complete = progress === 100;
  const streak = complete ? 6 : 5;

  return (
    <section className="preview-frame" aria-label="Pratinjau Dashboard">
      <span className="preview-tape" aria-hidden="true" />
      <Link href="/dashboard" className="preview-float float-focus" aria-label="Buka Mode Fokus di Meja Belajar"><Coffee size={15} aria-hidden="true" /> Fokus 25:00</Link>
      <div className="preview-float float-mood" aria-hidden="true"><Star size={14} /> Mood Fokus</div>
      <div className="preview-heading"><span className="preview-dot" /> Pratinjau Dashboard <Sparkles size={18} aria-hidden="true" /></div>
      <div className="bento-grid">
        <article className="preview-card today-card">
          <div className="preview-card-heading"><h2>Hari Ini</h2>{!interacted && <span className="preview-hint">Coba klik!</span>}
            {complete && <Sparkles className="preview-complete" size={18} aria-label="Semua selesai" />}</div>
          <div className="progress-row">
            <div className="progress-track" role="progressbar" aria-label="Progres kegiatan" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span>{progress}%</span>
          </div>
          <div className="task-list">
            {tasks.map((task, index) => (
              <label className="task" key={task}>
                <input type="checkbox" checked={checked[index]} onChange={() => { setInteracted(true); setChecked(old => old.map((value, i) => i === index ? !value : value)); }} />
                <span>{task}</span>
              </label>
            ))}
          </div>
        </article>
        <article className="preview-card schedule-card">
          <h2>Jadwal Belajar</h2>
          <div className="schedule-slot sage-slot"><small>09:00 - 11:00</small><strong>Matematika</strong></div>
          <div className="schedule-slot peach-slot"><small>14:00 - 16:00</small><strong>Fisika</strong></div>
        </article>
        <article className="preview-card note-card">
          <h2><NotebookText size={18} aria-hidden="true" /> Catatan Cepat</h2>
          <div className="sticky-note"><Pin className="note-pin" size={17} aria-hidden="true" /><p>Bawa buku latihan untuk besok!</p></div>
        </article>
        <article className="preview-card streak-card">
          <h2>Streak</h2>
          <div className="streak-value"><span className="flame-icon"><Flame size={32} fill="currentColor" aria-hidden="true" /></span><strong>{streak} Hari</strong></div>
          <div className="streak-days" aria-label={streak + " dari 7 hari aktif"}>
            {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((day, index) => (
              <span className={index < streak ? "streak-day active" : "streak-day"} key={day} aria-hidden="true">
                <i /><small>{day}</small>
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
```

## app/globals.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --paper: #faf9f6;
  --surface: #fffdf9;
  --white: #ffffff;
  --line: #e6e0d6;
  --ink: #2d2c2a;
  --muted: #6e6a63;
  --sage: #8ea88a;
  --sage-hover: #7c9678;
  --sage-deep: #526e50;
  --sage-deep-hover: #435d41;
  --sage-light: #e4eddf;
  --peach: #f6d5c3;
  --lavender: #e3daf0;
  --butter: #fbf0b4;
  --error: #a33f37;
  --soft-shadow: 0 3px 10px rgb(65 51 32 / 5%);
}

* { box-sizing: border-box; }
body {
  margin: 0;
  color: var(--ink);
  background-color: var(--paper);
  background-image: radial-gradient(rgb(111 98 78 / 22%) 0.9px, transparent 0.9px);
  background-size: 19px 19px;
}
button, input { font: inherit; }
button, a, input { -webkit-tap-highlight-color: transparent; }
button { cursor: pointer; }
button:disabled { cursor: wait; opacity: .75; }
:focus-visible { outline: 3px solid #587651; outline-offset: 3px; }

.auth-shell {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 24px 16px calc(24px + env(safe-area-inset-bottom, 0px));
}
.auth-layout {
  width: 100%;
  max-width: 440px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr);
  grid-template-areas: "brand preview" "intro preview" "form preview";
  grid-template-rows: auto auto auto;
  column-gap: clamp(2rem, 4.5vw, 5rem);
  align-items: center;
}
.brand-area { grid-area: brand; margin-bottom: 39px; }
.brand-logo { display: inline-flex; align-items: center; gap: 11px; font-weight: 800; font-size: clamp(19px, 1.6vw, 24px); letter-spacing: -.9px; }
.brand-mark {
  display: grid; place-items: center; width: 43px; height: 43px;
  background: var(--peach); border: 1px solid #e8c2ad; border-radius: 14px;
  color: #624638; box-shadow: var(--soft-shadow); transform: rotate(-5deg);
}
.intro-area { grid-area: intro; margin-bottom: 28px; }
.eyebrow { display: flex; align-items: center; gap: 8px; font-size: 10px; font-weight: 800; letter-spacing: 2px; color: #64765c; margin-bottom: 12px; }
.eyebrow span, .preview-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--sage); }
h1, h2, p { margin: 0; }
.intro-area h1 { font-size: clamp(2rem, 3.6vw, 3.35rem); line-height: 1.08; letter-spacing: -.045em; font-weight: 800; }
.heading-end { white-space: nowrap; }
.heading-sparkle { display: inline-block; color: #b88247; vertical-align: 3px; margin-left: 3px; }
.intro-area p { color: var(--muted); line-height: 1.7; font-size: clamp(14px, 1.15vw, 17px); margin-top: 14px; max-width: 440px; }
.form-area { grid-area: form; min-width: 0; }
.auth-controls { width: 100%; max-width: 460px; }
.google-button, .primary-button {
  width: 100%; min-height: 48px; display: flex; align-items: center; justify-content: center;
  gap: 10px; border-radius: 13px; font-weight: 700; font-size: 14px;
  transition: background .18s ease, transform .18s ease, box-shadow .18s ease;
}
.google-button { border: 1px solid var(--line); background: var(--white); color: var(--ink); box-shadow: var(--soft-shadow); }
.google-button:hover { background: var(--surface); box-shadow: 0 4px 12px rgb(65 51 32 / 10%); }
.primary-button { border: 1px solid var(--sage-deep); background: var(--sage-deep); color: #fff; text-decoration: none; box-shadow: 0 3px 8px rgb(58 82 53 / 20%); }
.primary-button:hover { background: var(--sage-deep-hover); }
.google-button:active, .primary-button:active { transform: translateY(1px); }
.divider { display: flex; align-items: center; gap: 13px; color: var(--muted); font-size: 12px; margin: 19px 0; white-space: nowrap; }
.divider::before, .divider::after { content: ""; height: 1px; flex: 1; background: var(--line); }
.mobile-divider { display: none; }
.form-fields { display: grid; gap: 15px; animation: appear .22s ease both; }
.field { display: grid; gap: 6px; }
.field label { font-size: 13px; font-weight: 700; }
.optional { color: var(--muted); font-weight: 500; }
.field input:not([type="checkbox"]) {
  width: 100%; min-width: 0; height: 47px; padding: 0 14px; border: 1px solid var(--line);
  border-radius: 12px; background: var(--white); color: var(--ink); font-size: 14px;
}
.field input::placeholder { color: #827c73; opacity: 1; }
.field input[aria-invalid="true"] { border-color: var(--error); }
.password-wrap { position: relative; }
.password-wrap input { padding-right: 48px !important; }
.eye-button { position: absolute; top: 3px; right: 4px; height: 41px; width: 40px; display: grid; place-items: center; color: var(--muted); border: 0; background: transparent; border-radius: 9px; }
.eye-button:hover { background: var(--paper); }
.field-error { font-size: 12px; color: var(--error); }
form > .primary-button { margin-top: 21px; }
.mode-switch { text-align: center; font-size: 13px; color: var(--muted); margin-top: 18px; }
.mode-switch button { border: 0; background: none; color: #476340; font-weight: 800; text-decoration: underline; text-underline-offset: 3px; padding: 2px; }
.spin { animation: spin 1s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes appear { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }

.preview-area { grid-area: preview; align-self: center; min-width: 0; }
.preview-frame {
  position: relative; padding: clamp(20px, 2.6vw, 44px); border-radius: 32px;
  border: 1px solid #e4d8d8; box-shadow: 0 12px 35px rgb(79 58 65 / 8%);
  background-image: radial-gradient(rgb(110 86 106 / 17%) .8px, transparent .8px), linear-gradient(135deg, #e9e1f3 0%, #f8e9df 70%, #f7dccc 100%);
  background-size: 17px 17px, 100% 100%;
}
.preview-heading { display: flex; align-items: center; gap: 9px; font-size: 14px; font-weight: 800; letter-spacing: -.3px; margin-bottom: 20px; }
.preview-heading svg { margin-left: auto; color: #94718b; }
.preview-dot { background: #a18bb8; }
.bento-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.preview-card { background: var(--surface); border: 1px solid var(--line); border-radius: 20px; padding: clamp(14px, 1.5vw, 24px); min-width: 0; box-shadow: var(--soft-shadow); }
.preview-card h2 { font-size: 16px; line-height: 1.3; font-weight: 800; letter-spacing: -.5px; margin-bottom: 13px; }
.progress-row { display: flex; align-items: center; gap: 8px; color: var(--muted); font-size: 11px; font-weight: 700; margin-bottom: 12px; }
.progress-track { height: 9px; flex: 1; overflow: hidden; background: #e9e7e0; border-radius: 20px; }
.progress-fill { background: var(--sage); height: 100%; border-radius: inherit; transition: width .25s ease; }
.task-list { display: grid; gap: 8px; }
.task { display: flex; align-items: center; gap: 7px; font-size: 12px; font-weight: 600; cursor: pointer; }
.task input { width: 16px; height: 16px; flex-shrink: 0; accent-color: #718b69; cursor: pointer; }
.task input:checked + span { color: var(--muted); text-decoration: line-through; }
.schedule-slot { display: grid; gap: 3px; border: 1px solid rgb(82 72 54 / 10%); border-radius: 11px; padding: 8px 10px; }
.schedule-slot + .schedule-slot { margin-top: 7px; }
.schedule-slot small { font-size: 10px; color: #514b43; }
.schedule-slot strong { font-size: 13px; }
.sage-slot { background: var(--sage-light); }
.peach-slot { background: var(--peach); }
.note-card h2 { display: flex; align-items: center; gap: 6px; }
.sticky-note { position: relative; margin-top: 15px; background: var(--butter); border: 1px solid #e9d989; border-radius: 5px 5px 12px 5px; padding: 15px 12px 10px; transform: rotate(-3deg); box-shadow: 1px 3px 5px rgb(90 70 20 / 10%); }
.sticky-note svg { color: #786641; }
.note-pin { position: absolute; top: -9px; left: 50%; transform: translateX(-50%) rotate(12deg); fill: #e2c990; }
.sticky-note p { font-size: 12px; line-height: 1.5; font-weight: 600; }
.streak-value { display: flex; align-items: center; gap: 10px; margin-top: 19px; }
.streak-value strong { font-size: 20px; letter-spacing: -.8px; white-space: nowrap; }
.flame-icon { color: #db8758; display: grid; place-items: center; width: 49px; height: 49px; border-radius: 16px; background: #fbe4d3; }
.streak-days { display: flex; justify-content: space-between; gap: 3px; margin-top: 13px; }
.streak-day { display: grid; justify-items: center; gap: 4px; color: var(--muted); }
.streak-day i { display: block; width: 10px; height: 10px; border-radius: 50%; background: #e7e2d9; }
.streak-day.active i { background: #789471; }
.streak-day small { font-size: 9px; line-height: 1; }

.dashboard-page { min-height: 100vh; padding: 32px; display: flex; flex-direction: column; align-items: flex-start; }
.dashboard-card { margin: auto; width: min(100%, 460px); padding: 36px; text-align: center; background: var(--surface); border: 1px solid var(--line); border-radius: 28px; box-shadow: var(--soft-shadow); }
.dashboard-icon { display: inline-grid; place-items: center; width: 62px; height: 62px; background: var(--lavender); border-radius: 20px; margin-bottom: 16px; }
.dashboard-card h1 { font-size: 30px; font-weight: 800; letter-spacing: -1.4px; }
.dashboard-card p { margin: 10px 0 24px; color: var(--muted); line-height: 1.6; }

@media (min-width: 640px) {
  .auth-shell { padding: 40px 24px calc(40px + env(safe-area-inset-bottom, 0px)); }
  .auth-layout { max-width: 520px; }
}
@media (min-width: 1024px) {
  .auth-shell { padding-inline: 40px; }
  .auth-layout { max-width: 1024px; }
}
@media (min-width: 1280px) {
  .auth-layout { max-width: 1152px; }
}
@media (min-width: 1536px) {
  .auth-layout { max-width: 1320px; }
}
@media (max-width: 1023px) {
  .auth-layout { display: flex; flex-direction: column; align-items: stretch; }
  .brand-area { margin-bottom: 24px; }
  .intro-area { margin-bottom: 18px; }
  .heading-break { display: none; }
  .heading-sparkle { width: 23px; height: 23px; }
  .intro-area p { font-size: 14px; margin-top: 8px; color: #59554f; }
  .eyebrow { margin-bottom: 7px; }
  .preview-area { width: 100%; margin-bottom: 20px; }
  .brand-area { order: 0; }
  .intro-area { order: 1; }
  .preview-area { order: 2; }
  .form-area { order: 3; }
  .preview-frame { padding: 12px; border-radius: 18px; }
  .preview-heading { font-size: 11px; margin-bottom: 8px; }
  .preview-heading svg { width: 14px; height: 14px; }
  .bento-grid { grid-template-columns: minmax(0, 1fr) auto; gap: 0; background: var(--surface); border: 1px solid var(--line); border-radius: 13px; }
  .preview-card { border: 0; border-radius: 0; box-shadow: none; padding: 10px 12px; background: transparent; }
  .preview-card h2 { font-size: 13px; margin-bottom: 6px; }
  .schedule-card, .note-card { display: none; }
  .progress-row { margin-bottom: 5px; }
  .task-list { gap: 3px; }
  .task { font-size: 11px; }
  .task input { width: 14px; height: 14px; }
  .streak-card { border-left: 1px solid var(--line); align-self: center; padding: 10px 8px; }
  .streak-value { margin-top: 5px; gap: 4px; flex-direction: column; }
  .streak-value strong { font-size: 15px; }
  .flame-icon { width: 34px; height: 34px; border-radius: 11px; }
  .flame-icon svg { width: 22px; height: 22px; }
  .streak-days { gap: 3px; margin-top: 7px; }
  .streak-day i { width: 7px; height: 7px; }
  .streak-day small { font-size: 8px; }
  .auth-controls { max-width: none; }
  .desktop-divider { display: none; }
  .mobile-divider { display: inline; }
  .divider { margin: 13px 0; }
  .divider { align-items: center; }
  .mobile-divider { display: inline-flex; align-items: center; line-height: 1; }
  .form-fields { gap: 12px; }
  form > .primary-button { margin-top: 16px; }
  .mode-switch { margin-top: 13px; }
}
@media (max-width: 379px) {
  .preview-frame { padding: 10px; }
  .preview-card { padding-inline: 7px; }
  .streak-card { padding-inline: 5px; min-width: 0; }
  .streak-card .streak-days { gap: 1px; }
  .streak-card .streak-day small { font-size: 8px; }
  .bento-grid { grid-template-columns: minmax(0, 1fr) minmax(0, .9fr); }
  .task { gap: 4px; }
}

@media (min-width: 1024px) and (max-height: 780px) {
  .auth-shell { padding-block: clamp(12px, 2.5vh, 20px); }
  .brand-area { margin-bottom: clamp(12px, 2.3vh, 18px); }
  .brand-area .brand-mark { width: 38px; height: 38px; }
  .intro-area { margin-bottom: clamp(12px, 2.3vh, 18px); }
  .eyebrow { margin-bottom: 7px; }
  .intro-area h1 { font-size: clamp(2rem, 6.2vh, 3rem); }
  .intro-area p { margin-top: 8px; line-height: 1.5; font-size: clamp(14px, 2.3vh, 16px); }
  .google-button, .primary-button { min-height: 44px; }
  .divider { margin-block: 11px; }
  .form-fields { gap: 9px; }
  .field { gap: 3px; }
  .field input:not([type="checkbox"]) { height: 42px; }
  .eye-button { top: 1px; height: 40px; }
  form > .primary-button { margin-top: 12px; }
  .mode-switch { margin-top: 9px; }
  .preview-frame { padding-block: clamp(16px, 3vh, 24px); }
  .preview-heading { margin-bottom: 12px; }
  .preview-card { padding-block: clamp(10px, 2vh, 16px); }
  .preview-card h2 { margin-bottom: 8px; }
  .task-list { gap: 5px; }
  .progress-row { margin-bottom: 8px; }
  .schedule-slot { padding-block: 5px; }
  .sticky-note { margin-top: 11px; padding-block: 12px 8px; }
  .streak-value { margin-top: 10px; }
}
@media (min-width: 1024px) and (max-height: 680px) {
  .auth-layout:has(#nickname) .brand-area,
  .auth-layout:has(#nickname) .intro-area { margin-bottom: 8px; }
  .auth-layout:has(#nickname) .intro-area h1 { font-size: clamp(2rem, 5.4vh, 2.4rem); }
  .auth-layout:has(#nickname) .form-fields { gap: 6px; }
  .auth-layout:has(#nickname) .field input:not([type="checkbox"]) { height: 40px; }
  .auth-layout:has(#nickname) .eye-button { height: 38px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}

/* Journal atmosphere stays within the login page. */
.journal-auth {
  --auth-dot: rgb(111 98 78 / 30%);
  --auth-highlight: rgb(221 207 126 / 53%);
  --auth-glow-sage: #a9c6a0;
  --auth-glow-peach: #efb895;
  --auth-glow-lavender: #c6b1df;
  position: relative; isolation: isolate; overflow-x: clip;
  color: var(--ink);
  background-color: var(--paper);
  background-image: radial-gradient(var(--auth-dot) .9px, transparent .9px);
  background-size: 19px 19px;
}
.journal-auth[data-theme="dark"] {
  color-scheme: dark;
  --paper: #1e1d1b; --surface: #2a2825; --white: #2a2825; --line: #3b3833;
  --ink: #f4efe6; --muted: #b5aea2; --sage-light: #39483a; --peach: #503b32;
  --lavender: #453b50; --butter: #594b2b; --error: #f2a79b;
  --auth-dot: rgb(205 185 152 / 21%); --auth-highlight: rgb(153 143 75 / 45%);
  --auth-glow-sage: #587452; --auth-glow-peach: #805541; --auth-glow-lavender: #67547e;
}
.auth-atmosphere { position: absolute; inset: 0; z-index: -1; pointer-events: none; overflow: clip; }
.auth-glow { position: absolute; display: block; width: min(34vw, 470px); aspect-ratio: 1; border-radius: 50%; filter: blur(65px); opacity: .17; }
.glow-sage { background: var(--auth-glow-sage); left: 5%; top: 18%; }
.glow-peach { background: var(--auth-glow-peach); right: 5%; bottom: 7%; }
.glow-lavender { background: var(--auth-glow-lavender); right: 20%; top: 6%; opacity: .13; }
.auth-doodle { position: absolute; width: 76px; color: var(--muted); opacity: .24; }
.doodle-left { left: 2%; bottom: 14%; }
.doodle-right { right: 2%; top: 15%; width: 58px; }
.auth-theme-toggle {
  position: absolute; top: max(14px, env(safe-area-inset-top, 0px)); right: max(18px, 2.5vw);
  width: 38px; height: 38px; display: grid; place-items: center; border-radius: 50%;
  border: 1px solid var(--line); color: var(--ink); background: var(--surface); box-shadow: var(--soft-shadow);
}
.auth-theme-toggle:hover { background: var(--sage-light); }
.heading-highlight { position: relative; isolation: isolate; }
.heading-highlight::after {
  content: ""; position: absolute; z-index: -1; left: -3%; right: -3%; bottom: 2%; height: 29%;
  background: var(--auth-highlight); border-radius: 45% 20% 35% 25%; transform: rotate(-2deg);
}
.journal-auth .preview-frame { isolation: isolate; }
.preview-card-heading { display: flex; align-items: flex-start; gap: 6px; justify-content: space-between; }
.preview-hint { color: var(--sage-deep); border: 1px solid var(--line); background: var(--surface); border-radius: 20px; padding: 2px 5px; font-size: 9px; white-space: nowrap; }
.preview-complete { color: #b88247; flex: none; }
.preview-tape { position: absolute; top: -5px; left: 35%; width: 64px; height: 13px; transform: rotate(-6deg); background: var(--auth-highlight); border-radius: 2px; pointer-events: none; }
.sticky-note::before { content: ""; position: absolute; top: -5px; left: 9px; width: 25px; height: 9px; transform: rotate(-10deg); background: var(--auth-highlight); pointer-events: none; }
.preview-float {
  position: absolute; z-index: 2; display: none; align-items: center; gap: 5px; padding: 5px 9px;
  border: 1px solid var(--line); border-radius: 20px; background: var(--surface); color: var(--ink);
  font-size: 11px; font-weight: 700; box-shadow: var(--soft-shadow); text-decoration: none;
}
.float-focus { right: 12px; top: -16px; }
.float-mood { left: 12px; bottom: -15px; }
.journal-auth[data-theme="dark"] .preview-frame { background: linear-gradient(135deg, #35303c, #3d3029); border-color: var(--line); }
.journal-auth[data-theme="dark"] .sticky-note, .journal-auth[data-theme="dark"] .flame-icon { border-color: var(--line); background: var(--butter); }
.journal-auth[data-theme="dark"] .sticky-note svg, .journal-auth[data-theme="dark"] .schedule-slot small { color: var(--muted); }
.journal-auth[data-theme="dark"] .progress-track { background: var(--line); }
.journal-auth[data-theme="dark"] .intro-area p, .journal-auth[data-theme="dark"] .mode-switch button, .journal-auth[data-theme="dark"] .eyebrow { color: var(--muted); }
.journal-auth[data-theme="dark"] .preview-hint { color: var(--ink); }
.journal-auth[data-theme="dark"] .brand-mark { color: #624638; }
@media (min-width: 1024px) {
  .preview-float { display: inline-flex; }
  .preview-card:nth-child(2) { transform: rotate(.5deg); }
}
@media (max-width: 1023px) {
  .auth-glow, .auth-doodle, .preview-tape { display: none; }
  .auth-theme-toggle { top: 10px; right: 12px; width: 34px; height: 34px; }
}
@media (prefers-reduced-motion: no-preference) {
  .auth-glow { animation: auth-drift 15s ease-in-out infinite alternate; }
  .glow-peach { animation-delay: -5s; }
  .glow-lavender { animation-delay: -9s; }
  .heading-sparkle { animation: auth-sparkle 5s ease-in-out infinite; transform-origin: center; }
  .auth-layout > .brand-area, .auth-layout > .intro-area, .auth-layout > .preview-area, .auth-layout > .form-area { animation: auth-enter .5s ease-out both; }
  .auth-layout > .intro-area { animation-delay: .06s; }
  .auth-layout > .preview-area { animation-delay: .12s; }
  .auth-layout > .form-area { animation-delay: .16s; }
  .preview-float { animation: auth-float 6s ease-in-out infinite; }
  .float-mood { animation-delay: -3s; }
  .preview-card { transition: transform .2s ease, box-shadow .2s ease; }
  .preview-card:hover, .preview-card:nth-child(2):hover { transform: translateY(-4px); box-shadow: 0 8px 18px rgb(65 51 32 / 12%); }
  .sticky-note { transition: transform .2s ease; }
  .note-card:hover .sticky-note { transform: rotate(0) translateY(-2px); }
  .preview-complete { animation: auth-pop .35s ease-out both; }
  .preview-hint { animation: auth-hint 3s ease-in-out infinite; }
  .google-button:hover, .primary-button:hover { transform: translateY(-2px); }
  .google-button:active, .primary-button:active { transform: translateY(1px); }
  @keyframes auth-drift { to { transform: translate(18px, -12px) scale(1.08); } }
  @keyframes auth-sparkle { 0%, 75%, 100% { transform: rotate(0); } 82% { transform: rotate(-9deg) scale(1.08); } 90% { transform: rotate(7deg); } }
  @keyframes auth-enter { from { opacity: 0; transform: translateY(9px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes auth-float { 50% { transform: translateY(-4px); } }
  @keyframes auth-pop { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: scale(1); } }
  @keyframes auth-hint { 50% { box-shadow: 0 0 0 3px rgb(142 168 138 / 15%); } }
}
```
