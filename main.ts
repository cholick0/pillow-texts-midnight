import { mkdirSync, writeFileSync } from "node:fs";

// Your Pillow Texts You at Midnight: one line, at most 140 characters,
// ending with a period, in the pillow's own voice.
const entry =
  "u up? flip me for the cool side once more and I'm posting your drool pics.";

// Self-check against the gate: 1-140 characters, one line, ends in a period.
if (entry.length < 1 || entry.length > 140 || !entry.endsWith(".")) {
  throw new Error(`entry is ${entry.length} characters, must be 1-140 and end with a period`);
}
if (entry.includes("\n") || entry !== entry.trim()) {
  throw new Error("entry must be one line with no edge whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(`wrote ${entry.length} characters to ${outDir}/entry.txt`);
