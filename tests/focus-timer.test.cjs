const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  module._compile(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, filename);
};
const { createFocusTimer, resolveFocusTimer, loadFocusTimer, saveFocusTimer } = require("../lib/storage.ts");

test("durasi awal dan hitung mundur memakai waktu akhir", () => {
  assert.deepEqual(createFocusTimer(), { status: "idle", durationSeconds: 1500, remainingSeconds: 1500, endTime: null });
  const running = { status: "running", durationSeconds: 300, remainingSeconds: 300, endTime: 400000 };
  assert.equal(resolveFocusTimer(running, 101500).remainingSeconds, 299);
  assert.deepEqual(resolveFocusTimer(running, 400001), { ...running, status: "finished", remainingSeconds: 0, endTime: null });
  assert.equal(resolveFocusTimer({ ...running, status: "paused", endTime: null }, 999999).remainingSeconds, 300);
});

test("refresh membaca waktu akhir dan menyimpan status finished saat kedaluwarsa", () => {
  const values = new Map();
  global.window = { localStorage: { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) }, dispatchEvent: () => {} };
  saveFocusTimer({ status: "running", durationSeconds: 300, remainingSeconds: 300, endTime: Date.now() - 1000 });
  const loaded = loadFocusTimer();
  assert.equal(loaded.status, "finished");
  assert.equal(loaded.remainingSeconds, 0);
  assert.equal(loaded.endTime, null);
  assert.equal(JSON.parse(values.get("aturharimu-focus-timer-v1")).status, "finished");
});

test("timer jeda tetap tersimpan dan data rusak kembali ke idle", () => {
  const values = new Map();
  global.window = { localStorage: { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) }, dispatchEvent: () => {} };
  const paused = { status: "paused", durationSeconds: 900, remainingSeconds: 123, endTime: null };
  saveFocusTimer(paused);
  assert.deepEqual(loadFocusTimer(), paused);
  values.set("aturharimu-focus-timer-v1", '{"status":"running","durationSeconds":900}');
  assert.equal(loadFocusTimer().status, "idle");
});
