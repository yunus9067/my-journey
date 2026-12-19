const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  }).outputText;
  module._compile(output, filename);
};
const { tasks, markers, preferences, focusTimer } = require("../lib/repositories/index.ts");
const { dateSchema, focusTimerSchema } = require("../lib/validation.ts");
const { importLocal } = require("../lib/repositories/import-local.ts");
const dbModule = require("../lib/db.ts");

function recorder(rows = []) {
  const calls = [];
  return { calls, async query(sql, values) { calls.push({ sql, values }); return { rows, rowCount: rows.length }; } };
}
test("tanggal dan bentuk timer tervalidasi", () => {
  assert.equal(dateSchema.safeParse("2026-02-30").success, false);
  assert.equal(dateSchema.safeParse("2028-02-29").success, true);
  assert.equal(focusTimerSchema.safeParse({ status: "paused", durationSeconds: 1500, remainingSeconds: 60, endTime: null }).success, true);
});
test("operasi koleksi memakai user dan kunci terpisah", async () => {
  const db = recorder([{ id: "review", date: "2026-12-20", title: "Review", done: false }]);
  const result = await tasks.get("user-a", "review", db);
  assert.equal(result.title, "Review");
  assert.match(db.calls[0].sql, /WHERE user_id = \$1 AND id = \$2/);
  assert.deepEqual(db.calls[0].values, ["user-a", "review"]);
  await tasks.update("user-a", "review", { done: true }, db);
  assert.deepEqual(db.calls[1].values, ["user-a", "review", true]);
});
test("penanda dan preferensi menggunakan kunci masing-masing", async () => {
  const db = recorder();
  await markers.remove("user-a", "2026-12-20", db);
  assert.deepEqual(db.calls[0].values, ["user-a", "2026-12-20"]);
  await preferences.update("user-a", { lang: "en" }, db);
  assert.deepEqual(db.calls[1].values, ["user-a", "en"]);
  await focusTimer.remove("user-a", db);
  assert.deepEqual(db.calls[2].values, ["user-a"]);
});

test("impor menyimpan timer dan riwayat terpisah, lalu melewati impor ulang", async () => {
  const calls = [];
  let claimed = false;
  let releases = 0;
  const client = {
    async query(sql, values) {
      calls.push({ sql, values });
      if (sql.startsWith("INSERT INTO local_imports")) {
        const rowCount = claimed ? 0 : 1;
        claimed = true;
        return { rows: [], rowCount };
      }
      return { rows: [], rowCount: 0 };
    },
    release() { releases++; },
  };
  const original = dbModule.getPool;
  dbModule.getPool = () => ({ connect: async () => client });
  try {
    const snapshot = {
      desk: { tasks: [], schedules: [] },
      focusTimer: { status: "paused", durationSeconds: 1500, remainingSeconds: 60, endTime: null },
      focusSessions: [{ id: "session-1", startedAt: "2026-12-20T08:00:00Z", durationSeconds: 1500 }],
    };
    assert.deepEqual(await importLocal("user-a", snapshot), { imported: true });
    assert.ok(calls.some(c => c.sql.startsWith("INSERT INTO focus_timer_state")));
    assert.ok(calls.some(c => c.sql.startsWith("INSERT INTO focus_sessions")));
    const before = calls.length;
    assert.deepEqual(await importLocal("user-a", snapshot), { imported: false });
    assert.equal(calls.length - before, 3);
    assert.equal(releases, 2);
  } finally {
    dbModule.getPool = original;
  }
});
