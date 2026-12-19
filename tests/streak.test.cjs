const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  module._compile(output, filename);
};

const { getStreakStats, formatLocalDate, loadDeskData, saveDeskData } = require("../lib/storage.ts");
const task = date => ({ id: date, date, title: "Tugas", done: true, createdAt: "" });
const marker = completedSticker => ({ highlighter: "none", mood: "none", completedSticker });
const now = new Date(2026, 11, 20, 0, 15); // Minggu, waktu lokal
const stats = (dates, markers = {}) => getStreakStats({ tasks: dates.map(task), markers }, now);

test("tanggal lokal dan urutan Senin–Minggu", () => {
  assert.equal(formatLocalDate(now), "2026-12-20");
  assert.deepEqual(stats(["2026-12-14", "2026-12-16", "2026-12-20"]), {
    currentStreak: 1, weekActiveDays: [true, false, true, false, false, false, true],
  });
});

test("hari ini belum aktif mempertahankan streak kemarin", () => {
  assert.equal(stats(["2026-12-18", "2026-12-19"]).currentStreak, 2);
  assert.equal(stats(["2026-12-17", "2026-12-18"]).currentStreak, 0);
});

test("override manual mengalahkan checklist", () => {
  assert.deepEqual(stats(["2026-12-18", "2026-12-19", "2026-12-20"], {
    "2026-12-19": marker(false), "2026-12-20": marker(false), "2026-12-18": marker(true),
  }), { currentStreak: 0, weekActiveDays: [false, false, false, false, true, false, false] });
  assert.equal(stats(["2026-12-19"], { "2026-12-20": marker(true) }).currentStreak, 2);
  assert.equal(stats(["2026-12-20"], { "2026-12-20": marker(null) }).currentStreak, 1);
});

test("streak melintasi batas bulan dan minggu", () => {
  const result = getStreakStats({ tasks: ["2026-12-30", "2026-12-31", "2027-01-01"].map(task), markers: {} }, new Date(2027, 0, 1, 12));
  assert.equal(result.currentStreak, 3);
  assert.deepEqual(result.weekActiveDays, [false, false, true, true, true, false, false]);
});

test("nilai streak lama dibuang tanpa menghapus data lain", () => {
  let raw = JSON.stringify({ nickname: "Ayu", theme: "light", tasks: [task("2026-12-20")], schedules: [], notes: [], markers: {}, streak: 99 });
  global.window = { localStorage: { getItem: () => raw, setItem: (_, value) => { raw = value; } }, dispatchEvent: () => {} };
  const data = loadDeskData(now);
  assert.equal("streak" in data, false);
  assert.equal(getStreakStats(data, now).currentStreak, 1);
  saveDeskData(data);
  assert.equal("streak" in JSON.parse(raw), false);
  assert.equal(JSON.parse(raw).nickname, "Ayu");
});
