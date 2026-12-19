# Kode lengkap polesan Meja Belajar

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
  border-radius: 24px; padding: 0; width: min(420px, calc(100% - 32px)); max-height: 90dvh;
  overflow-x: hidden; overflow-y: auto;
  box-shadow: 0 15px 50px rgb(0 0 0 / 18%);
}
.desk-dialog::backdrop { background: rgb(32 29 24 / 43%); }
.dialog-content { padding: clamp(16px, 5vw, 22px); min-width: 0; }
.dialog-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
.dialog-heading h2 { font-size: 20px; font-weight: 800; letter-spacing: -.7px; }
.dialog-description { color: var(--muted); font-size: 14px; margin-bottom: 14px; }
.duration-options, .dialog-actions, .color-options { display: flex; flex-wrap: wrap; gap: 8px; }
.choice-button { min-height: 36px; padding: 0 12px; font-size: 12px; }
.choice-button[aria-pressed="true"], .color-choice[aria-pressed="true"] { outline: 2px solid var(--sage); outline-offset: 1px; }
.timer-display { font-size: 42px; font-weight: 800; text-align: center; font-variant-numeric: tabular-nums; margin: 17px 0; }
.dialog-actions { justify-content: center; }
.quick-form { display: grid; gap: 14px; min-width: 0; }
.quick-form label { display: grid; gap: 5px; min-width: 0; font-size: 13px; font-weight: 700; }
.quick-form input:not([type="checkbox"]):not([type="radio"]) {
  width: 100%; min-width: 0; height: 42px; padding: 0 11px; border: 1px solid var(--line);
  border-radius: 11px; color: var(--ink); background: var(--desk-card);
}
.quick-form .pin-checkbox { display: flex; align-items: center; gap: 10px; width: fit-content; max-width: 100%; cursor: pointer; user-select: none; }
.quick-form .pin-checkbox input[type="checkbox"] { width: 16px; height: 16px; margin: 0; padding: 0; flex: none; accent-color: var(--sage-deep); }
.color-options { border: 0; padding: 0; margin: 0; min-inline-size: 0; }
.color-options legend { font-size: 13px; font-weight: 700; margin-bottom: 6px; }
.color-choice { border: 1px solid var(--line); color: var(--ink); padding: 6px 10px; border-radius: 99px; font-size: 12px; font-weight: 700; }
.color-choice { display: inline-flex; align-items: center; gap: 6px; }
.color-swatch { width: 10px; height: 10px; border-radius: 50%; border: 1px solid rgb(90 75 55 / 30%); flex: none; }
.color-swatch.color-yellow { background: #d9aa42; }
.color-swatch.color-sage { background: #789671; }
.color-swatch.color-peach { background: #d38d68; }
.color-swatch.color-lavender { background: #a48ac5; }
.note-editor-form .dialog-actions { justify-content: flex-end; align-items: center; }
.note-editor-form .dialog-actions .delete-note { margin-right: auto; }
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

/* Dashboard atmosphere */
.learning-desk {
  --desk-dot: rgb(111 98 78 / 34%);
  --glow-sage: rgb(142 168 138 / 20%);
  --glow-peach: rgb(246 182 147 / 21%);
  --mat-edge: rgb(125 101 68 / 12%);
  --mat-stitch: rgb(129 105 73 / 36%);
  --mat-shadow: rgb(100 77 45 / 15%);
  --lamp-warm: #f5c66d;
  --lamp-strength: .55;
  --contact: rgb(83 64 40 / 24%);
  --coaster: #d3a681;
  --coaster-line: #b78764;
  --pencil: #dfb67d;
  --pencil-wood: #f0d4a5;
  --pencil-tip: #65513d;
  --pencil-eraser: #d69586;
  position: relative;
  isolation: isolate;
  overflow-x: clip;
  background-image: radial-gradient(var(--desk-dot) 1px, transparent 1px);
}
.learning-desk[data-theme="dark"] {
  --desk-dot: rgb(205 185 152 / 24%);
  --glow-sage: rgb(113 148 108 / 12%);
  --glow-peach: rgb(183 127 78 / 12%);
  --mat-edge: rgb(0 0 0 / 19%);
  --mat-stitch: rgb(188 165 129 / 23%);
  --mat-shadow: rgb(0 0 0 / 28%);
  --lamp-warm: #e8b65b;
  --lamp-strength: .85;
  --contact: rgb(0 0 0 / 42%);
  --coaster: #70523e;
  --coaster-line: #947055;
  --pencil: #af8755;
  --pencil-wood: #bc9e71;
  --pencil-tip: #514236;
  --pencil-eraser: #a66f61;
}
.desk-atmosphere {
  position: absolute; inset: 0; z-index: -1; overflow: clip; pointer-events: none;
}
.desk-atmosphere span {
  position: absolute; width: min(46vw, 580px); aspect-ratio: 1.5;
  border-radius: 50%; filter: blur(55px);
}
.desk-atmosphere span:first-child { left: 5%; top: 28%; background: var(--glow-sage); }
.desk-atmosphere span:last-child { right: 4%; bottom: 0; background: var(--glow-peach); }
.learning-desk .desk-surface {
  position: relative;
  background-image:
    radial-gradient(ellipse at 50% 45%, transparent 53%, var(--mat-edge) 100%),
    repeating-linear-gradient(110deg, transparent 0 3px, rgb(128 105 75 / 3%) 3px 4px);
  box-shadow: inset 0 1px 2px rgb(255 255 255 / 12%), 0 3px 5px var(--mat-shadow), 0 9px 22px var(--mat-shadow);
}
.learning-desk .desk-surface::before {
  content: ""; position: absolute; inset: 6px; border: 1px dashed var(--mat-stitch);
  border-radius: 22px; pointer-events: none;
}
.learning-desk .lamp-glow-stop { stop-color: var(--lamp-warm); }
.learning-desk .lamp-pool { opacity: var(--lamp-strength); pointer-events: none; }
.learning-desk .desk-contact { fill: var(--contact); }
.learning-desk .coffee-coaster { fill: var(--coaster); stroke: var(--coaster-line); stroke-width: 1.5; }
.learning-desk .coffee-coaster-line { fill: none; stroke: var(--coaster-line); stroke-width: 1; stroke-dasharray: 2 3; }
.learning-desk .steam path { transform-box: fill-box; transform-origin: center; }
.learning-desk .steam-running .steam { animation: none; }
.learning-desk .coffee-label .art-pill { position: relative; }
.learning-desk .book-area { position: relative; }
.learning-desk .desk-pencil {
  position: absolute; width: clamp(49px, 6vw, 82px); right: 0; bottom: 10%;
  transform: rotate(-35deg); pointer-events: none;
}
.pencil-body { fill: var(--pencil); }
.pencil-wood { fill: var(--pencil-wood); }
.pencil-tip { fill: var(--pencil-tip); }
.pencil-eraser { fill: var(--pencil-eraser); }
.pencil-line { fill: none; stroke: var(--pencil-tip); stroke-width: .8; opacity: .55; }
.learning-desk .book-area:not(.book-opening):is(:hover, :focus-within) .book-illustration {
  transform: translateY(-5px) rotate(0);
  filter: drop-shadow(5px 13px 9px var(--mat-shadow));
}
.learning-desk .desk-card, .learning-desk .desk-note {
  transition: transform .22s ease, box-shadow .22s ease;
}
.learning-desk .desk-note { transform: rotate(-1deg); }
.learning-desk .desk-note:is(:hover, :focus-within) { transform: translateY(-2px) rotate(0); }
.learning-desk .desk-card:hover { transform: translateY(-2px); }
.learning-desk .schedule-empty p { display: flex; align-items: center; gap: 5px; }
.learning-desk .schedule-empty button {
  color: var(--ink); font-size: 12px; font-weight: 700; margin-top: 6px;
  text-decoration: underline; text-underline-offset: 3px;
}
.learning-desk .desk-add-button { transition: transform .2s ease, box-shadow .2s ease; }
.learning-desk .desk-add-button:hover { transform: translateY(-2px); box-shadow: 0 4px 10px var(--mat-shadow); }
.learning-desk .desk-add-button:active { transform: translateY(0); }
.learning-desk .desk-add-button svg { transition: transform .2s ease; }
.learning-desk .desk-add-button:hover svg { transform: rotate(12deg); }

@keyframes desk-drift {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(12px, -10px); }
}
@keyframes desk-steam {
  0% { opacity: 0; transform: translateY(3px); }
  35% { opacity: .8; }
  100% { opacity: 0; transform: translateY(-5px); }
}
@keyframes desk-twinkle {
  0%, 75%, 100% { transform: rotate(0); }
  84% { transform: rotate(9deg) scale(1.08); }
  92% { transform: rotate(-5deg); }
}
@keyframes desk-flame-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}
@keyframes desk-enter {
  from { opacity: 0; transform: translateY(7px); }
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: no-preference) {
  .learning-desk .desk-atmosphere span { animation: desk-drift 14s ease-in-out infinite; }
  .learning-desk .desk-atmosphere span:last-child { animation-delay: -7s; }
  .learning-desk .steam path { animation: desk-steam 4s ease-in-out infinite; }
  .learning-desk .steam path:nth-child(2) { animation-delay: -1.3s; }
  .learning-desk .steam path:nth-child(3) { animation-delay: -2.6s; }
  .learning-desk .steam-running .steam path { animation-duration: 2.5s; }
  .learning-desk .steam-running .coffee-label .art-pill { box-shadow: 0 0 0 2px var(--glow-sage); }
  .learning-desk .desk-welcome h1 svg,
  .learning-desk .book-area:is(:hover, :focus-within) .book-stars svg { animation: desk-twinkle 3.8s ease-in-out infinite; }
  .learning-desk .book-stars svg:last-child { animation-delay: -.5s; }
  .learning-desk .flame-active svg { animation: desk-flame-pulse 2.8s ease-in-out infinite; }
  .learning-desk .desk-welcome, .learning-desk .desk-surface, .learning-desk .desk-add-wrap {
    animation: desk-enter .5s ease-out both;
  }
  .learning-desk .desk-surface { animation-delay: .06s; }
  .learning-desk .desk-add-wrap { animation-delay: .12s; }
}
@media (max-width: 1023px) {
  .learning-desk .desk-pencil, .learning-desk .desk-atmosphere, .learning-desk .desk-surface::before { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .learning-desk .desk-card, .learning-desk .desk-note, .learning-desk .desk-add-button,
  .learning-desk .desk-add-button svg { transition: none; }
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
  const { data, now, updateData, streakStats } = useDesk();
  const [adding, setAdding] = useState<QuickItem["kind"] | null>(null);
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
    setAdding(null);
  }

  return (
    <div className="desk-root learning-desk" data-theme={theme}>
      <div className="desk-atmosphere" aria-hidden="true"><span /><span /></div>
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
            <NearestScheduleCard schedules={data?.schedules ?? []} now={now} onAdd={() => setAdding("schedule")} />
            <QuickStickyNote note={data?.notes.find(note => note.pinnedToDesk)?.content ?? ""} onChange={updateDeskNote} />
            <StreakCard streak={streakStats.currentStreak} weekActiveDays={streakStats.weekActiveDays} />
          </div>
        </section>
        <div className="desk-add-wrap">
          <button className="desk-add-button" type="button" onClick={() => setAdding("task")} disabled={!data}><Plus size={18} /> Tambah</button>
        </div>
      </main>
      {adding && <QuickAddModal initialKind={adding} onClose={() => setAdding(null)} onAdd={addItem} />}
    </div>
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
          <radialGradient id="desk-lamp-pool">
            <stop className="lamp-glow-stop" stopOpacity=".65" />
            <stop offset="1" className="lamp-glow-stop" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path className="lamp-beam" d="M108 48 170 111 95 83 88 57Z" fill="url(#lamp-light)" />
        <ellipse className="lamp-pool" cx="133" cy="100" rx="42" ry="17" fill="url(#desk-lamp-pool)" />
        <ellipse className="desk-contact" cx="53" cy="132" rx="38" ry="5" />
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
      <ellipse className="desk-contact" cx="75" cy="101" rx="54" ry="7" />
      <ellipse className="coffee-coaster" cx="75" cy="94" rx="54" ry="12" />
      <ellipse className="coffee-coaster-line" cx="75" cy="94" rx="47" ry="8" />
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
      <svg className="desk-pencil" viewBox="0 0 100 26" aria-hidden="true">
        <path className="pencil-body" d="M16 7H85V19H16L3 13Z" />
        <path className="pencil-wood" d="M16 7 3 13 16 19Z" />
        <path className="pencil-tip" d="M3 13 8 10.5V15.5Z" />
        <path className="pencil-eraser" d="M85 7H93Q98 7 98 13T93 19H85Z" />
        <path className="pencil-line" d="M18 11H82M83 7V19" />
      </svg>
    </div>
  );
}

```

## components/dashboard/nearest-schedule-card.tsx
```tsx
import { CalendarDays, Clock3 } from "lucide-react";
import { localDate } from "@/lib/mock-data";
import type { StudySchedule } from "@/lib/types";

export function NearestScheduleCard({ schedules, now, onAdd }: { schedules: StudySchedule[]; now: Date | null; onAdd: () => void }) {
  const today = now ? localDate(now) : "";
  const time = now ? String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0") : "";
  const upcoming = now ? [...schedules]
    .filter(item => item.date > today || (item.date === today && item.startTime >= time))
    .sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime))[0] : undefined;
  const next = upcoming;

  return (
    <article className="desk-card nearest-card">
      <h2><Clock3 size={17} /> Terdekat</h2>
      {next ? <>
        <strong className="schedule-time">{next.startTime}</strong>
        <p>{next.title}</p>
        <span className={"nearest-badge schedule-color-" + next.color}>{next.date === today ? "Terdekat" : "Berikutnya"}</span>
      </> : <div className="schedule-empty"><p className="card-muted"><CalendarDays size={15} aria-hidden="true" /> Belum ada jadwal berikutnya.</p>
        <button type="button" className="text-action" onClick={onAdd}>+ Tambah jadwal</button></div>}
    </article>
  );
}

```

## components/dashboard/streak-card.tsx
```tsx
import { Flame } from "lucide-react";
import type { StreakStats } from "@/lib/types";

export function StreakCard({ streak, weekActiveDays }: { streak: number; weekActiveDays: StreakStats["weekActiveDays"] }) {
  return (
    <article className="desk-card desk-streak">
      <h2><span className={"desk-flame" + (streak > 0 ? " flame-active" : "")}><Flame size={18} fill="currentColor" /></span><span className="streak-heading"><span>Streak</span><strong>{streak} Hari</strong></span></h2>
      <div className="streak-days" aria-label={weekActiveDays.filter(Boolean).length + " dari 7 hari aktif"}>
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((day, index) => (
          <span key={day} className={"streak-day" + (weekActiveDays[index] ? " active" : "")} aria-hidden="true"><i /><small>{day}</small></span>
        ))}
      </div>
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

export function QuickAddModal({ onClose, onAdd, initialKind = "task" }: { onClose: () => void; onAdd: (item: QuickItem) => void; initialKind?: QuickItem["kind"] }) {
  const [kind, setKind] = useState<QuickItem["kind"]>(initialKind);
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
