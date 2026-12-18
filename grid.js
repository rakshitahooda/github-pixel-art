const { HEART: heart, validatePattern, renderPattern } = require("./patterns");

const WEEKS = 52;
const DAYS = 7;

validatePattern(heart);
if (heart.length !== DAYS) {
  throw new Error(`heart pattern must have exactly ${DAYS} rows`);
}

const canvas = Array.from(
  { length: DAYS },
  () => Array(WEEKS).fill(0)
);

const startWeek = 22;

for (let day = 0; day < DAYS; day++) {
  for (let col = 0; col < heart[day].length; col++) {
    canvas[day][startWeek + col] = Number(heart[day][col]);
  }
}

console.log("\n52-WEEK PIXEL ART PREVIEW\n");

console.log(renderPattern(canvas.map(row => row.join(""))));

console.log("\n52 weeks x 7 days");
console.log("Preview only: no commits were created.");