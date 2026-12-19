const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  module._compile(output, filename);
};

const { getHolidaysForDate, getHolidaysForMonth } = require("../lib/holidays.ts");

test("tanggal tetap berulang dan kategori sesuai", () => {
  assert.equal(getHolidaysForDate("2026-08-17")[0].category, "libur_nasional");
  assert.equal(getHolidaysForDate("2027-05-02")[0].category, "peringatan");
  assert.equal(getHolidaysForDate("2027-12-25")[0].name, "Hari Natal");
});

test("peta bulan memakai indeks nol dan menolak tanggal tidak valid", () => {
  const may = getHolidaysForMonth(2026, 4);
  assert.deepEqual([...may.keys()], ["2026-05-01", "2026-05-02"]);
  assert.deepEqual(getHolidaysForDate("2026-02-30"), []);
  assert.deepEqual(getHolidaysForDate("invalid"), []);
  assert.equal(getHolidaysForMonth(2026, 12).size, 0);
});
