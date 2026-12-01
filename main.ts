import { mkdirSync, writeFileSync } from "node:fs";

// One line (max 160 chars) — a roast of a tech startup pitch.
// Angle: the "Uber for X" pitch with AI sprinkled on top — zero revenue,
// huge burn, and a TAM slide that conjures a $40B market out of thin air.
// The punchline lands on the ask itself: wire the money before anyone
// notices the demo is held together by hope. The TAM slide is the most
// recognizable piece of pitch-deck theatre, so the roast targets it
// instead of the demo.
const LINE =
  "We're the AI-powered Uber for dog walkers: $0 revenue, $400K monthly burn, and a TAM slide claiming a $40B market — wire the $2M before the demo crashes.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry length ${LINE.length} outside gate 1-160`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
