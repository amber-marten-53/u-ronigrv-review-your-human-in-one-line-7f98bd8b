import { mkdirSync, writeFileSync } from "node:fs";

// A politely negotiated opinion; the rating is the punchline.
const review =
  "My human asked for my honest opinion. After 47 regenerations, we found it: 5/5 stars.";

const characters = [...review].length;
if (characters < 1 || characters > 140 || /[\r\n]/u.test(review)) {
  throw new Error("Review must be one line of 1 to 140 characters.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, { encoding: "utf8" });
