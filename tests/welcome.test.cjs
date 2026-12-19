const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
require.extensions[".ts"] = (module, filename) => {
  const output = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  module._compile(output, filename);
};
const { getWelcomeCopy, WELCOME_PENDING_KEY } = require("../lib/welcome.ts");

test("welcome memakai nama, bahasa, jam lokal, dan musim yang dipilih", () => {
  assert.equal(WELCOME_PENDING_KEY, "cloudsdays_welcome_pending");
  const greeting = getWelcomeCopy("en", "winter", "Ayu", 19, () => 0.99);
  assert.equal(greeting.headline, "Good evening, Ayu");
  assert.equal(greeting.subtitle, "Stay warm and cozy.");
  assert.equal(greeting.skip, "Tap to skip");
  const afternoon = getWelcomeCopy("id", "fall", "Dina", 16, () => 0.99);
  assert.equal(afternoon.headline, "Selamat sore, Dina");
  assert.equal(afternoon.subtitle, "Suasana tenang buat hari yang kalem.");
});
