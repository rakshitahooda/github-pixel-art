const HEART = [
  "01100110",
  "11111111",
  "11111111",
  "01111110",
  "00111100",
  "00011000",
  "00000000"
];

function validatePattern(pattern) {
  if (!Array.isArray(pattern) || pattern.length === 0) {
    throw new Error("pattern must be a non-empty array of rows");
  }
  const width = typeof pattern[0] === "string" ? pattern[0].length : 0;
  if (width === 0) {
    throw new Error("pattern rows must be non-empty strings of 0 and 1");
  }
  for (const row of pattern) {
    if (typeof row !== "string" || row.length !== width || !/^[01]+$/.test(row)) {
      throw new Error("pattern rows must be equal-length strings of 0 and 1");
    }
  }
  return pattern;
}

function renderPattern(pattern) {
  validatePattern(pattern);
  return pattern
    .map(row => [...row].map(pixel => pixel === "1" ? "🟪" : "⬛").join(""))
    .join("\n");
}

module.exports = { HEART, validatePattern, renderPattern };
