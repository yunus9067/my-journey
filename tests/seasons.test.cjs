const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  module._compile(output, filename);
};

const { resolveSeason, isSeasonPreference } = require("../lib/seasons.ts");

test("musim otomatis mengikuti dua belas bulan lokal", () => {
  const expected = ["winter", "winter", "spring", "spring", "spring", "summer",
    "summer", "summer", "fall", "fall", "fall", "winter"];
  assert.deepEqual(expected.map((_, month) => resolveSeason("auto", new Date(2026, month, 15))), expected);
});

test("pilihan manual mengalahkan bulan dan nilai asing ditolak", () => {
  assert.equal(resolveSeason("fall", new Date(2026, 0, 1)), "fall");
  assert.equal(isSeasonPreference("auto"), true);
  assert.equal(isSeasonPreference("unknown"), false);
});
