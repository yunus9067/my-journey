const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  module._compile(output, filename);
};

const { translate, remainingLabel, daysLabel, displayNickname, localeForLanguage, LANGUAGE_STORAGE_KEY } = require("../lib/i18n.ts");
const { formatDate } = require("../lib/mock-data.ts");
const { seasonLabel } = require("../lib/seasons.ts");

test("terjemahan dan pluralisasi mengikuti bahasa", () => {
  assert.equal(LANGUAGE_STORAGE_KEY, "cloudsdays_lang");
  assert.equal(translate("en", "Meja Belajar"), "Study Desk");
  assert.equal(remainingLabel("en", 0), "No tasks left today");
  assert.equal(remainingLabel("en", 1), "1 task left today");
  assert.equal(remainingLabel("en", 3), "3 tasks left today");
  assert.equal(daysLabel("en", 1), "1 Day");
  assert.equal(daysLabel("en", 4), "4 Days");
  assert.equal(translate("id", "Judul"), "Judul");
});

test("tanggal, musim, dan nama panggilan tetap sesuai konteks", () => {
  assert.equal(localeForLanguage("en"), "en-US");
  assert.equal(formatDate("2026-12-01", { month: "long", year: "numeric" }, "en"), "December 2026");
  assert.equal(seasonLabel("spring", "en"), "Spring · Mar–May");
  assert.equal(displayNickname("en", "Teman", true), "Friend");
  assert.equal(displayNickname("en", "Teman", false), "Teman");
  assert.equal(displayNickname("en", "Ayu"), "Ayu");
});
