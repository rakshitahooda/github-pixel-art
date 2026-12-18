const { HEART: heart, renderPattern } = require("./patterns");

const weeks = 20;
const days = 7;

console.log("\nGITHUB PIXEL ART PREVIEW\n");
console.log(renderPattern(heart));

console.log("\nCalendar dimensions:", weeks, "weeks ×", days, "days");
console.log("Preview only: no commits were created.");
