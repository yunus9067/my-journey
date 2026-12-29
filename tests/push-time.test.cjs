const test = require("node:test");
const assert = require("node:assert/strict");
const { localPushTime } = require("../lib/push-time.cjs");

test("pengingat jatuh tempo pukul 19 menurut zona perangkat", () => {
  assert.deepEqual(localPushTime(new Date("2026-12-29T11:59:00Z"), "Asia/Jakarta"),
    { date: "2026-12-29", due: false });
  assert.deepEqual(localPushTime(new Date("2026-12-29T12:00:00Z"), "Asia/Jakarta"),
    { date: "2026-12-29", due: true });
});
test("tanggal dan daylight saving mengikuti zona waktu", () => {
  assert.deepEqual(localPushTime(new Date("2026-07-01T23:00:00Z"), "America/New_York"),
    { date: "2026-07-01", due: true });
  assert.deepEqual(localPushTime(new Date("2026-01-01T23:00:00Z"), "America/New_York"),
    { date: "2026-01-01", due: false });
  assert.deepEqual(localPushTime(new Date("2026-12-29T17:00:00Z"), "Asia/Jakarta"),
    { date: "2026-12-30", due: false });
});
