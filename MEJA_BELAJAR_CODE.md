# Meja Belajar — kode lengkap

## app/dashboard/page.tsx

```tsx
import { LearningDesk } from "@/components/dashboard/learning-desk";

export default function DashboardPage() {
  return <LearningDesk />;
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
```

## app/layout.tsx

```tsx
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { APP_NAME } from "@/config/constants";
import "./globals.css";
import "./desk.css";

const jakarta = localFont({
  src: [
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff2", weight: "500" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff2", weight: "600" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2", weight: "700" },
    { path: "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff2", weight: "800" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: APP_NAME,
  description: "Buku journey untuk kegiatan, jadwal belajar, dan catatan harianmu.",
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#FAF9F6" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body className={jakarta.className}>{children}</body></html>;
}
```

## app/page.tsx

```tsx
import { AuthForm } from "@/components/auth-form";
import { BrandLogo } from "@/components/brand-logo";
import { DashboardPreview } from "@/components/dashboard-preview";
import { Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <main className="auth-shell">
      <div className="auth-layout">
      <header className="brand-area"><BrandLogo /></header>
      <section className="intro-area">
        <div className="eyebrow"><span /> JOURNAL HARIAN</div>
        <h1>Atur Harimu<br className="heading-break" /> <span className="heading-end">Lebih Seru <Sparkles className="heading-sparkle" size={31} aria-hidden="true" /></span></h1>
        <p>Tracker kegiatan, jadwal belajar, dan catatan cepat dalam satu buku journey yang hangat.</p>
      </section>
      <aside className="preview-area"><DashboardPreview /></aside>
      <div className="form-area"><AuthForm /></div>
      </div>
    </main>
  );
}
```

## components/auth-form.tsx

```tsx
"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { loadDeskData, saveDeskData } from "@/lib/storage";

type Errors = { email?: string; password?: string };

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M43.6 24.5c0-1.5-.1-2.8-.4-4.2H24v8h11.1a9.5 9.5 0 0 1-4.1 6.2v5.2h6.6c3.9-3.6 6-8.8 6-15.2Z" />
      <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.6-5l-6.6-5.2c-1.8 1.2-4.1 2-7 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20.5 20.5 0 0 0 24 44Z" />
      <path fill="#FBBC05" d="M12.6 27.4a12.4 12.4 0 0 1 0-7.8v-5.3H5.8a20.1 20.1 0 0 0 0 18.4l6.8-5.3Z" />
      <path fill="#EA4335" d="M24 11.2c3 0 5.6 1 7.7 3l5.8-5.8A19.5 19.5 0 0 0 24 3C16 3 9.1 7.6 5.8 14.3l6.8 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z" />
    </svg>
  );
}

export function AuthForm() {
  const router = useRouter();
  const [register, setRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  function enterDashboard() {
    setLoading(true);
    window.setTimeout(() => router.push("/dashboard"), 650);
  }

  function login() {
    // TODO: Supabase Auth
    enterDashboard();
  }

  function registerAccount() {
    // TODO: Supabase Auth
    const data = loadDeskData(new Date());
    saveDeskData({ ...data, nickname: name.trim() || "Teman" });
    enterDashboard();
  }

  function signInWithGoogle() {
    // TODO: Supabase Auth
    enterDashboard();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Masukkan alamat email yang valid, ya.";
    }
    if (password.length < 6) nextErrors.password = "Password minimal 6 karakter, ya.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    if (register) registerAccount();
    else login();
  }

  function toggleMode() {
    setRegister(!register);
    setErrors({});
    setVisible(false);
  }

  return (
    <div className="auth-controls">
      <button className="google-button" type="button" onClick={signInWithGoogle} disabled={loading}>
        <GoogleIcon /> Lanjut dengan Google
      </button>
      <div className="divider"><span className="desktop-divider">atau masuk dengan email</span><span className="mobile-divider">atau</span></div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-fields" key={register ? "register" : "login"}>
          {register && (
            <div className="field">
              <label htmlFor="nickname">Nama Panggilan <span className="optional">(opsional)</span></label>
              <input id="nickname" autoComplete="nickname" value={name} onChange={e => setName(e.target.value)} placeholder="Nama kamu" />
            </div>
          )}
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nama@email.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
            {errors.email && <p className="field-error" id="email-error" role="alert">{errors.email}</p>}
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <div className="password-wrap">
              <input id="password" type={visible ? "text" : "password"} autoComplete={register ? "new-password" : "current-password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Minimal 6 karakter" aria-invalid={!!errors.password} aria-describedby={errors.password ? "password-error" : undefined} />
              <button type="button" className="eye-button" onClick={() => setVisible(!visible)} aria-label={visible ? "Sembunyikan password" : "Tampilkan password"} aria-pressed={visible}>
                {visible ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
            {errors.password && <p className="field-error" id="password-error" role="alert">{errors.password}</p>}
          </div>
        </div>
        <button type="submit" className="primary-button" disabled={loading}>
          {loading ? <><LoaderCircle className="spin" size={19} /> Sebentar...</> : register ? "Daftar Akun" : "Masuk"}
        </button>
      </form>
      <p className="mode-switch">{register ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
        <button type="button" onClick={toggleMode} disabled={loading}>{register ? "Masuk" : "Daftar"}</button>
      </p>
    </div>
  );
}
```

## app/desk.css

```css
.desk-root {
  --desk: #f3ece1;
  --desk-line: #dfd4c4;
  --desk-note: #f9e9a6;
  --desk-note-ink: #493c24;
  --desk-note-line: #dfca7c;
  --desk-card: #fffdf9;
  --desk-pill: #f9f5ed;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  color: var(--ink);
  background-color: var(--paper);
  background-image: radial-gradient(rgb(111 98 78 / 27%) 1px, transparent 1px);
  background-size: 19px 19px;
}

.desk-root[data-theme="dark"] {
  color-scheme: dark;
  --paper: #1e1d1b;
  --surface: #2a2825;
  --white: #2a2825;
  --line: #3b3833;
  --ink: #f4efe6;
  --muted: #b5aea2;
  --desk: #252320;
  --desk-line: #403a32;
  --desk-card: #2a2825;
  --desk-pill: #34312c;
  --desk-note: #594b2b;
  --desk-note-ink: #f8e8b2;
  --desk-note-line: #75623a;
  --sage-light: #39483a;
  --peach: #503b32;
  --lavender: #453b50;
  --soft-shadow: 0 3px 12px rgb(0 0 0 / 18%);
  background-image: radial-gradient(rgb(205 185 152 / 19%) 1px, transparent 1px);
}

.desk-header { flex-shrink: 0; border-bottom: 1px solid var(--line); background: var(--surface); }
.desk-header-inner {
  width: 100%; max-width: 1024px; min-height: 76px; margin: auto;
  padding-inline: clamp(16px, 3vw, 40px);
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
}
.brand-link { color: inherit; text-decoration: none; }
.desk-header .brand-logo { font-size: 19px; gap: 9px; }
.desk-header .brand-mark { width: 37px; height: 37px; border-radius: 12px; background: #f6d5c3; }
.desk-header .brand-mark svg { width: 21px; height: 21px; }
.desk-header-actions { display: flex; align-items: center; gap: 12px; min-width: 0; }
.avatar {
  width: 34px; height: 34px; flex: 0 0 auto; display: grid; place-items: center;
  border-radius: 50%; background: var(--sage-light); border: 1px solid var(--line);
  font-size: 13px; font-weight: 800; color: var(--ink);
}
.header-name { font-size: 14px; font-weight: 700; max-width: 160px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.icon-button, .exit-button, .desk-add-button, .choice-button {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  border: 1px solid var(--line); background: var(--surface); color: var(--ink);
  border-radius: 999px; font-weight: 700; text-decoration: none;
}
.icon-button { width: 36px; height: 36px; }
.exit-button { min-height: 36px; padding: 0 13px; font-size: 13px; }
.icon-button:hover, .exit-button:hover, .desk-add-button:hover, .choice-button:hover { background: var(--desk-pill); }

.desk-main {
  flex: 1; display: flex; flex-direction: column; justify-content: center;
  width: 100%; max-width: 1024px; min-width: 0; margin: 0 auto;
  padding: clamp(24px, 3vw, 48px) clamp(16px, 3vw, 40px) calc(clamp(32px, 4vw, 56px) + env(safe-area-inset-bottom, 0px));
}
.desk-welcome { text-align: center; margin-bottom: 25px; }
.desk-welcome h1 { font-size: clamp(27px, 3.2vw, 48px); font-weight: 800; letter-spacing: -.025em; line-height: 1.2; }
.desk-welcome h1 svg { display: inline-block; color: #c39854; vertical-align: 2px; }
.desk-welcome p { color: var(--muted); font-size: 14px; margin-top: 7px; line-height: 1.5; }
.desk-surface {
  background: var(--desk); border: 1px solid var(--desk-line); border-radius: 28px;
  padding: clamp(24px, 2.5vw, 40px) clamp(24px, 3vw, 48px) clamp(28px, 3vw, 44px); box-shadow: var(--soft-shadow);
}
.desk-surface-title { font-size: 16px; font-weight: 800; letter-spacing: -.5px; margin-bottom: 15px; }
.desk-grid {
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.22fr) minmax(0, 1fr);
  grid-template-rows: auto auto auto; gap: clamp(20px, 1.6vw, 28px) clamp(24px, 2vw, 36px); align-items: stretch;
}
.lamp-control { grid-column: 1; grid-row: 1 / 3; }
.coffee-control { grid-column: 1; grid-row: 3; }
.book-area { grid-column: 2; grid-row: 1 / 4; }
.nearest-card { grid-column: 3; grid-row: 1; }
.desk-note { grid-column: 3; grid-row: 2; }
.desk-streak { grid-column: 3; grid-row: 3; }
.desk-art-button {
  border: 0; background: transparent; color: var(--ink); display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 4px; width: 100%; border-radius: 18px;
}
.desk-art-button:hover .art-pill { background: var(--sage-light); }
.lamp-art { width: min(100%, 180px); height: auto; overflow: visible; }
.lamp-beam { opacity: .55; }
[data-theme="dark"] .lamp-beam { opacity: 1; filter: drop-shadow(0 0 12px #e8b75888); }
.art-pill {
  display: inline-flex; align-items: center; justify-content: center; padding: 4px 10px;
  border: 1px solid var(--desk-line); border-radius: 999px; background: var(--desk-pill);
  font-size: 11px; font-weight: 700; white-space: nowrap;
}
.coffee-art { width: min(100%, 125px); height: auto; }
.coffee-label { display: flex; align-items: center; justify-content: center; gap: 7px; flex-wrap: wrap; }
.coffee-label strong { font-size: 12px; }
.steam { opacity: .5; transform-origin: center; }
.steam-running .steam { animation: steam-rise 2s ease-in-out infinite; }
@keyframes steam-rise {
  0%, 100% { opacity: .35; transform: translateY(1px); }
  50% { opacity: .9; transform: translateY(-4px); }
}

.book-area { display: flex; flex-direction: column; align-items: center; justify-content: center; min-width: 0; padding: 12px 0; perspective: 900px; }
.book-illustration {
  position: relative; display: block; width: min(clamp(175px, 15vw, 245px), 74%); aspect-ratio: .76;
  background: none; border: 0; padding: 0; transform: rotate(-5deg);
  transition: transform .3s ease, filter .3s ease; filter: drop-shadow(4px 9px 7px rgb(64 47 27 / 22%));
  transform-style: preserve-3d;
}
.book-illustration:hover { transform: translateY(-5px) rotate(0); filter: drop-shadow(5px 13px 9px rgb(64 47 27 / 25%)); }
.book-pages {
  position: absolute; inset: 5px -3px -5px 5px; border-radius: 5px 10px 9px 5px;
  background: repeating-linear-gradient(0deg, #e5d7bb 0 2px, #f8ecd4 2px 4px);
  border: 2px solid #52694f;
}
.book-cover {
  position: absolute; inset: 0; border-radius: 6px 10px 9px 6px; border: 2px solid #52694f;
  background-image: repeating-linear-gradient(90deg, #ffffff08 0 1px, transparent 1px 3px),
    repeating-linear-gradient(0deg, #263b2710 0 1px, transparent 1px 4px),
    linear-gradient(115deg, #839a79, #6e896b 65%, #627c60);
  box-shadow: inset 5px 0 8px #41563c55, inset -3px 0 3px #40553d55;
  transform-origin: left center;
}
.book-spine { position: absolute; top: 0; bottom: 0; left: 8px; width: 2px; background: #52694f88; }
.book-elastic { position: absolute; top: -2px; bottom: -2px; right: 15px; width: 9px; background: #486348; border-inline: 1px solid #3e583e; box-shadow: 2px 0 3px #34443255; }
.book-patch {
  position: absolute; top: 31%; left: 22%; width: 57%; padding: 9px 3px;
  border-radius: 5px; border: 1px dashed #a59776; outline: 3px solid #efe2c8;
  background: #efe2c8; color: #574b35; font-size: clamp(13px, 1.6vw, 20px);
  font-weight: 800; line-height: 1.25; text-align: center; transform: rotate(-2deg);
}
[data-theme="dark"] .book-patch { background: #c8b99a; outline-color: #c8b99a; border-color: #97886b; color: #423929; }
[data-theme="dark"] .book-pages { background: repeating-linear-gradient(0deg, #b6a889 0 2px, #cbbd9f 2px 4px); }
.book-stars { position: absolute; top: 13%; left: 13%; display: flex; align-items: flex-start; gap: 2px; color: #f4d696; }
.book-stars svg { stroke: #ad8951; }
.book-ribbon {
  position: absolute; bottom: -17px; left: 15%; width: 15px; height: 25px; background: #405f42;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%);
}
.book-opening .book-illustration { animation: book-lift .52s ease forwards; }
.book-opening .book-cover { animation: cover-open .52s ease forwards; }
@keyframes book-lift { to { transform: translateY(-6px) rotate(0) scale(1.06); } }
@keyframes cover-open { 55% { transform: rotateY(0); } to { transform: rotateY(-28deg); } }
.desk-primary {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  border: 1px solid var(--sage-deep); background: var(--sage-deep); color: #fff;
  border-radius: 999px; min-height: 41px; padding: 0 19px; font-weight: 700;
  font-size: 14px; text-decoration: none; box-shadow: 0 3px 8px rgb(58 82 53 / 20%);
}
.desk-primary:hover { background: var(--sage-deep-hover); }
.book-open-button { white-space: nowrap; margin-top: 30px; }

.desk-card {
  min-width: 0; padding: 14px 16px; border-radius: 17px;
  background: var(--desk-card); border: 1px solid var(--line); box-shadow: var(--soft-shadow);
}
.desk-card h2, .desk-note h2 { display: flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 800; letter-spacing: -.3px; }
.nearest-card .schedule-time { display: block; font-size: 22px; line-height: 1.2; margin-top: 7px; }
.nearest-card p { font-size: 13px; line-height: 1.4; margin-top: 3px; overflow-wrap: anywhere; }
.nearest-badge { display: inline-block; border-radius: 999px; background: var(--peach); padding: 3px 8px; font-size: 10px; font-weight: 700; margin-top: 7px; }
.schedule-color-sage { background: var(--sage-light); }
.schedule-color-peach { background: var(--peach); }
.schedule-color-lavender { background: var(--lavender); }
.card-muted { color: var(--muted); }
.desk-note {
  position: relative; display: flex; flex-direction: column; gap: 8px;
  background: var(--desk-note); color: var(--desk-note-ink);
  border: 1px solid var(--desk-note-line); border-radius: 6px 6px 15px 6px;
  min-width: 0; width: 100%; padding: 16px 14px 12px; box-shadow: var(--soft-shadow);
}
.desk-note-pin { position: absolute; top: -11px; left: 50%; transform: translateX(-50%) rotate(12deg); fill: #dbbc73; color: #836832; }
.note-edit-button, .desk-note textarea {
  display: block; width: 100%; text-align: left; color: inherit; font-size: 13px; line-height: 1.5;
  background: transparent; border: 0; padding: 5px 0 0; overflow-wrap: anywhere;
}
.desk-note textarea {
  min-height: 65px; resize: none; border: 1px dashed var(--desk-note-line);
  border-radius: 7px; padding: 6px 8px;
}
.desk-note textarea:focus, .desk-note textarea:focus-visible {
  outline: none; border-color: #978044; box-shadow: 0 0 0 2px rgb(151 128 68 / 20%);
}
.desk-streak h2 strong { font-size: 18px; }
.streak-heading { display: grid; gap: 1px; }
.streak-heading > span { font-size: 12px; color: var(--muted); }
.desk-flame { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--peach); color: #db8758; }
.desk-streak .streak-days { margin-top: 10px; }
.desk-streak .streak-day.active i { background: #789471; }
.desk-streak .streak-day:not(.active) i { background: var(--line); }
.desk-add-wrap { display: flex; justify-content: center; margin-top: 20px; }
.desk-add-button { min-height: 39px; padding: 0 16px; font-size: 13px; }

.desk-dialog {
  color: var(--ink); background: var(--surface); border: 1px solid var(--line);
  border-radius: 24px; padding: 0; width: min(420px, calc(100% - 32px)); max-height: calc(100% - 40px);
  box-shadow: 0 15px 50px rgb(0 0 0 / 18%);
}
.desk-dialog::backdrop { background: rgb(32 29 24 / 43%); }
.dialog-content { padding: 22px; }
.dialog-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
.dialog-heading h2 { font-size: 20px; font-weight: 800; letter-spacing: -.7px; }
.dialog-description { color: var(--muted); font-size: 14px; margin-bottom: 14px; }
.duration-options, .dialog-actions, .color-options { display: flex; flex-wrap: wrap; gap: 8px; }
.choice-button { min-height: 36px; padding: 0 12px; font-size: 12px; }
.choice-button[aria-pressed="true"], .color-choice[aria-pressed="true"] { outline: 2px solid var(--sage); outline-offset: 1px; }
.timer-display { font-size: 42px; font-weight: 800; text-align: center; font-variant-numeric: tabular-nums; margin: 17px 0; }
.dialog-actions { justify-content: center; }
.quick-form { display: grid; gap: 14px; }
.quick-form label { display: grid; gap: 5px; font-size: 13px; font-weight: 700; }
.quick-form input {
  width: 100%; min-width: 0; height: 42px; padding: 0 11px; border: 1px solid var(--line);
  border-radius: 11px; color: var(--ink); background: var(--desk-card);
}
.color-options { border: 0; padding: 0; margin: 0; }
.color-options legend { font-size: 13px; font-weight: 700; margin-bottom: 6px; }
.color-choice { border: 1px solid var(--line); color: var(--ink); padding: 6px 10px; border-radius: 99px; font-size: 12px; font-weight: 700; }
.color-sage { background: var(--sage-light); }
.color-peach { background: var(--peach); }
.color-lavender { background: var(--lavender); }

.journey-main { flex: 1; display: grid; place-items: center; padding: 32px 16px calc(32px + env(safe-area-inset-bottom, 0px)); }
.journey-placeholder {
  width: min(100%, 480px); border: 1px solid var(--line); background: var(--surface);
  border-radius: 28px; padding: 32px; text-align: center; box-shadow: var(--soft-shadow);
}
.journey-placeholder-icon { display: inline-grid; place-items: center; width: 62px; height: 62px; border-radius: 20px; background: var(--sage-light); margin-bottom: 16px; }
.journey-placeholder h1 { font-size: 26px; font-weight: 800; letter-spacing: -.9px; }
.journey-placeholder p { color: var(--muted); line-height: 1.65; font-size: 14px; margin: 10px 0 20px; }

@media (min-width: 1024px) {
  .theme-header-button { display: none; }
}

@media (min-width: 1280px) {
  .desk-main, .desk-header-inner { max-width: 1152px; }
}
@media (min-width: 1536px) {
  .desk-main, .desk-header-inner { max-width: 1380px; }
}

@media (max-width: 1023px) {
  .desk-header-inner { max-width: 760px; min-height: 60px; }
  .desk-header .brand-logo { font-size: 17px; }
  .desk-header-actions { gap: 7px; }
  .header-name { display: none; }
  .exit-button { width: 35px; height: 35px; padding: 0; }
  .exit-button span { display: none; }
  .desk-main { max-width: 760px; margin: 0 auto; padding-top: 24px; justify-content: flex-start; }
  .desk-welcome { margin-bottom: 17px; }
  .desk-welcome h1 { font-size: clamp(27px, 3.2vw, 36px); }
  .desk-welcome h1 svg { width: 19px; height: 19px; }
  .desk-welcome p { font-size: 12px; }
  .desk-surface { background: transparent; border: 0; padding: 0; box-shadow: none; }
  .desk-surface-title, .lamp-control { display: none; }
  .desk-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: auto auto auto; gap: 20px 12px; }
  .book-area {
    grid-column: 1 / -1; grid-row: 1; background: var(--desk); border: 1px solid var(--desk-line);
    border-radius: 22px; padding: 18px 12px; gap: 0; box-shadow: var(--soft-shadow);
  }
  .book-open-button { margin-top: 23px; }
  .book-illustration { width: clamp(96px, 28vw, 130px); }
  .book-patch { font-size: 12px; padding: 5px 2px; }
  .book-elastic { right: 7px; width: 6px; }
  .book-stars svg:first-child { width: 15px; height: 15px; }
  .book-stars svg:last-child { width: 9px; height: 9px; }
  .book-ribbon { bottom: -11px; width: 10px; height: 17px; }
  .coffee-control { grid-column: 1; grid-row: 2; border: 1px solid var(--line); border-radius: 17px; background: var(--desk-card); box-shadow: var(--soft-shadow); }
  .coffee-trigger { height: 100%; min-height: 104px; padding: 9px; }
  .coffee-art { width: 65px; }
  .coffee-label { gap: 4px; }
  .coffee-label strong { font-size: 11px; }
  .art-pill { font-size: 10px; padding: 3px 7px; }
  .nearest-card { grid-column: 2; grid-row: 2; }
  .desk-note { grid-column: 1; grid-row: 3; height: 100%; }
  .desk-streak { grid-column: 2; grid-row: 3; height: 100%; }
  .desk-card { padding: 11px; }
  .desk-card h2, .desk-note h2 { font-size: 12px; gap: 4px; }
  .nearest-card .schedule-time { font-size: 18px; }
  .nearest-card p, .note-edit-button, .desk-note textarea { font-size: 12px; }
  .desk-note { padding: 13px 9px 9px; }
  .desk-streak h2 strong { font-size: 15px; }
  .desk-flame { width: 24px; height: 24px; flex-shrink: 0; }
  .desk-flame svg { width: 14px; height: 14px; }
  .desk-streak { padding-inline: 7px; }
  .desk-streak .streak-days { gap: 0; }
  .desk-streak .streak-day i { width: 7px; height: 7px; }
  .desk-streak .streak-day small { font-size: 10px; line-height: 1.15; }
}

@media (max-width: 379px) {
  .desk-grid { column-gap: 10px; }
  .desk-card { padding: 9px; }
  .desk-note { padding-inline: 8px; }
  .desk-streak { padding-inline: 5px; }
  .desk-streak .streak-day small { font-size: clamp(8px, 2.4vw, 9px); }
}

@media (min-width: 1024px) and (max-height: 780px) {
  .desk-header-inner { min-height: clamp(48px, 8vh, 62px); }
  .desk-main { padding-block: clamp(10px, 2vh, 16px) calc(clamp(16px, 3vh, 24px) + env(safe-area-inset-bottom, 0px)); }
  .desk-welcome { margin-bottom: clamp(10px, 2vh, 16px); }
  .desk-welcome h1 { font-size: clamp(26px, 5.2vh, 40px); }
  .desk-welcome p { margin-top: 3px; font-size: 13px; }
  .desk-surface { padding-block: clamp(12px, 2.4vh, 19px); }
  .desk-surface-title { margin-bottom: 8px; font-size: 14px; }
  .desk-grid { gap: clamp(10px, 1.7vh, 14px) clamp(20px, 2vw, 32px); }
  .lamp-art { width: min(100%, clamp(115px, 21vh, 160px)); }
  .coffee-art { width: min(100%, clamp(80px, 15vh, 110px)); }
  .book-area { padding-block: 5px; }
  .book-illustration { width: min(clamp(135px, 25vh, 190px), 74%); }
  .book-open-button { margin-top: 24px; }
  .desk-primary { min-height: 36px; }
  .desk-card { padding-block: clamp(8px, 1.5vh, 12px); }
  .desk-card h2, .desk-note h2 { font-size: 13px; }
  .nearest-card .schedule-time { font-size: 19px; margin-top: 3px; }
  .nearest-card p { margin-top: 1px; }
  .nearest-badge { margin-top: 4px; }
  .desk-note { padding-block: 12px 8px; gap: 4px; }
  .desk-flame { width: 25px; height: 25px; flex-shrink: 0; }
  .desk-streak h2 strong { font-size: 16px; }
  .desk-streak .streak-days { margin-top: 6px; }
  .desk-add-wrap { margin-top: clamp(10px, 1.8vh, 14px); }
  .desk-add-button { min-height: 36px; }
}
```

## app/journey/page.tsx

```tsx
import { JourneyPlaceholder } from "@/components/dashboard/journey-placeholder";

export default function JourneyPage() {
  return <JourneyPlaceholder />;
}
```

## components/dashboard/coffee-art.tsx

```tsx
export function CoffeeArt({ running }: { running: boolean }) {
  return (
    <svg className={"coffee-art" + (running ? " steam-running" : "")} viewBox="0 0 150 110" aria-hidden="true">
      <g className="steam" fill="none" stroke="#a99d89" strokeWidth="2.4" strokeLinecap="round">
        <path d="M55 35 Q48 27 55 19 T55 6" />
        <path d="M71 33 Q64 25 71 17 T71 3" />
        <path d="M87 36 Q80 28 87 21 T87 9" />
      </g>
      <ellipse cx="75" cy="96" rx="54" ry="9" fill="#78674e" opacity=".16" />
      <g stroke="#8b7765" strokeWidth="2.3">
        <path d="M106 49 Q132 43 130 60 Q129 75 108 74" fill="#e5cdb6" />
        <path d="M109 55 Q123 51 122 61 Q121 69 109 68" fill="#f3ece1" />
        <ellipse cx="73" cy="90" rx="48" ry="9" fill="#e3cbb5" />
        <path d="M33 51 Q34 88 57 91 Q73 97 91 89 Q109 80 110 51Z" fill="#f4dfc8" />
        <ellipse cx="71.5" cy="51" rx="38.5" ry="13" fill="#f9e8d5" />
        <ellipse cx="71.5" cy="52" rx="32" ry="9" fill="#78513a" />
        <path d="M47 51 Q65 43 90 50" fill="none" stroke="#bd9164" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
```

## components/dashboard/desk-dialog.tsx

```tsx
"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export function DeskDialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    return () => {
      dialog?.close();
      previous?.focus();
    };
  }, []);

  return (
    <dialog ref={ref} className="desk-dialog" onCancel={event => { event.preventDefault(); closeRef.current(); }}
      onClick={event => { if (event.target === event.currentTarget) closeRef.current(); }} aria-label={title}>
      <div className="dialog-content">
        <div className="dialog-heading"><h2>{title}</h2><button className="icon-button" type="button" onClick={onClose} aria-label="Tutup dialog"><X size={19} /></button></div>
        {children}
      </div>
    </dialog>
  );
}
```

## components/dashboard/desk-header.tsx

```tsx
"use client";

import Link from "next/link";
import { LogOut, Moon, Sun } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import type { Theme } from "@/lib/types";

export function DeskHeader({ nickname, theme, onToggleTheme }: {
  nickname: string;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  return (
    <header className="desk-header">
      <div className="desk-header-inner">
        <Link href="/dashboard" className="brand-link"><BrandLogo /></Link>
        <div className="desk-header-actions">
          <span className="avatar" aria-hidden="true">{nickname.charAt(0).toUpperCase()}</span>
          <span className="header-name">{nickname}</span>
          <button className="icon-button theme-header-button" type="button" onClick={onToggleTheme} aria-label={theme === "dark" ? "Aktifkan tema siang" : "Aktifkan tema malam"}>
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link className="exit-button" href="/" aria-label="Keluar"><LogOut size={17} /><span>Keluar</span></Link>
        </div>
      </div>
    </header>
  );
}
```

## components/dashboard/desk-lamp-toggle.tsx

```tsx
"use client";

import type { Theme } from "@/lib/types";

export function DeskLampToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  return (
    <button className="lamp-control desk-art-button" type="button" onClick={onToggle} aria-label={theme === "dark" ? "Nyalakan tema siang" : "Nyalakan tema malam"}>
      <svg className="lamp-art" viewBox="0 0 180 145" aria-hidden="true">
        <defs>
          <linearGradient id="lamp-light" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffe6a0" stopOpacity=".85" />
            <stop offset="1" stopColor="#ffe6a0" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="lamp-beam" d="M108 48 170 111 95 83 88 57Z" fill="url(#lamp-light)" />
        <ellipse cx="53" cy="132" rx="38" ry="5" fill="#77684e" opacity=".18" />
        <g stroke="#756c5e" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <path d="M47 122 29 77 66 36" fill="none" strokeWidth="8" />
          <path d="M47 122 29 77 66 36" fill="none" stroke="#c8bfab" strokeWidth="4" />
          <circle cx="29" cy="77" r="6" fill="#d7ceba" />
          <circle cx="66" cy="36" r="6" fill="#d7ceba" />
          <path d="M65 31 Q76 21 89 34 L111 56 Q102 69 83 73 L63 43 Q59 37 65 31Z" fill="#c7bda7" />
          <path d="M83 73 Q97 51 111 56 Q109 68 83 73Z" fill="#f6d995" />
          <path d="M31 121 Q53 115 71 121 L78 129 H25Z" fill="#b7ad98" />
        </g>
      </svg>
      <span className="art-pill">Tema ({theme === "dark" ? "Malam" : "Siang"})</span>
    </button>
  );
}
```

## components/dashboard/focus-coffee-timer.tsx

```tsx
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
```

## components/dashboard/journey-book-cover.tsx

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";

export function JourneyBookCover({ year }: { year: number | null }) {
  const router = useRouter();
  const [opening, setOpening] = useState(false);
  const timeout = useRef<number | null>(null);

  useEffect(() => () => { if (timeout.current !== null) window.clearTimeout(timeout.current); }, []);

  function openBook() {
    if (opening) return;
    setOpening(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timeout.current = window.setTimeout(() => router.push("/journey"), reduced ? 0 : 520);
  }

  return (
    <div className={"book-area" + (opening ? " book-opening" : "")}>
      <button className="book-illustration" type="button" onClick={openBook} aria-label="Buka buku Journey">
        <span className="book-ribbon" />
        <span className="book-pages" />
        <span className="book-cover">
          <span className="book-spine" />
          <span className="book-stars"><Sparkles size={22} fill="#f5d995" /><Sparkles size={13} fill="#f5d995" /></span>
          <span className="book-patch">Journey<br />{year ?? "····"}</span>
          <span className="book-elastic" />
        </span>
      </button>
      <button className="desk-primary book-open-button" type="button" onClick={openBook}>Buka Buku <ArrowRight size={17} /></button>
    </div>
  );
}
```

## components/dashboard/journey-placeholder.tsx

```tsx
"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useDesk } from "@/lib/use-desk";

export function JourneyPlaceholder() {
  const { data } = useDesk();
  return (
    <div className="desk-root" data-theme={data?.theme ?? "light"}>
      <header className="desk-header"><div className="desk-header-inner"><Link href="/dashboard" className="brand-link"><BrandLogo /></Link></div></header>
      <main className="journey-main">
        <section className="journey-placeholder">
          <span className="journey-placeholder-icon"><BookOpen size={32} /></span>
          <h1>Buku Journey Terbuka</h1>
          <p>Kalender penanda tanggal, checklist harian, jadwal belajar, dan catatan akan hadir di tahap berikutnya.</p>
          <Link className="desk-primary" href="/dashboard"><ArrowLeft size={18} /> Kembali ke Meja Belajar</Link>
        </section>
      </main>
    </div>
  );
}
```

## components/dashboard/learning-desk.tsx

```tsx
"use client";

import { useState } from "react";
import { Plus, Sparkles } from "lucide-react";
import { useDesk } from "@/lib/use-desk";
import { localDate } from "@/lib/mock-data";
import type { QuickItem } from "@/lib/types";
import { DeskHeader } from "./desk-header";
import { DeskLampToggle } from "./desk-lamp-toggle";
import { FocusCoffeeTimer } from "./focus-coffee-timer";
import { JourneyBookCover } from "./journey-book-cover";
import { NearestScheduleCard } from "./nearest-schedule-card";
import { QuickStickyNote } from "./quick-sticky-note";
import { StreakCard } from "./streak-card";
import { QuickAddModal } from "./quick-add-modal";

function greeting(hour: number) {
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}

export function LearningDesk() {
  const { data, now, updateData } = useDesk();
  const [adding, setAdding] = useState(false);
  const theme = data?.theme ?? "light";
  const today = now ? localDate(now) : "";
  const remaining = data?.tasks.filter(task => task.date === today && !task.done).length ?? 0;
  const dateLabel = now ? new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "short", year: "numeric" }).format(now) : "";

  function toggleTheme() {
    updateData({ theme: theme === "light" ? "dark" : "light" });
  }

  function addItem(item: QuickItem) {
    if (!data || !now) return;
    const id = globalThis.crypto?.randomUUID?.() ?? String(Date.now()) + Math.random().toString(36).slice(2);
    const date = localDate(now);
    if (item.kind === "task") {
      updateData({ tasks: [...data.tasks, { id, title: item.title, date, done: false, color: item.color }] });
    } else {
      updateData({ schedules: [...data.schedules, { id, title: item.title, date, time: item.time, color: item.color }] });
    }
    setAdding(false);
  }

  return (
    <div className="desk-root" data-theme={theme}>
      <DeskHeader nickname={data?.nickname || "Teman"} theme={theme} onToggleTheme={toggleTheme} />
      <main className="desk-main">
        <section className="desk-welcome">
          <h1>{now ? greeting(now.getHours()) : "Meja Belajar"} <Sparkles size={25} aria-hidden="true" /></h1>
          <p>{dateLabel || "Memuat tanggal..."} {now && <> · {remaining} kegiatan tersisa hari ini</>}</p>
        </section>
        <section className="desk-surface" aria-label="Meja Belajar">
          <h2 className="desk-surface-title">Meja Belajar</h2>
          <div className="desk-grid">
            <DeskLampToggle theme={theme} onToggle={toggleTheme} />
            <FocusCoffeeTimer />
            <JourneyBookCover year={now?.getFullYear() ?? null} />
            <NearestScheduleCard schedules={data?.schedules ?? []} now={now} />
            <QuickStickyNote note={data?.note ?? ""} onChange={note => updateData({ note })} />
            <StreakCard streak={data?.streak ?? 5} />
          </div>
        </section>
        <div className="desk-add-wrap">
          <button className="desk-add-button" type="button" onClick={() => setAdding(true)} disabled={!data}><Plus size={18} /> Tambah</button>
        </div>
      </main>
      {adding && <QuickAddModal onClose={() => setAdding(false)} onAdd={addItem} />}
    </div>
  );
}
```

## components/dashboard/nearest-schedule-card.tsx

```tsx
import { Clock3 } from "lucide-react";
import { localDate } from "@/lib/mock-data";
import type { StudySchedule } from "@/lib/types";

export function NearestScheduleCard({ schedules, now }: { schedules: StudySchedule[]; now: Date | null }) {
  const today = now ? localDate(now) : "";
  const time = now ? String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0") : "";
  const upcoming = now ? [...schedules]
    .filter(item => item.date > today || (item.date === today && item.time >= time))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0] : undefined;
  const previous = now && !upcoming ? [...schedules].filter(item => item.date === today)
    .sort((a, b) => b.time.localeCompare(a.time))[0] : undefined;
  const next = upcoming ?? previous;

  return (
    <article className="desk-card nearest-card">
      <h2><Clock3 size={17} /> Terdekat</h2>
      {next ? <>
        <strong className="schedule-time">{next.time}</strong>
        <p>{next.title}</p>
        <span className={"nearest-badge schedule-color-" + next.color}>{previous ? "Terakhir hari ini" : next.date === today ? "Terdekat" : "Berikutnya"}</span>
      </> : <p className="card-muted">Belum ada jadwal berikutnya.</p>}
    </article>
  );
}
```

## components/dashboard/quick-add-modal.tsx

```tsx
"use client";

import { useState, type FormEvent } from "react";
import type { PastelColor, QuickItem } from "@/lib/types";
import { DeskDialog } from "./desk-dialog";

export function QuickAddModal({ onClose, onAdd }: { onClose: () => void; onAdd: (item: QuickItem) => void }) {
  const [kind, setKind] = useState<QuickItem["kind"]>("task");
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("09:00");
  const [color, setColor] = useState<PastelColor>("sage");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) { setError("Isi judulnya dulu, ya."); return; }
    if (kind === "schedule" && !time) { setError("Pilih jam belajar dulu, ya."); return; }
    onAdd({ kind, title: title.trim(), time, color });
  }

  return (
    <DeskDialog title="Tambah kegiatan" onClose={onClose}>
      <form className="quick-form" onSubmit={submit}>
        <div className="duration-options" aria-label="Jenis kegiatan">
          <button type="button" className="choice-button" aria-pressed={kind === "task"} onClick={() => setKind("task")}>Tugas / Checklist</button>
          <button type="button" className="choice-button" aria-pressed={kind === "schedule"} onClick={() => setKind("schedule")}>Jadwal Belajar</button>
        </div>
        <label>Judul<input value={title} onChange={event => { setTitle(event.target.value); setError(""); }} maxLength={80} placeholder="Contoh: Review bab 4" /></label>
        {kind === "schedule" && <label>Jam<input type="time" value={time} onChange={event => setTime(event.target.value)} /></label>}
        <fieldset className="color-options">
          <legend>Warna</legend>
          {([["sage", "Sage"], ["peach", "Peach"], ["lavender", "Lavender"]] as const).map(([value, label]) => (
            <button type="button" key={value} className={"color-choice color-" + value} aria-pressed={color === value} onClick={() => setColor(value)}>{label}</button>
          ))}
        </fieldset>
        {error && <p className="field-error" role="alert">{error}</p>}
        <button className="desk-primary" type="submit">Simpan</button>
      </form>
    </DeskDialog>
  );
}
```

## components/dashboard/quick-sticky-note.tsx

```tsx
"use client";

import { useState } from "react";
import { NotebookText, Pin } from "lucide-react";

export function QuickStickyNote({ note, onChange }: { note: string; onChange: (note: string) => void }) {
  const [editing, setEditing] = useState(false);
  return (
    <article className="desk-note">
      <Pin className="desk-note-pin" size={19} aria-hidden="true" />
      <h2><NotebookText size={16} /> Catatan Cepat</h2>
      {editing
        ? <textarea autoFocus aria-label="Edit catatan cepat" value={note} maxLength={240} onChange={event => onChange(event.target.value)} onBlur={() => setEditing(false)} />
        : <button type="button" className="note-edit-button" onClick={() => setEditing(true)} aria-label="Edit catatan cepat">{note || "Klik untuk menulis catatan..."}</button>}
    </article>
  );
}
```

## components/dashboard/streak-card.tsx

```tsx
import { Flame } from "lucide-react";

export function StreakCard({ streak }: { streak: number }) {
  return (
    <article className="desk-card desk-streak">
      <h2><span className="desk-flame"><Flame size={18} fill="currentColor" /></span><span className="streak-heading"><span>Streak</span><strong>{streak} Hari</strong></span></h2>
      <div className="streak-days" aria-label={Math.min(streak, 7) + " dari 7 hari aktif"}>
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((day, index) => (
          <span key={day} className={"streak-day" + (index < streak ? " active" : "")} aria-hidden="true"><i /><small>{day}</small></span>
        ))}
      </div>
    </article>
  );
}
```

## lib/mock-data.ts

```typescript
import type { DeskData } from "./types";

export function localDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

export function createMockData(now: Date): DeskData {
  const date = localDate(now);
  return {
    nickname: "Teman",
    theme: "light",
    note: "Bawa buku latihan besok!",
    tasks: [
      { id: "review", title: "Review bab 3", date, done: true, color: "sage" },
      { id: "practice", title: "Latihan soal", date, done: false, color: "sage" },
      { id: "notes", title: "Rapikan catatan", date, done: false, color: "lavender" },
    ],
    schedules: [{ id: "math", title: "Latihan Matematika", date, time: "21:00", color: "peach" }],
    streak: 5,
  };
}
```

## lib/storage.ts

```typescript
import type { DeskData } from "./types";
import { createMockData } from "./mock-data";

const STORAGE_KEY = "aturharimu-desk-v1";

export function loadDeskData(now: Date): DeskData {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  const fallback = createMockData(now);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const saved: Partial<DeskData> = JSON.parse(raw);
    return {
      nickname: typeof saved.nickname === "string" ? saved.nickname : fallback.nickname,
      theme: saved.theme === "dark" ? "dark" : "light",
      note: typeof saved.note === "string" ? saved.note : fallback.note,
      tasks: Array.isArray(saved.tasks) ? saved.tasks : fallback.tasks,
      schedules: Array.isArray(saved.schedules) ? saved.schedules : fallback.schedules,
      streak: typeof saved.streak === "number" ? saved.streak : fallback.streak,
    };
  } catch {
    return fallback;
  }
}

export function saveDeskData(data: DeskData) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // The desk remains usable in memory when storage is unavailable.
  }
}
```

## lib/types.ts

```typescript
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
```

## lib/use-desk.ts

```typescript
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
```

## Tes localhost
Jalankan npm run dev dan buka http://localhost:3000/dashboard.
Periksa login dan dashboard pada viewport laptop dan mobile, termasuk tema dan editor catatan.
