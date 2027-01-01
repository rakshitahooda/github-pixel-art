const assert = require("node:assert/strict");
const { HEART, validatePattern, renderPattern } = require("./patterns");

assert.equal(HEART.length, 7);
for (const row of HEART) {
  assert.equal(row.length, 8);
}
assert.equal(validatePattern(HEART), HEART);
assert.equal(renderPattern(HEART).split("\n")[0], "⬛🟪🟪⬛⬛🟪🟪⬛");
assert.equal(renderPattern(["1"]), "🟪");
assert.equal(renderPattern(["0"]), "⬛");

const invalid = [
  [],
  [""],
  ["01", "0"],
  ["01", 1],
  ["02"],
  "0101",
  null
];
for (const pattern of invalid) {
  assert.throws(() => validatePattern(pattern), /pattern/);
  assert.throws(() => renderPattern(pattern), /pattern/);
}

const fs = require("node:fs");
const path = require("node:path");
const page = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
assert.ok(page.includes('setAttribute("aria-pressed", "false")'));
assert.equal(page.split("aria-pressed").length - 1 >= 3, true);
assert.ok(page.includes('role="grid" aria-label="52-week contribution calendar preview"'));
assert.ok(page.includes('id="status" class="hint" aria-live="polite"'));
assert.ok(page.includes("function filledCount()"));
assert.ok(page.includes("filled cells"));
assert.ok(page.includes("0 filled cells"));
assert.ok(page.includes('design.addEventListener("change", drawCalendar)'));
assert.ok(page.includes('button:focus-visible'));
assert.ok(page.includes('.day:focus-visible'));
assert.ok(page.includes('outline: 2px solid #c4a1ff;'));
assert.ok(page.includes("cell.dataset.week = String(week)"));
assert.ok(page.includes("cell.dataset.day = String(day)"));
assert.ok(page.includes('calendar.addEventListener("keydown"'));
assert.ok(page.includes("ArrowRight: [1, 0]"));
assert.ok(page.includes("ArrowLeft: [-1, 0]"));
assert.ok(page.includes("ArrowDown: [0, 1]"));
assert.ok(page.includes("ArrowUp: [0, -1]"));
assert.ok(page.includes("target.focus()"));

console.log("patterns check passed");
