# Fase 4 — Buku Journey Terbuka

Kode lengkap file baru dan file yang diubah.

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
.desk-main .note-edit-button {
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden;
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

## app/journey.css

```css
.journey-root {
  --journal-paper: #fffdf7;
  --journal-cover: #70886a;
  --journal-edge: #daceb5;
  --journal-rule: #e4ddcf;
  --journal-dot: rgb(111 98 78 / 19%);
  --journal-yellow: #f7e8a9;
}
.journey-root[data-theme="dark"] {
  --journal-paper: #2b2925;
  --journal-cover: #485848;
  --journal-edge: #776e5c;
  --journal-rule: #454039;
  --journal-dot: rgb(205 185 152 / 15%);
  --journal-yellow: #594b2b;
  --butter: #594b2b;
}
.journey-header { flex: none; }
.journey-header-inner {
  width: 100%; max-width: 1024px; min-height: 56px; margin: auto;
  padding: 7px clamp(12px, 3vw, 40px); display: flex; align-items: center; justify-content: space-between; gap: 10px;
}
.journey-header-left, .journey-header-actions, .board-controls { display: flex; align-items: center; gap: 10px; }
.journey-header .brand-logo { font-size: 18px; gap: 8px; }
.journey-header .brand-mark { width: 34px; height: 34px; border-radius: 11px; background: #f6d5c3; }
.journey-header .brand-mark svg { width: 19px; height: 19px; }
.journey-pill, .journey-icon {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  border: 1px solid var(--line); background: var(--surface); color: var(--ink);
  border-radius: 999px; font-weight: 700; font-size: 12px; text-decoration: none;
}
.journey-pill { min-height: 32px; padding: 0 11px; }
.journey-icon { width: 32px; height: 32px; flex: none; }
.journey-pill:hover, .journey-icon:hover { background: var(--desk-pill); }
.short-back, .mobile-month { display: none; }
.journey-workspace {
  flex: 1; min-height: 0; width: 100%; max-width: 1024px; margin: 0 auto;
  padding: clamp(12px, 2vh, 22px) clamp(12px, 3vw, 40px) calc(clamp(14px, 2vh, 24px) + env(safe-area-inset-bottom, 0px));
  display: flex; flex-direction: column; justify-content: center;
}
.journey-volume-wrap { position: relative; padding-right: 30px; min-width: 0; }
.journey-volume {
  height: clamp(500px, calc(100dvh - 96px), 780px);
  padding: clamp(7px, 1vh, 12px); border-radius: 19px 23px 23px 19px;
  background-color: var(--journal-cover);
  background-image: repeating-linear-gradient(90deg, #ffffff0a 0 1px, transparent 1px 4px);
  box-shadow: 0 6px 16px rgb(45 36 24 / 15%), inset 0 0 0 1px rgb(43 54 38 / 25%);
}
.journey-paper {
  position: relative; height: 100%; min-height: 0; border-radius: 12px 15px 15px 12px;
  border-inline: 4px double var(--journal-edge);
  background-color: var(--journal-paper);
  background-image: radial-gradient(var(--journal-dot) .85px, transparent .85px);
  background-size: 18px 18px;
  box-shadow: 3px 0 0 var(--journal-edge), -3px 0 0 var(--journal-edge);
}
.journey-spread { height: 100%; min-height: 0; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
.paper-page {
  min-width: 0; min-height: 0; overflow-y: auto; overscroll-behavior: contain;
  scrollbar-width: thin; scrollbar-color: var(--journal-edge) transparent;
  padding: clamp(16px, min(2vw, 3vh), 32px) clamp(16px, 2.2vw, 36px);
}
.paper-page::-webkit-scrollbar { width: 5px; }
.paper-page::-webkit-scrollbar-thumb { background: var(--journal-edge); border-radius: 9px; }
.calendar-page { border-right: 1px solid var(--journal-rule); }
.detail-page { background: linear-gradient(90deg, rgb(80 65 43 / 7%), transparent 15px); }
.journey-ribbon {
  position: absolute; z-index: 2; top: -3px; left: calc(50% - 7px); width: 14px; height: 40px;
  background: #506b50; border: 0; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 83%, 0 100%);
}
.journey-ribbon:focus-visible { background: #8ea88a; }
.journey-side-tabs { position: absolute; right: 0; top: 17%; display: flex; flex-direction: column; gap: 5px; }
.journey-tab {
  writing-mode: vertical-rl; min-height: 68px; padding: 8px 6px;
  border: 1px solid var(--journal-rule); border-radius: 0 9px 9px 0;
  color: var(--ink); font-size: 12px; font-weight: 800; background: var(--sage-light);
}
.tab-jadwal { background: var(--peach); }
.tab-catatan { background: var(--lavender); }
.tab-arsip { background: var(--butter); }
.journey-tab[aria-current="page"] { background: var(--sage-deep); color: white; padding-right: 9px; }
.mobile-day-view, .journey-bottom-nav { display: none; }
.wide-page { height: 100%; padding-top: clamp(24px, 4vh, 40px); }
.journey-loading { padding: 30px; text-align: center; color: var(--muted); }
@media (prefers-reduced-motion: no-preference) {
  .journey-volume-wrap { animation: journal-enter .35s ease both; }
  @keyframes journal-enter {
    from { opacity: 0; transform: scale(.985); }
    to { opacity: 1; transform: scale(1); }
  }
}

.journey-calendar { min-height: 0; height: 100%; display: flex; flex-direction: column; }
.calendar-heading, .detail-heading, .board-heading {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
}
.calendar-heading { justify-content: center; }
.calendar-heading h2, .detail-heading h2, .board-heading h2, .journey-board > h2 {
  font-size: clamp(17px, min(1.8vw, 3.2vh), 26px); font-weight: 800; letter-spacing: -.045em; line-height: 1.2;
}
.month-today { align-self: center; margin: 5px 0 10px; }
.calendar-weekdays, .calendar-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); }
.calendar-weekdays {
  background: rgb(131 117 92 / 8%); border-radius: 8px; color: var(--muted);
  text-align: center; font-size: 11px; padding: 7px 0; font-weight: 700;
}
.calendar-grid { flex: 1; grid-auto-rows: minmax(32px, 1fr); min-height: 0; }
.day-cell {
  position: relative; min-width: 0; min-height: 32px; display: flex; flex-direction: column;
  align-items: center; justify-content: center; border: 0; background: transparent; color: var(--ink);
  border-radius: 9px; font-size: clamp(13px, min(1.3vw, 2.3vh), 19px); font-weight: 700;
}
.day-cell::before {
  content: ""; position: absolute; width: 73%; height: 38%; top: 27%; border-radius: 4px;
  transform: rotate(-4deg); background: transparent;
}
.day-cell.highlight-yellow::before, .legend-highlight, .highlight-yellow.marker-color { background: var(--butter); }
.day-cell.highlight-peach::before, .highlight-peach.marker-color { background: var(--peach); }
.day-cell.highlight-lavender::before, .highlight-lavender.marker-color { background: var(--lavender); }
.day-cell.highlight-sage::before, .highlight-sage.marker-color { background: var(--sage-light); }
.day-number { position: relative; display: grid; place-items: center; width: clamp(24px, 3.9vh, 38px); height: clamp(24px, 3.9vh, 38px); border-radius: 50%; }
.day-cell.selected .day-number { background: var(--sage-deep); color: #fff; }
.day-cell.today:not(.selected) .day-number { box-shadow: inset 0 0 0 1px var(--sage); }
.day-cell:hover { background: rgb(131 117 92 / 9%); }
.day-indicators { position: relative; min-height: 10px; display: flex; align-items: center; justify-content: center; gap: 2px; color: var(--sage-deep); }
[data-theme="dark"] .day-indicators { color: var(--sage); }
.day-star { color: #c38e36; }
.mood-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; flex: none; }
.happy { --mood: #e7b862; }
.focused { --mood: #ab94c8; }
.calm { --mood: #87aa91; }
.tired { --mood: #d99b83; }
.mood-dot, .mood-summary b { background: var(--mood); }
.calendar-legend {
  display: flex; justify-content: center; flex-wrap: wrap; gap: 7px 12px;
  border: 1px solid var(--journal-rule); border-radius: 10px; padding: 6px; margin-top: 8px;
  color: var(--muted); font-size: 10px; font-weight: 700;
}
.calendar-legend span { display: inline-flex; align-items: center; gap: 4px; }
.legend-highlight { width: 12px; height: 9px; border-radius: 3px; }

.day-detail { display: flex; flex-direction: column; gap: clamp(8px, min(1.2vw, 1.8vh), 18px); }
.journey-streak-badge { border-radius: 999px; background: var(--peach); padding: 4px 8px; font-size: 10px; font-weight: 700; white-space: nowrap; }
.marker-bar, .marker-group { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; }
.marker-group, .marker-star { border: 1px solid var(--journal-rule); border-radius: 9px; padding: 4px 6px; }
.marker-group > span { font-size: 11px; color: var(--muted); font-weight: 700; }
.marker-color, .mood-button, .marker-star {
  display: grid; place-items: center; width: 25px; height: 25px;
  border: 1px solid var(--journal-rule); border-radius: 50%; background: transparent; color: var(--muted);
}
.marker-color { width: 18px; height: 18px; }
.marker-color.highlight-none { background: var(--journal-paper); }
.marker-color[aria-pressed="true"], .mood-button[aria-pressed="true"], .marker-star[aria-pressed="true"] {
  outline: 2px solid var(--sage); outline-offset: 1px;
}
.mood-button { color: var(--mood); border: 0; }
.marker-star { border-radius: 8px; width: 31px; height: 31px; color: #c38e36; }
.journey-section { border-top: 1px solid var(--journal-rule); padding-top: 9px; }
.journey-section h3, .archive-heading { font-size: 14px; font-weight: 800; margin-bottom: 6px; }
.journey-progress { display: flex; align-items: center; gap: 8px; margin-bottom: 7px; }
.journey-progress > div { flex: 1; height: 8px; background: var(--journal-rule); border-radius: 99px; overflow: hidden; }
.journey-progress i { display: block; height: 100%; background: var(--sage); border-radius: inherit; transition: width .25s ease; }
.journey-progress strong { border-radius: 99px; background: var(--sage-deep); color: white; padding: 2px 6px; font-size: 10px; }
.checklist-items { display: grid; gap: 3px; }
.checklist-row, .checklist-row label, .inline-add { display: flex; align-items: center; gap: 6px; }
.checklist-row { justify-content: space-between; min-width: 0; font-size: 13px; }
.checklist-row label { min-width: 0; cursor: pointer; }
.checklist-row label span { overflow-wrap: anywhere; }
.checklist-row input, .pin-checkbox input { accent-color: var(--sage-deep); flex: none; }
.checklist-row .done span { text-decoration: line-through; color: var(--muted); }
.row-action, .text-action {
  display: inline-flex; align-items: center; gap: 4px; border: 0; background: transparent;
  color: var(--muted); font-size: 12px; font-weight: 700;
}
.row-action { opacity: 0; padding: 3px; }
.checklist-row:hover .row-action, .row-action:focus-visible { opacity: 1; }
.inline-add { margin-top: 5px; color: var(--muted); }
.inline-add input, .note-search input { min-width: 0; width: 100%; border: 0; background: transparent; color: var(--ink); font-size: 12px; }
.journey-muted { color: var(--muted); font-size: 12px; line-height: 1.5; }
.journey-schedule-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; margin-bottom: 4px; }
.journey-schedule, .journal-note {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 5px;
  text-align: left; border: 1px solid var(--journal-rule); border-radius: 10px; color: var(--ink);
  padding: 8px; min-width: 0; overflow-wrap: anywhere;
}
.journey-schedule span { display: grid; gap: 2px; }
.journey-schedule small { font-size: 10px; color: var(--muted); }
.journey-schedule strong { font-size: 12px; }
.color-sage { background: var(--sage-light); }
.color-peach { background: var(--peach); }
.color-lavender { background: var(--lavender); }
.color-yellow { background: var(--butter); }
.day-detail .desk-note { margin-top: 5px; padding: 13px 12px 9px; }
.day-detail .desk-note h2 { font-size: 13px; }
.day-detail .desk-note textarea { min-height: 58px; resize: none; }

.journey-board { display: flex; flex-direction: column; gap: 13px; }
.weekly-board { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 8px; }
.week-column { min-width: 0; border: 1px solid var(--journal-rule); border-radius: 12px; padding: 8px; display: flex; flex-direction: column; gap: 7px; }
.week-date { color: var(--ink); background: transparent; border: 0; font-weight: 800; font-size: 12px; }
.week-column .journey-schedule { padding: 6px; flex-wrap: wrap; }
.week-schedule { display: flex; align-items: flex-start; gap: 3px; padding: 7px; border-radius: 9px; min-width: 0; }
.week-schedule-open { display: grid; flex: 1; min-width: 0; text-align: left; color: var(--ink); background: transparent; border: 0; overflow-wrap: anywhere; }
.week-schedule-open small { font-size: 10px; color: var(--muted); }
.week-schedule-open strong { font-size: 12px; }
.week-schedule:focus-within .row-action, .week-schedule:hover .row-action { opacity: 1; }
.note-search { display: flex; align-items: center; gap: 8px; border: 1px solid var(--journal-rule); border-radius: 10px; padding: 8px 10px; }
.filter-chips, .archive-months { display: flex; flex-wrap: wrap; gap: 6px; }
.journey-pill[aria-pressed="true"] { background: var(--sage-deep); color: #fff; }
.notes-board { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.journal-note { display: flex; flex-direction: column; justify-content: flex-start; padding: 14px; min-height: 110px; }
.note-category { display: flex; align-items: center; gap: 5px; color: var(--muted); font-size: 10px; font-weight: 700; }
.note-excerpt { font-size: 13px; line-height: 1.5; white-space: pre-wrap; }
.save-feedback { color: var(--sage-deep); font-size: 12px; font-weight: 700; }
.archive-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.archive-stats article { display: grid; gap: 4px; padding: 12px; border: 1px solid var(--journal-rule); border-radius: 12px; }
.archive-stats strong { font-size: 22px; }
.archive-stats span { font-size: 12px; color: var(--muted); }
.mood-summary { display: grid; gap: 7px; }
.mood-summary > div { display: flex; align-items: center; gap: 8px; font-size: 12px; }
.mood-summary span { width: 48px; }
.mood-summary i { flex: 1; height: 8px; background: var(--journal-rule); border-radius: 9px; overflow: hidden; }
.mood-summary b { display: block; height: 100%; border-radius: inherit; }
.time-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.quick-form textarea, .quick-form select {
  width: 100%; padding: 9px 11px; border: 1px solid var(--line);
  border-radius: 11px; background: var(--desk-card); color: var(--ink); font: inherit;
}
.quick-form textarea { resize: vertical; min-height: 80px; }
.quick-form .pin-checkbox { display: flex; align-items: center; gap: 7px; }

@media (min-width: 1280px) {
  .journey-workspace, .journey-header-inner { max-width: 1152px; }
}
@media (min-width: 1536px) {
  .journey-workspace, .journey-header-inner { max-width: 1400px; }
}
@media (min-width: 1024px) and (max-height: 760px) {
  .journey-header-inner { min-height: 50px; padding-block: 5px; }
  .journey-workspace { padding-block: 12px 16px; }
  .paper-page { padding-block: clamp(12px, 2.5vh, 19px); }
}
@media (min-width: 1024px) and (max-width: 1199px) {
  .weekly-board { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (max-width: 1023px) {
  .journey-header-inner { min-height: 56px; padding: 8px 16px; position: relative; }
  .journey-header-left { gap: 0; }
  .journey-brand, .back-desk span:not(.short-back), .today-link, .journey-header .avatar, .journey-header .header-name { display: none; }
  .short-back, .mobile-month { display: inline; }
  .mobile-month { position: absolute; left: 50%; transform: translateX(-50%); font-size: 15px; white-space: nowrap; }
  .journey-workspace { max-width: 760px; padding: 12px clamp(12px, 3vw, 24px) calc(80px + env(safe-area-inset-bottom, 0px)); justify-content: flex-start; }
  .journey-volume-wrap { padding: 0; }
  .journey-volume { height: auto; padding: 6px; border-radius: 16px; }
  .journey-paper { height: auto; border-radius: 10px; }
  .journey-spread, .journey-side-tabs, .journey-ribbon { display: none; }
  .mobile-day-view { display: flex; flex-direction: column; gap: 14px; padding: clamp(12px, 3vw, 24px); }
  .segmented-view { display: grid; grid-template-columns: 1fr 1fr; border-radius: 999px; background: var(--journal-rule); padding: 3px; }
  .segmented-view button { border: 0; border-radius: 999px; padding: 8px; background: transparent; color: var(--muted); font-size: 13px; font-weight: 700; }
  .segmented-view button[aria-pressed="true"] { color: white; background: var(--sage-deep); }
  .mobile-week-controls { display: flex; justify-content: space-between; align-items: center; color: var(--muted); font-size: 12px; font-weight: 700; }
  .mobile-week-controls .journey-icon { width: 26px; height: 26px; }
  .week-strip { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 2px; border-block: 1px solid var(--journal-rule); padding-block: 6px; }
  .week-strip .day-cell { min-height: 50px; font-size: 13px; }
  .week-strip .day-cell small { font-size: 10px; color: var(--muted); }
  .journey-calendar { height: auto; }
  .calendar-grid { grid-auto-rows: minmax(44px, 1fr); }
  .calendar-legend { margin-top: 12px; }
  .detail-heading { flex-wrap: wrap; }
  .day-detail { gap: 14px; }
  .journey-schedule-list, .notes-board, .weekly-board { grid-template-columns: 1fr; }
  .row-action { opacity: 1; }
  .wide-page { height: auto; overflow: visible; padding: clamp(12px, 3vw, 24px); }
  .journey-bottom-nav {
    position: fixed; z-index: 5; bottom: 0; left: 0; right: 0;
    display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 3px;
    padding: 7px 10px calc(7px + env(safe-area-inset-bottom, 0px));
    background: var(--surface); border-top: 1px solid var(--line); box-shadow: 0 -3px 12px rgb(40 32 20 / 7%);
  }
  .journey-bottom-nav button {
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
    border: 0; border-radius: 11px; background: transparent; color: var(--muted); min-height: 43px; font-size: 10px; font-weight: 700;
  }
  .journey-bottom-nav button[aria-current="page"] { background: var(--sage-light); color: var(--ink); }
  .archive-stats { gap: 5px; }
  .archive-stats article { padding: 8px; }
  .archive-stats span { font-size: 10px; }
  .board-heading { flex-wrap: wrap; }
}
@media (max-width: 379px) {
  .journey-workspace { padding-inline: 10px; }
  .mobile-day-view, .wide-page { padding-inline: 9px; }
  .marker-bar, .marker-group { gap: 4px; }
  .marker-group { padding-inline: 4px; }
  .marker-color { width: 16px; height: 16px; }
  .mood-button { width: 22px; height: 22px; }
  .archive-stats article { padding: 6px; }
}
```

## app/journey/page.tsx

```tsx
import { JourneyShell } from "@/components/journey/journey-shell";

export default function JourneyPage() {
  return <JourneyShell />;
}
```

## app/layout.tsx

```tsx
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { APP_NAME } from "@/config/constants";
import "./globals.css";
import "./desk.css";
import "./journey.css";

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

## components/dashboard/learning-desk.tsx

```tsx
"use client";

import { useState } from "react";
import { Plus, Sparkles } from "lucide-react";
import { useDesk } from "@/lib/use-desk";
import { localDate } from "@/lib/mock-data";
import type { QuickItem } from "@/lib/types";
import { addTask, newId, saveSchedule, updateDeskNote } from "@/lib/journal-actions";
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
    const id = newId();
    const date = localDate(now);
    if (item.kind === "task") {
      addTask(date, item.title);
    } else {
      const [hour, minute] = item.time.split(":").map(Number);
      const endTime = String(Math.min(23, hour + 1)).padStart(2, "0") + ":" + String(hour >= 23 ? 59 : minute).padStart(2, "0");
      saveSchedule({ id, title: item.title, date, startTime: item.time, endTime, color: item.color });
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
            <QuickStickyNote note={data?.notes.find(note => note.pinnedToDesk)?.content ?? ""} onChange={updateDeskNote} />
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
    .filter(item => item.date > today || (item.date === today && item.startTime >= time))
    .sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime))[0] : undefined;
  const previous = now && !upcoming ? [...schedules].filter(item => item.date === today)
    .sort((a, b) => b.startTime.localeCompare(a.startTime))[0] : undefined;
  const next = upcoming ?? previous;

  return (
    <article className="desk-card nearest-card">
      <h2><Clock3 size={17} /> Terdekat</h2>
      {next ? <>
        <strong className="schedule-time">{next.startTime}</strong>
        <p>{next.title}</p>
        <span className={"nearest-badge schedule-color-" + next.color}>{previous ? "Terakhir hari ini" : next.date === today ? "Terdekat" : "Berikutnya"}</span>
      </> : <p className="card-muted">Belum ada jadwal berikutnya.</p>}
    </article>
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
        ? <textarea autoFocus aria-label="Edit catatan cepat" value={note} maxLength={3000} onChange={event => onChange(event.target.value)} onBlur={() => setEditing(false)} />
        : <button type="button" className="note-edit-button" onClick={() => setEditing(true)} aria-label="Edit catatan cepat">{note || "Klik untuk menulis catatan..."}</button>}
    </article>
  );
}
```

## components/journey/archive-summary-tab.tsx

```tsx
import { BookOpen, CheckCircle2, Highlighter, Smile } from "lucide-react";
import { formatDate, monthStart } from "@/lib/mock-data";
import type { DeskData, Mood } from "@/lib/types";

export function ArchiveSummaryTab({ data, onMonth }: { data: DeskData; onMonth: (date: string) => void }) {
  const dates = [...data.tasks.map(item => item.date), ...data.schedules.map(item => item.date),
    ...data.notes.flatMap(item => item.date ? [item.date] : []), ...Object.keys(data.markers)];
  const months = [...new Set(dates.map(monthStart))].sort().reverse();
  const moods: { value: Mood; label: string }[] = [
    { value: "happy", label: "Senang" }, { value: "focused", label: "Fokus" },
    { value: "calm", label: "Tenang" }, { value: "tired", label: "Lelah" },
  ];
  const totalMood = Object.values(data.markers).filter(marker => marker.mood !== "none").length;
  const stats = [
    { title: "Tugas selesai", value: data.tasks.filter(item => item.done).length, icon: CheckCircle2 },
    { title: "Sesi belajar", value: data.schedules.length, icon: BookOpen },
    { title: "Hari ditandai", value: Object.values(data.markers).filter(item => item.highlighter !== "none").length, icon: Highlighter },
  ];
  return (
    <section className="journey-board">
      <h2>Arsip Journey</h2>
      <div className="archive-stats">{stats.map(({ title, value, icon: Icon }) => <article key={title}><Icon size={20} /><strong>{value}</strong><span>{title}</span></article>)}</div>
      <h3 className="archive-heading"><Smile size={17} /> Rekap Mood</h3>
      <div className="mood-summary">{moods.map(({ value, label }) => {
        const count = Object.values(data.markers).filter(item => item.mood === value).length;
        const percent = totalMood ? Math.round(count / totalMood * 100) : 0;
        return <div key={value}><span>{label}</span><i><b className={value} style={{ width: percent + "%" }} /></i><small>{percent}%</small></div>;
      })}</div>
      <h3 className="archive-heading">Per Bulan</h3>
      <div className="archive-months">{months.map(month => <button type="button" className="journey-pill" key={month} onClick={() => onMonth(month)}>
        {formatDate(month, { month: "long", year: "numeric" })}</button>)}</div>
      {!months.length && <p className="journey-muted">Arsip akan terisi saat kamu mulai menulis journey.</p>}
    </section>
  );
}
```

## components/journey/daily-checklist.tsx

```tsx
"use client";

import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { addTask, deleteTask, toggleTask } from "@/lib/journal-actions";
import type { ChecklistItem } from "@/lib/types";

export function DailyChecklist({ date, tasks }: { date: string; tasks: ChecklistItem[] }) {
  const [title, setTitle] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);
  const items = tasks.filter(task => task.date === date);
  const percent = items.length ? Math.round(items.filter(task => task.done).length / items.length * 100) : 0;
  function submit(event: FormEvent) {
    event.preventDefault();
    if (title.trim()) { addTask(date, title); setTitle(""); }
  }
  return (
    <section className="journey-section">
      <h3>Checklist Harian</h3>
      <div className="journey-progress"><div role="progressbar" aria-label="Progres checklist" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><i style={{ width: percent + "%" }} /></div><strong>{percent}%</strong></div>
      <div className="checklist-items">
        {!items.length && <p className="journey-muted">Belum ada tugas untuk tanggal ini.</p>}
        {items.map(task => <div className="checklist-row" key={task.id}>
          <label className={task.done ? "done" : ""}><input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} /><span>{task.title}</span></label>
          {deleting === task.id ? <button className="text-action" type="button" onClick={() => { deleteTask(task.id); setDeleting(null); }}>Ya, hapus</button>
            : <button className="row-action" type="button" aria-label={"Hapus tugas " + task.title} onClick={() => setDeleting(task.id)}><Trash2 size={14} /></button>}
        </div>)}
      </div>
      <form className="inline-add" onSubmit={submit}><Plus size={15} /><input aria-label="Tambah tugas" placeholder="Tambah tugas..." value={title} maxLength={100} onChange={event => setTitle(event.target.value)} /></form>
    </section>
  );
}
```

## components/journey/day-detail-panel.tsx

```tsx
"use client";

import { QuickStickyNote } from "@/components/dashboard/quick-sticky-note";
import { updateDeskNote } from "@/lib/journal-actions";
import { emptyMarker, formatDate } from "@/lib/mock-data";
import type { DeskData } from "@/lib/types";
import { DayMarkerBar } from "./day-marker-bar";
import { dayComplete } from "./journey-calendar";
import { DailyChecklist } from "./daily-checklist";
import { ScheduleList } from "./schedule-list";

export function DayDetailPanel({ date, data }: { date: string; data: DeskData }) {
  const marker = data.markers[date] ?? emptyMarker;
  return (
    <div className="day-detail">
      <div className="detail-heading">
        <h2>{formatDate(date, { weekday: "long", day: "numeric", month: "short" })}</h2>
        <span className="journey-streak-badge">🔥 Streak {data.streak} Hari</span>
      </div>
      <DayMarkerBar date={date} marker={marker} complete={dayComplete(data, date)} />
      <DailyChecklist key={date} date={date} tasks={data.tasks} />
      <ScheduleList key={"schedule-" + date} date={date} schedules={data.schedules} />
      <QuickStickyNote note={data.notes.find(note => note.pinnedToDesk)?.content ?? ""} onChange={updateDeskNote} />
    </div>
  );
}
```

## components/journey/day-marker-bar.tsx

```tsx
"use client";

import { Star, Smile, Focus, Leaf, BatteryLow } from "lucide-react";
import { emptyMarker } from "@/lib/mock-data";
import { setMarker } from "@/lib/journal-actions";
import type { DayMarker, Highlighter, Mood } from "@/lib/types";

const colors: { value: Highlighter; label: string }[] = [
  { value: "none", label: "Hapus stabilo" }, { value: "yellow", label: "Kuning" },
  { value: "peach", label: "Peach" }, { value: "lavender", label: "Lavender" }, { value: "sage", label: "Sage" },
];
const moods: { value: Mood; label: string; icon: typeof Smile }[] = [
  { value: "happy", label: "Senang", icon: Smile }, { value: "focused", label: "Fokus", icon: Focus },
  { value: "calm", label: "Tenang", icon: Leaf }, { value: "tired", label: "Lelah", icon: BatteryLow },
];

export function DayMarkerBar({ date, marker = emptyMarker, complete }: { date: string; marker?: DayMarker; complete: boolean }) {
  function update(patch: Partial<DayMarker>) { setMarker(date, { ...marker, ...patch }); }
  return (
    <div className="marker-bar">
      <div className="marker-group"><span>Penanda</span>
        {colors.map(color => <button key={color.value} className={"marker-color highlight-" + color.value} type="button" title={color.label}
          aria-label={color.label} aria-pressed={marker.highlighter === color.value} onClick={() => update({ highlighter: color.value })} />)}
      </div>
      <button className="marker-star" type="button" aria-label="Toggle stiker bintang" title="Stiker bintang"
        aria-pressed={complete} onClick={() => update({ completedSticker: !complete })}><Star size={17} fill={complete ? "currentColor" : "none"} /></button>
      {marker.completedSticker !== null && <button className="journey-pill" type="button" onClick={() => update({ completedSticker: null })}>Otomatis</button>}
      <div className="marker-group">
        {moods.map(({ value, label, icon: Icon }) => <button type="button" className={"mood-button " + value} key={value} title={label}
          aria-label={label} aria-pressed={marker.mood === value} onClick={() => update({ mood: marker.mood === value ? "none" : value })}><Icon size={17} /></button>)}
      </div>
    </div>
  );
}
```

## components/journey/journey-calendar.tsx

```tsx
"use client";

import { BookOpen, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { addDays, emptyMarker, formatDate, localDate, monthStart, parseLocalDate, shiftMonth } from "@/lib/mock-data";
import type { DeskData, Mood } from "@/lib/types";

const weekdays = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
export const moodClass: Record<Mood, string> = { none: "", happy: "happy", focused: "focused", calm: "calm", tired: "tired" };

export function dayComplete(data: DeskData, date: string) {
  const marker = data.markers[date] ?? emptyMarker;
  if (marker.completedSticker !== null) return marker.completedSticker;
  const tasks = data.tasks.filter(task => task.date === date);
  return tasks.length > 0 && tasks.every(task => task.done);
}

export function DayCell({ date, selected, today, data, onSelect, compact = false }: {
  date: string; selected: string; today: string; data: DeskData; onSelect: (date: string) => void; compact?: boolean;
}) {
  const marker = data.markers[date] ?? emptyMarker;
  const hasSchedule = data.schedules.some(item => item.date === date);
  const complete = dayComplete(data, date);
  return (
    <button type="button" className={["day-cell", "highlight-" + marker.highlighter, date === selected ? "selected" : "", date === today ? "today" : ""].join(" ")}
      aria-pressed={date === selected} aria-label={formatDate(date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + (complete ? ", selesai" : "")}
      onClick={() => onSelect(date)}>
      {compact && <small>{weekdays[parseLocalDate(date).getDay()]}</small>}
      <span className="day-number">{parseLocalDate(date).getDate()}</span>
      <span className="day-indicators" aria-hidden="true">
        {hasSchedule && <BookOpen size={11} />}
        {complete && <Star size={11} fill="currentColor" className="day-star" />}
        {marker.mood !== "none" && <i className={"mood-dot " + moodClass[marker.mood]} />}
      </span>
    </button>
  );
}

export function JourneyCalendar({ selected, month, today, data, onSelect, onMonth }: {
  selected: string; month: string; today: string; data: DeskData; onSelect: (date: string) => void; onMonth: (month: string) => void;
}) {
  const first = monthStart(month);
  const start = parseLocalDate(first).getDay();
  const next = shiftMonth(first, 1);
  const count = parseLocalDate(addDays(next, -1)).getDate();
  const cells = Math.ceil((start + count) / 7) * 7;
  return (
    <section className="journey-calendar" aria-label="Kalender bulanan">
      <div className="calendar-heading">
        <button className="journey-icon" type="button" onClick={() => onMonth(shiftMonth(first, -1))} aria-label="Bulan sebelumnya"><ChevronLeft size={18} /></button>
        <h2>{formatDate(first, { month: "long", year: "numeric" })}</h2>
        <button className="journey-icon" type="button" onClick={() => onMonth(next)} aria-label="Bulan berikutnya"><ChevronRight size={18} /></button>
      </div>
      <button className="journey-pill month-today" type="button" onClick={() => onSelect(today)}>Bulan Ini</button>
      <div className="calendar-weekdays">{weekdays.map(day => <span key={day}>{day}</span>)}</div>
      <div className="calendar-grid">
        {Array.from({ length: cells }, (_, index) => index < start || index >= start + count
          ? <span key={index} />
          : <DayCell key={index} date={addDays(first, index - start)} selected={selected} today={today} data={data} onSelect={onSelect} />)}
      </div>
      <div className="calendar-legend">
        <span><Star size={14} className="day-star" fill="currentColor" /> Selesai</span>
        <span><i className="legend-highlight" /> Penting</span>
        <span><BookOpen size={14} /> Belajar</span>
        <span><i className="mood-dot happy" /> Mood</span>
      </div>
    </section>
  );
}

export function WeekStrip({ selected, today, data, onSelect }: {
  selected: string; today: string; data: DeskData; onSelect: (date: string) => void;
}) {
  const start = addDays(selected, -parseLocalDate(selected).getDay());
  return (
    <div className="week-strip">
      {Array.from({ length: 7 }, (_, i) => {
        const date = addDays(start, i);
        return <DayCell key={date} date={date} selected={selected} today={today} data={data} onSelect={onSelect} compact />;
      })}
    </div>
  );
}
```

## components/journey/journey-shell.tsx

```tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, BookOpen, NotebookPen, Archive, Moon, Sun, ChevronLeft, ChevronRight } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useDesk } from "@/lib/use-desk";
import { addDays, formatDate, localDate, monthStart } from "@/lib/mock-data";
import type { JourneyTab } from "@/lib/types";
import { JourneyCalendar, WeekStrip } from "./journey-calendar";
import { DayDetailPanel } from "./day-detail-panel";
import { ScheduleBoardTab } from "./schedule-board-tab";
import { NotesBoardTab } from "./notes-board-tab";
import { ArchiveSummaryTab } from "./archive-summary-tab";

const tabs = [
  { id: "hari-ini", label: "Hari Ini", icon: CalendarDays },
  { id: "jadwal", label: "Jadwal", icon: BookOpen },
  { id: "catatan", label: "Catatan", icon: NotebookPen },
  { id: "arsip", label: "Arsip", icon: Archive },
] as const;

function readTab(): JourneyTab {
  const value = new URLSearchParams(window.location.search).get("tab");
  return tabs.find(tab => tab.id === value)?.id ?? "hari-ini";
}

export function JourneyShell() {
  const { data, now, updateData } = useDesk();
  const [tab, setTab] = useState<JourneyTab>("hari-ini");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [month, setMonth] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<"date" | "today">("today");
  useEffect(() => {
    const sync = () => setTab(readTab());
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  function changeTab(next: JourneyTab) {
    setTab(next);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", next);
    window.history.pushState(null, "", url);
  }
  const today = now ? localDate(now) : "";
  const selected = selectedDate ?? today;
  const activeMonth = month ?? (selected ? monthStart(selected) : "");
  function selectDate(date: string) {
    setSelectedDate(date);
    setMonth(monthStart(date));
  }
  function goToday() {
    if (!today) return;
    selectDate(today);
    setMobileView("today");
    changeTab("hari-ini");
  }
  function openDay(date: string) {
    selectDate(date);
    setMobileView("today");
    changeTab("hari-ini");
  }
  return (
    <div className="desk-root journey-root" data-theme={data?.theme ?? "light"}>
      <header className="desk-header journey-header">
        <div className="journey-header-inner">
          <div className="journey-header-left">
            <Link className="journey-pill back-desk" href="/dashboard"><ArrowLeft size={16} /><span>Meja Belajar</span><span className="short-back">Meja</span></Link>
            <Link className="brand-link journey-brand" href="/dashboard"><BrandLogo /></Link>
          </div>
          <strong className="mobile-month">{activeMonth ? formatDate(activeMonth, { month: "short", year: "numeric" }) : "Journey"}</strong>
          <div className="journey-header-actions">
            <button className="journey-pill today-link" type="button" onClick={goToday}><CalendarDays size={16} /> Hari Ini</button>
            <button className="journey-icon" type="button" aria-label={data?.theme === "dark" ? "Aktifkan tema siang" : "Aktifkan tema malam"}
              onClick={() => updateData({ theme: data?.theme === "dark" ? "light" : "dark" })}>{data?.theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
            <span className="avatar" aria-hidden="true">{(data?.nickname || "Teman").charAt(0).toUpperCase()}</span>
            <span className="header-name">{data?.nickname || "Teman"}</span>
          </div>
        </div>
      </header>
      <main className="journey-workspace">
        {!data || !selected ? <div className="journey-loading" aria-label="Memuat buku journey">Menyiapkan buku journey...</div> :
          <div className="journey-volume-wrap">
            <div className="journey-volume">
              <div className="journey-paper">
                <button className="journey-ribbon" type="button" onClick={goToday} aria-label="Lompat ke hari ini" title="Hari Ini" />
                {tab === "hari-ini" ? <>
                  <div className="journey-spread">
                    <div className="paper-page calendar-page"><JourneyCalendar selected={selected} month={activeMonth} today={today} data={data}
                      onSelect={selectDate} onMonth={setMonth} /></div>
                    <div className="paper-page detail-page"><DayDetailPanel date={selected} data={data} /></div>
                  </div>
                  <div className="mobile-day-view">
                    <div className="segmented-view">
                      <button type="button" aria-pressed={mobileView === "date"} onClick={() => setMobileView("date")}>Tanggal</button>
                      <button type="button" aria-pressed={mobileView === "today"} onClick={() => setMobileView("today")}>Hari Ini</button>
                    </div>
                    {mobileView === "date"
                      ? <JourneyCalendar selected={selected} month={activeMonth} today={today} data={data} onMonth={setMonth}
                        onSelect={date => { selectDate(date); setMobileView("today"); }} />
                      : <>
                        <div className="mobile-week-controls">
                          <button className="journey-icon" type="button" aria-label="Minggu sebelumnya" onClick={() => selectDate(addDays(selected, -7))}><ChevronLeft size={16} /></button>
                          <span>{formatDate(selected, { month: "long", year: "numeric" })}</span>
                          <button className="journey-icon" type="button" aria-label="Minggu berikutnya" onClick={() => selectDate(addDays(selected, 7))}><ChevronRight size={16} /></button>
                        </div>
                        <WeekStrip selected={selected} today={today} data={data} onSelect={selectDate} />
                        <DayDetailPanel date={selected} data={data} />
                      </>}
                  </div>
                </> : <div className="paper-page wide-page" key={tab}>
                  {tab === "jadwal" && <ScheduleBoardTab selected={selected} today={today} data={data} onSelect={openDay} />}
                  {tab === "catatan" && <NotesBoardTab notes={data.notes} date={selected} />}
                  {tab === "arsip" && <ArchiveSummaryTab data={data} onMonth={date => { openDay(date); setMobileView("date"); }} />}
                </div>}
              </div>
            </div>
            <nav className="journey-side-tabs" aria-label="Tab buku Journey">
              {tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" className={"journey-tab tab-" + id}
                aria-current={tab === id ? "page" : undefined} onClick={() => changeTab(id)}><Icon size={15} /> {label}</button>)}
            </nav>
          </div>}
      </main>
      <nav className="journey-bottom-nav" aria-label="Tab buku Journey">
        {tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" aria-current={tab === id ? "page" : undefined}
          onClick={() => changeTab(id)}><Icon size={19} /><span>{label}</span></button>)}
      </nav>
    </div>
  );
}
```

## components/journey/note-editor-modal.tsx

```tsx
"use client";

import { useState, type FormEvent } from "react";
import { DeskDialog } from "@/components/dashboard/desk-dialog";
import { deleteNote, newId, saveNote } from "@/lib/journal-actions";
import type { JournalNote, NoteCategory, PastelColor } from "@/lib/types";

export function NoteEditorModal({ note, date, onClose, onSaved }: {
  note?: JournalNote; date: string; onClose: () => void; onSaved: () => void;
}) {
  const [title, setTitle] = useState(note?.title ?? "");
  const [content, setContent] = useState(note?.content ?? "");
  const [color, setColor] = useState<PastelColor>(note?.color ?? "yellow");
  const [category, setCategory] = useState<NoteCategory>(note?.category ?? "Belajar");
  const [pinned, setPinned] = useState(note?.pinnedToDesk ?? false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim()) { setError("Judul catatan perlu diisi."); return; }
    saveNote({ id: note?.id ?? newId(), title: title.trim(), content: content.trim(), color, category,
      pinnedToDesk: pinned, updatedAt: new Date().toISOString(), date: note?.date ?? date });
    onSaved();
  }
  return (
    <DeskDialog title={note ? "Edit catatan" : "Catatan baru"} onClose={onClose}>
      <form className="quick-form" onSubmit={submit}>
        <label>Judul<input value={title} onChange={e => setTitle(e.target.value)} maxLength={80} /></label>
        <label>Isi<textarea value={content} onChange={e => setContent(e.target.value)} maxLength={3000} rows={4} /></label>
        <label>Kategori<select value={category} onChange={e => setCategory(e.target.value as NoteCategory)}>
          {(["Belajar", "Pribadi", "Ide", "Penting"] as const).map(value => <option key={value}>{value}</option>)}
        </select></label>
        <fieldset className="color-options"><legend>Warna</legend>
          {(["yellow", "sage", "peach", "lavender"] as const).map(value => <button type="button" key={value} aria-pressed={color === value}
            className={"color-choice color-" + value} onClick={() => setColor(value)}>{value}</button>)}
        </fieldset>
        <label className="pin-checkbox"><input type="checkbox" checked={pinned} onChange={e => setPinned(e.target.checked)} /> Sematkan ke Meja Belajar</label>
        {error && <p role="alert" className="field-error">{error}</p>}
        <div className="dialog-actions">
          {note && <button className="choice-button" type="button" onClick={() => {
            if (confirmDelete) { deleteNote(note.id); onSaved(); } else setConfirmDelete(true);
          }}>{confirmDelete ? "Ya, hapus" : "Hapus"}</button>}
          <button className="desk-primary" type="submit">Simpan</button>
        </div>
      </form>
    </DeskDialog>
  );
}
```

## components/journey/notes-board-tab.tsx

```tsx
"use client";

import { useState } from "react";
import { Pin, Plus, Search } from "lucide-react";
import type { JournalNote, NoteCategory } from "@/lib/types";
import { NoteEditorModal } from "./note-editor-modal";

export function NotesBoardTab({ notes, date }: { notes: JournalNote[]; date: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<NoteCategory | "Semua">("Semua");
  const [editing, setEditing] = useState<JournalNote | "new" | null>(null);
  const [saved, setSaved] = useState(false);
  const filtered = notes.filter(note => (category === "Semua" || note.category === category) &&
    (note.title + " " + note.content).toLocaleLowerCase("id").includes(query.toLocaleLowerCase("id")));
  return (
    <section className="journey-board">
      <div className="board-heading"><h2>Catatan</h2><button className="desk-primary" type="button" onClick={() => { setSaved(false); setEditing("new"); }}><Plus size={16} /> Catatan Baru</button></div>
      <label className="note-search"><Search size={17} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Cari catatan..." aria-label="Cari catatan" /></label>
      <div className="filter-chips">
        {(["Semua", "Belajar", "Pribadi", "Ide", "Penting"] as const).map(value => <button key={value} type="button" className="journey-pill"
          aria-pressed={category === value} onClick={() => setCategory(value)}>{value}</button>)}
      </div>
      {saved && <p role="status" className="save-feedback">Tersimpan</p>}
      <div className="notes-board">
        {filtered.map(note => <button type="button" className={"journal-note color-" + note.color} key={note.id} onClick={() => { setSaved(false); setEditing(note); }}>
          <span className="note-category">{note.category} {note.pinnedToDesk && <Pin size={14} />}</span>
          <strong>{note.title}</strong><span className="note-excerpt">{note.content}</span>
        </button>)}
      </div>
      {!filtered.length && <p className="journey-muted">Belum ada catatan yang cocok.</p>}
      {editing && <NoteEditorModal date={date} note={editing === "new" ? undefined : editing} onClose={() => setEditing(null)}
        onSaved={() => { setEditing(null); setSaved(true); }} />}
    </section>
  );
}
```

## components/journey/schedule-board-tab.tsx

```tsx
"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Pencil } from "lucide-react";
import { addDays, formatDate, parseLocalDate } from "@/lib/mock-data";
import type { DeskData } from "@/lib/types";
import { ScheduleModal } from "./schedule-modal";

function monday(date: string) { return addDays(date, -((parseLocalDate(date).getDay() + 6) % 7)); }

export function ScheduleBoardTab({ selected, today, data, onSelect }: {
  selected: string; today: string; data: DeskData; onSelect: (date: string) => void;
}) {
  const [start, setStart] = useState(() => monday(selected));
  const [editing, setEditing] = useState<{ date: string; id?: string } | null>(null);
  const schedule = editing?.id ? data.schedules.find(item => item.id === editing.id) : undefined;
  return (
    <section className="journey-board">
      <div className="board-heading"><h2>Jadwal Belajar</h2><div className="board-controls">
        <button className="journey-icon" type="button" aria-label="Minggu sebelumnya" onClick={() => setStart(addDays(start, -7))}><ChevronLeft size={18} /></button>
        <button className="journey-pill" type="button" onClick={() => setStart(monday(today))}>Minggu Ini</button>
        <button className="journey-icon" type="button" aria-label="Minggu berikutnya" onClick={() => setStart(addDays(start, 7))}><ChevronRight size={18} /></button>
      </div></div>
      <p className="journey-muted">{formatDate(start, { day: "numeric", month: "short" })} – {formatDate(addDays(start, 6), { day: "numeric", month: "short", year: "numeric" })}</p>
      <div className="weekly-board">
        {Array.from({ length: 7 }, (_, i) => {
          const date = addDays(start, i);
          const items = data.schedules.filter(item => item.date === date).sort((a, b) => a.startTime.localeCompare(b.startTime));
          return <article className="week-column" key={date}>
            <button className="week-date" type="button" onClick={() => onSelect(date)}>{formatDate(date, { weekday: "short", day: "numeric" })}</button>
            {items.map(item => <div className={"week-schedule color-" + item.color} key={item.id}>
              <button className="week-schedule-open" type="button" onClick={() => onSelect(date)}>
                <small>{item.startTime} – {item.endTime}</small><strong>{item.title}</strong>
              </button>
              <button className="row-action" type="button" aria-label={"Edit jadwal " + item.title} onClick={() => setEditing({ date, id: item.id })}><Pencil size={14} /></button>
            </div>)}
            <button className="text-action" type="button" onClick={() => setEditing({ date })}>+ Jadwal</button>
          </article>;
        })}
      </div>
      {editing && <ScheduleModal date={editing.date} schedule={schedule} onClose={() => setEditing(null)} />}
    </section>
  );
}
```

## components/journey/schedule-list.tsx

```tsx
"use client";

import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import type { StudySchedule } from "@/lib/types";
import { ScheduleModal } from "./schedule-modal";

export function ScheduleList({ date, schedules }: { date: string; schedules: StudySchedule[] }) {
  const [editing, setEditing] = useState<StudySchedule | "new" | null>(null);
  const items = schedules.filter(item => item.date === date).sort((a, b) => a.startTime.localeCompare(b.startTime));
  return (
    <section className="journey-section">
      <h3>Jadwal Belajar</h3>
      <div className="journey-schedule-list">
        {items.map(item => <button key={item.id} type="button" className={"journey-schedule color-" + item.color}
          onClick={() => setEditing(item)} aria-label={"Edit jadwal " + item.title}>
          <span><small>{item.startTime} – {item.endTime}</small><strong>{item.title}</strong>{item.note && <small>{item.note}</small>}</span><Pencil size={14} />
        </button>)}
        {!items.length && <p className="journey-muted">Belum ada jadwal belajar.</p>}
      </div>
      <button type="button" className="text-action" onClick={() => setEditing("new")}><Plus size={15} /> Tambah jadwal</button>
      {editing && <ScheduleModal date={date} schedule={editing === "new" ? undefined : editing} onClose={() => setEditing(null)} />}
    </section>
  );
}
```

## components/journey/schedule-modal.tsx

```tsx
"use client";

import { useState, type FormEvent } from "react";
import { DeskDialog } from "@/components/dashboard/desk-dialog";
import { deleteSchedule, newId, saveSchedule } from "@/lib/journal-actions";
import type { PastelColor, StudySchedule } from "@/lib/types";

export function ScheduleModal({ date, schedule, onClose }: { date: string; schedule?: StudySchedule; onClose: () => void }) {
  const [day, setDay] = useState(schedule?.date ?? date);
  const [title, setTitle] = useState(schedule?.title ?? "");
  const [start, setStart] = useState(schedule?.startTime ?? "09:00");
  const [end, setEnd] = useState(schedule?.endTime ?? "10:00");
  const [color, setColor] = useState<PastelColor>(schedule?.color ?? "sage");
  const [note, setNote] = useState(schedule?.note ?? "");
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim() || !day || !start || !end) { setError("Lengkapi judul, tanggal, dan jam terlebih dahulu."); return; }
    if (end <= start) { setError("Jam selesai perlu setelah jam mulai."); return; }
    saveSchedule({ id: schedule?.id ?? newId(), date: day, title: title.trim(), startTime: start, endTime: end, color, note: note.trim() });
    onClose();
  }
  return (
    <DeskDialog title={schedule ? "Edit jadwal" : "Tambah jadwal"} onClose={onClose}>
      <form className="quick-form" onSubmit={submit}>
        <label>Judul<input value={title} onChange={e => setTitle(e.target.value)} maxLength={100} placeholder="Nama sesi belajar" /></label>
        <label>Tanggal<input type="date" value={day} onChange={e => setDay(e.target.value)} /></label>
        <div className="time-fields">
          <label>Mulai<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
          <label>Selesai<input type="time" value={end} onChange={e => setEnd(e.target.value)} /></label>
        </div>
        <label>Catatan (opsional)<input value={note} onChange={e => setNote(e.target.value)} maxLength={160} /></label>
        <fieldset className="color-options"><legend>Warna</legend>
          {(["sage", "peach", "lavender", "yellow"] as const).map(value => <button type="button" key={value} aria-pressed={color === value}
            className={"color-choice color-" + value} onClick={() => setColor(value)}>{value}</button>)}
        </fieldset>
        {error && <p role="alert" className="field-error">{error}</p>}
        <div className="dialog-actions">
          {schedule && <button type="button" className="choice-button" onClick={() => {
            if (confirmDelete) { deleteSchedule(schedule.id); onClose(); } else setConfirmDelete(true);
          }}>{confirmDelete ? "Ya, hapus" : "Hapus"}</button>}
          <button type="submit" className="desk-primary">Simpan</button>
        </div>
      </form>
    </DeskDialog>
  );
}
```

## lib/journal-actions.ts

```typescript
import { localDate } from "./mock-data";
import { mutateDeskData } from "./storage";
import type { ChecklistItem, DayMarker, JournalNote, StudySchedule } from "./types";

export function newId() {
  return globalThis.crypto?.randomUUID?.() ?? String(Date.now()) + Math.random().toString(36).slice(2);
}
export function addTask(date: string, title: string) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  const task: ChecklistItem = { id: newId(), date, title: title.trim(), done: false, createdAt: new Date().toISOString() };
  mutateDeskData(data => ({ ...data, tasks: [...data.tasks, task] }));
}
export function toggleTask(id: string) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => ({ ...data, tasks: data.tasks.map(task => task.id === id ? { ...task, done: !task.done } : task) }));
}
export function deleteTask(id: string) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => ({ ...data, tasks: data.tasks.filter(task => task.id !== id) }));
}
export function setMarker(date: string, marker: DayMarker) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => ({ ...data, markers: { ...data.markers, [date]: marker } }));
}
export function saveSchedule(schedule: StudySchedule) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => ({ ...data, schedules: [...data.schedules.filter(item => item.id !== schedule.id), schedule] }));
}
export function deleteSchedule(id: string) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => ({ ...data, schedules: data.schedules.filter(item => item.id !== id) }));
}
export function saveNote(note: JournalNote) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => ({
    ...data,
    notes: [...data.notes.filter(item => item.id !== note.id).map(item => note.pinnedToDesk ? { ...item, pinnedToDesk: false } : item), note],
  }));
}
export function deleteNote(id: string) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => ({ ...data, notes: data.notes.filter(note => note.id !== id) }));
}
export function updateDeskNote(content: string) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  mutateDeskData(data => {
    const pinned = data.notes.find(note => note.pinnedToDesk);
    const note: JournalNote = pinned ? { ...pinned, content, updatedAt: new Date().toISOString() } : {
      id: newId(), title: "Catatan Cepat", content, color: "yellow", category: "Pribadi",
      pinnedToDesk: true, updatedAt: new Date().toISOString(), date: localDate(new Date()),
    };
    return { ...data, notes: [...data.notes.filter(item => item.id !== note.id), note] };
  });
}
```

## lib/mock-data.ts

```typescript
import type { DayMarker, DeskData } from "./types";

export function localDate(date: Date) {
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
}
export function parseLocalDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}
export function addDays(value: string, count: number) {
  const date = parseLocalDate(value);
  date.setDate(date.getDate() + count);
  return localDate(date);
}
export function monthStart(value: string) { return value.slice(0, 7) + "-01"; }
export function shiftMonth(value: string, count: number) {
  const date = parseLocalDate(monthStart(value));
  date.setMonth(date.getMonth() + count);
  return localDate(date);
}
export function formatDate(value: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("id-ID", options).format(parseLocalDate(value));
}
export const emptyMarker: DayMarker = { highlighter: "none", completedSticker: null, mood: "none" };

export function createMockData(now: Date): DeskData {
  const date = localDate(now);
  const stamp = now.toISOString();
  const first = monthStart(date);
  const mark = (highlighter: DayMarker["highlighter"], mood: DayMarker["mood"]): DayMarker => ({ highlighter, mood, completedSticker: null });
  return {
    nickname: "Teman", theme: "light", streak: 5,
    tasks: [
      { id: "review", title: "Review bab 3", date, done: true, createdAt: stamp },
      { id: "practice", title: "Latihan soal", date, done: false, createdAt: stamp },
      { id: "notes", title: "Rapikan catatan", date, done: false, createdAt: stamp },
    ],
    schedules: [
      { id: "math", title: "Matematika", date, startTime: "09:00", endTime: "11:00", color: "sage" },
      { id: "physics", title: "Fisika", date, startTime: "14:00", endTime: "16:00", color: "peach" },
    ],
    notes: [
      { id: "desk-note", title: "Persiapan besok", content: "Bawa buku latihan besok!", color: "yellow", category: "Belajar", pinnedToDesk: true, updatedAt: stamp, date },
      { id: "idea-note", title: "Ide belajar", content: "Coba rangkum materi dengan peta konsep.", color: "lavender", category: "Ide", pinnedToDesk: false, updatedAt: stamp, date },
      { id: "personal-note", title: "Jeda sore", content: "Sisihkan waktu untuk istirahat sejenak.", color: "peach", category: "Pribadi", pinnedToDesk: false, updatedAt: stamp, date },
    ],
    markers: {
      [first]: mark("yellow", "calm"),
      [addDays(first, 3)]: mark("peach", "happy"),
      [addDays(first, 6)]: mark("lavender", "focused"),
      [date]: mark("sage", "focused"),
    },
  };
}
```

## lib/storage.ts

```typescript
import type { DeskData, PastelColor, StudySchedule } from "./types";
import { createMockData } from "./mock-data";

const STORAGE_KEY = "aturharimu-desk-v1";
const CHANGE_EVENT = "aturharimu-desk-change";
let memory: DeskData | null = null;

function endAfterHour(time: string) {
  const [hour, minute] = time.split(":").map(Number);
  return String(Math.min(23, hour + 1)).padStart(2, "0") + ":" + String(hour >= 23 ? 59 : minute).padStart(2, "0");
}

export function loadDeskData(now: Date): DeskData {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return memory ?? createMockData(now);
    const saved = JSON.parse(raw) as Partial<DeskData> & { note?: string; tasks?: Array<DeskData["tasks"][number]> };
    if (!saved || !Array.isArray(saved.tasks) || !Array.isArray(saved.schedules)) return memory ?? createMockData(now);
    const stamp = now.toISOString();
    const schedules = saved.schedules.map(item => {
      const legacy = item as StudySchedule & { time?: string };
      const startTime = legacy.startTime || legacy.time || "09:00";
      return { id: item.id, date: item.date, title: item.title, color: item.color as PastelColor,
        startTime, endTime: item.endTime || endAfterHour(startTime), note: item.note };
    });
    const notes = Array.isArray(saved.notes) ? saved.notes : saved.note ? [{
      id: "legacy-desk-note", title: "Catatan Cepat", content: saved.note, color: "yellow" as const,
      category: "Belajar" as const, pinnedToDesk: true, updatedAt: stamp,
    }] : [];
    return {
      nickname: saved.nickname || "Teman", theme: saved.theme === "dark" ? "dark" : "light",
      tasks: saved.tasks.map(task => ({ ...task, createdAt: task.createdAt || stamp })),
      schedules, notes, markers: saved.markers || {}, streak: saved.streak ?? 0,
    };
  } catch {
    return memory ?? createMockData(now);
  }
}

export function saveDeskData(data: DeskData) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  memory = data;
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* Keep the in-memory copy. */ }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function mutateDeskData(change: (data: DeskData) => DeskData) {
  // TODO: Sambungkan ke database (Supabase / PostgreSQL)
  const next = change(loadDeskData(new Date()));
  saveDeskData(next);
  return next;
}

export function subscribeDesk(listener: () => void) {
  const onStorage = (event: StorageEvent) => { if (event.key === STORAGE_KEY || event.key === null) listener(); };
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}
```

## lib/types.ts

```typescript
export type Theme = "light" | "dark";
export type PastelColor = "sage" | "peach" | "lavender" | "yellow";
export type Highlighter = "none" | PastelColor;
export type Mood = "none" | "happy" | "focused" | "calm" | "tired";
export type JourneyTab = "hari-ini" | "jadwal" | "catatan" | "arsip";
export type DayMarker = { highlighter: Highlighter; completedSticker: boolean | null; mood: Mood };
export type ChecklistItem = { id: string; date: string; title: string; done: boolean; createdAt: string; color?: PastelColor };
export type JourneyTask = ChecklistItem;
export type StudySchedule = {
  id: string; date: string; title: string; startTime: string; endTime: string;
  color: PastelColor; note?: string;
};
export type NoteCategory = "Belajar" | "Pribadi" | "Ide" | "Penting";
export type JournalNote = {
  id: string; title: string; content: string; color: PastelColor; category: NoteCategory;
  pinnedToDesk: boolean; updatedAt: string; date?: string;
};
export type DeskData = {
  nickname: string; theme: Theme; tasks: ChecklistItem[]; schedules: StudySchedule[];
  notes: JournalNote[]; markers: Record<string, DayMarker>; streak: number;
};
export type QuickItem = {
  kind: "task" | "schedule"; title: string; time: string; color: PastelColor;
};
```

## lib/use-desk.ts

```typescript
"use client";

import { useEffect, useState } from "react";
import { loadDeskData, mutateDeskData, saveDeskData, subscribeDesk } from "./storage";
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
  function updateData(patch: Partial<DeskData>) {
    mutateDeskData(previous => ({ ...previous, ...patch }));
  }
  return { data, now, updateData };
}
```

## Tes localhost
Jalankan npm run dev, lalu buka http://localhost:3000/dashboard.
1. Buka Buku dan pilih tanggal. Ubah stabilo, bintang, dan mood.
2. Centang semua checklist dan cek bintang otomatis serta jumlah tersisa di dashboard.
3. Tambah atau edit jadwal. Periksa kartu Terdekat di dashboard.
4. Edit catatan, sematkan ke Meja Belajar, dan periksa isi di dashboard.
5. Buka Jadwal, Catatan, Arsip, lalu coba toggle tema.
6. Periksa laptop 1280x620, 1366x660, 1440x750, monitor 1920x950, dan mobile 320–360px.
