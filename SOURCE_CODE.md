# AturHarimu — Kode sumber lengkap

```text
app/ (layout.tsx, globals.css, page.tsx, manifest.ts, icon.svg, dashboard/page.tsx)
components/ (brand-logo.tsx, auth-form.tsx, dashboard-preview.tsx)
config/constants.ts
package.json, package-lock.json, tsconfig.json, next-env.d.ts
next.config.ts, postcss.config.mjs, tailwind.config.ts, .gitignore
```

## package.json

```json
{
  "name": "aturharimu",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@fontsource/plus-jakarta-sans": "^5.3.1",
    "lucide-react": "^0.468.0",
    "next": "^15.5.0",
    "react": "^19.1.0",
    "react-dom": "^19.1.0"
  },
  "devDependencies": {
    "@types/node": "^22.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.7.0"
  }
}
```

## tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

## next-env.d.ts

```typescript
/// <reference types="next" />
/// <reference types="next/image-types/global" />
/// <reference path="./.next/types/routes.d.ts" />

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.
```

## next.config.ts

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {};
export default nextConfig;
```

## postcss.config.mjs

```javascript
export default {
  plugins: { tailwindcss: {}, autoprefixer: {} },
};
```

## tailwind.config.ts

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)", surface: "var(--surface)", ink: "var(--ink)",
        muted: "var(--muted)", line: "var(--line)", sage: "var(--sage)",
        peach: "var(--peach)", lavender: "var(--lavender)", butter: "var(--butter)",
      },
    },
  },
  plugins: [],
};
export default config;
```

## .gitignore

```text
node_modules/
.next/
out/
*.tsbuildinfo
.env*
!.env.example
```

## config/constants.ts

```typescript
export const APP_NAME = "AturHarimu";
```

## app/layout.tsx

```tsx
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { APP_NAME } from "@/config/constants";
import "./globals.css";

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
  min-height: 100vh;
}
button, input { font: inherit; }
button, a, input { -webkit-tap-highlight-color: transparent; }
button { cursor: pointer; }
button:disabled { cursor: wait; opacity: .75; }
:focus-visible { outline: 3px solid #587651; outline-offset: 3px; }

.auth-layout {
  width: min(1024px, calc(100% - 96px));
  min-height: 100vh;
  margin: 0 auto;
  padding: 64px 0;
  display: grid;
  grid-template-columns: minmax(0, .88fr) minmax(0, 1.12fr);
  grid-template-areas: "brand preview" "intro preview" "form preview";
  grid-template-rows: auto auto auto;
  column-gap: clamp(40px, 5vw, 72px);
  align-content: center;
}
.brand-area { grid-area: brand; margin-bottom: 39px; }
.brand-logo { display: inline-flex; align-items: center; gap: 11px; font-weight: 800; font-size: 22px; letter-spacing: -.9px; }
.brand-mark {
  display: grid; place-items: center; width: 43px; height: 43px;
  background: var(--peach); border: 1px solid #e8c2ad; border-radius: 14px;
  color: #624638; box-shadow: var(--soft-shadow); transform: rotate(-5deg);
}
.intro-area { grid-area: intro; margin-bottom: 28px; }
.eyebrow { display: flex; align-items: center; gap: 8px; font-size: 10px; font-weight: 800; letter-spacing: 2px; color: #64765c; margin-bottom: 12px; }
.eyebrow span, .preview-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--sage); }
h1, h2, p { margin: 0; }
.intro-area h1 { font-size: clamp(40px, 4.2vw, 62px); line-height: 1.12; letter-spacing: -.045em; font-weight: 800; }
.heading-end { white-space: nowrap; }
.heading-sparkle { display: inline-block; color: #b88247; vertical-align: 3px; margin-left: 3px; }
.intro-area p { color: var(--muted); line-height: 1.7; font-size: 15px; margin-top: 14px; max-width: 405px; }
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
  position: relative; padding: clamp(23px, 3.2vw, 46px); border-radius: 32px;
  border: 1px solid #e4d8d8; box-shadow: 0 12px 35px rgb(79 58 65 / 8%);
  background-image: radial-gradient(rgb(110 86 106 / 17%) .8px, transparent .8px), linear-gradient(135deg, #e9e1f3 0%, #f8e9df 70%, #f7dccc 100%);
  background-size: 17px 17px, 100% 100%;
}
.preview-heading { display: flex; align-items: center; gap: 9px; font-size: 14px; font-weight: 800; letter-spacing: -.3px; margin-bottom: 20px; }
.preview-heading svg { margin-left: auto; color: #94718b; }
.preview-dot { background: #a18bb8; }
.bento-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.preview-card { background: var(--surface); border: 1px solid var(--line); border-radius: 20px; padding: 17px; min-width: 0; box-shadow: var(--soft-shadow); }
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

@media (max-width: 1023px) {
  .auth-layout { width: min(100% - 40px, 480px); min-height: 100vh; display: flex; flex-direction: column; padding: 28px 0 calc(36px + env(safe-area-inset-bottom, 0px)); }
  .brand-area { margin-bottom: 24px; }
  .intro-area { margin-bottom: 18px; }
  .intro-area h1 { font-size: clamp(30px, 8vw, 46px); }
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
  .mobile-divider { line-height: 1; }
  .form-fields { gap: 12px; }
  form > .primary-button { margin-top: 16px; }
  .mode-switch { margin-top: 13px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
```

## app/manifest.ts

```typescript
import type { MetadataRoute } from "next";
import { APP_NAME } from "@/config/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: APP_NAME,
    short_name: APP_NAME,
    description: "Buku journey untuk kegiatan dan catatan harian.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF9F6",
    theme_color: "#FAF9F6",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
```

## app/icon.svg

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="17" fill="#f6d5c3"/>
  <g fill="none" stroke="#624638" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <rect x="17" y="12" width="31" height="40" rx="5"/>
    <path d="M23 12v40M13 21h8M13 31h8M13 41h8M29 23h12M29 30h9"/>
  </g>
</svg>
```

## components/brand-logo.tsx

```tsx
import { NotebookPen } from "lucide-react";
import { APP_NAME } from "@/config/constants";

export function BrandLogo() {
  return (
    <div className="brand-logo">
      <span className="brand-mark" aria-hidden="true"><NotebookPen size={25} strokeWidth={1.8} /></span>
      <span>{APP_NAME}</span>
    </div>
  );
}
```

## components/auth-form.tsx

```tsx
"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";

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

## components/dashboard-preview.tsx

```tsx
"use client";

import { Flame, NotebookText, Pin, Sparkles } from "lucide-react";
import { useState } from "react";

const tasks = ["Review bab 3", "Latihan soal", "Rapikan catatan"];

export function DashboardPreview() {
  const [checked, setChecked] = useState([true, false, false]);
  const progress = Math.round(checked.filter(Boolean).length / tasks.length * 100);

  return (
    <section className="preview-frame" aria-label="Pratinjau Dashboard">
      <div className="preview-heading"><span className="preview-dot" /> Pratinjau Dashboard <Sparkles size={18} aria-hidden="true" /></div>
      <div className="bento-grid">
        <article className="preview-card today-card">
          <h2>Hari Ini</h2>
          <div className="progress-row">
            <div className="progress-track" role="progressbar" aria-label="Progres kegiatan" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span>{progress}%</span>
          </div>
          <div className="task-list">
            {tasks.map((task, index) => (
              <label className="task" key={task}>
                <input type="checkbox" checked={checked[index]} onChange={() => setChecked(old => old.map((value, i) => i === index ? !value : value))} />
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
          <div className="streak-value"><span className="flame-icon"><Flame size={32} fill="currentColor" aria-hidden="true" /></span><strong>5 Hari</strong></div>
          <div className="streak-days" aria-label="5 dari 7 hari aktif">
            {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((day, index) => (
              <span className={index < 5 ? "streak-day active" : "streak-day"} key={day} aria-hidden="true">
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

## app/page.tsx

```tsx
import { AuthForm } from "@/components/auth-form";
import { BrandLogo } from "@/components/brand-logo";
import { DashboardPreview } from "@/components/dashboard-preview";
import { Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <main className="auth-layout">
      <header className="brand-area"><BrandLogo /></header>
      <section className="intro-area">
        <div className="eyebrow"><span /> JOURNAL HARIAN</div>
        <h1>Atur Harimu<br className="heading-break" /> <span className="heading-end">Lebih Seru <Sparkles className="heading-sparkle" size={31} aria-hidden="true" /></span></h1>
        <p>Tracker kegiatan, jadwal belajar, dan catatan cepat dalam satu buku journey yang hangat.</p>
      </section>
      <aside className="preview-area"><DashboardPreview /></aside>
      <div className="form-area"><AuthForm /></div>
    </main>
  );
}
```

## app/dashboard/page.tsx

```tsx
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

export default function DashboardPage() {
  return (
    <main className="dashboard-page">
      <BrandLogo />
      <section className="dashboard-card">
        <span className="dashboard-icon"><BookOpen size={32} aria-hidden="true" /></span>
        <h1>Login berhasil!</h1>
        <p>Halaman buku journey akan dibangun di tahap berikutnya.</p>
        <Link className="primary-button" href="/"><ArrowLeft size={18} /> Kembali / Logout</Link>
      </section>
    </main>
  );
}
```

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Login, daftar, dan Google masih berupa simulasi UI. Font Plus Jakarta Sans dibundel lokal melalui Fontsource dan next/font/local agar build tidak bergantung pada Google Fonts. Manifest tersedia sebagai fondasi PWA. Dukungan offline belum disertakan.
