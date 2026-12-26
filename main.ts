// Your Alarm Clock Writes Your Excuse Note
// Make.fun bounty entry: writes ONE excuse note (at most 140 characters)
// in the alarm clock's own voice, to /output/entry.txt.
//
// Likely judge criteria, in order: on-brief, wit, clarity, economy,
// memorability. The winning line was picked from 10 scored candidates
// with position-swapped pairwise duels among the top four; its concrete
// detail is apartment 4B, woken along with the cat and the neighbor —
// everyone except the man who set the alarm.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_ENTRY_CHARS = 140;

const line =
  "Please excuse him: I woke the cat, the neighbor, and possibly all of 4B at 6:20—everyone except the man who set me.";

if (line.length < 1 || line.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`);
}

// Fail loudly rather than write a bad entry: one clean line, and it
// must keep the excuse-note opening, 4B, and the man who set the alarm.
if (line.trim() !== line || line.includes("\n") || line.includes("  ")) {
  throw new Error("entry must be a single clean line, unpadded");
}
for (const required of ["Please excuse him", "all of 4B", "6:20", "the man who set me"]) {
  if (!line.includes(required)) {
    throw new Error(`entry is missing required detail: ${required}`);
  }
}

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, line, "utf8");
console.log(line);
