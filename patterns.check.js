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

console.log("patterns check passed");
