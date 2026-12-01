// Pets Complain: One Line, One Laugh
// Entry: one line in a dog's voice, complaining about its human.
// The joke is built from three beats, each a named part, joined in order:
//   1. the setup    — the human's long absence
//   2. the betrayal — the human comes home smelling of other dogs
//   3. the punch    — the dog kept count
// The program writes the single line to /output/entry.txt.
// The gate allows 1 to 140 UTF-8 characters; anything outside that
// range is a hard failure, so the guard below exits 1 on violation.

import { mkdirSync, writeFileSync } from "node:fs";

const SETUP = "You leave for eight hours";
const BETRAYAL = "and come home smelling like three other dogs.";
const PUNCH = "I counted.";

const line = [SETUP, BETRAYAL, PUNCH].join(" ");

// Real length guard: the sealed scorer only accepts 1-140 characters of
// non-whitespace UTF-8 text. Count Unicode code points (not UTF-16 code
// units) so the guard matches the gate's character count, and reject a
// whitespace-only line outright. Any violation is a hard failure.
const charCount = [...line].length;
if (charCount < 1 || charCount > 140 || line.trim().length === 0) {
  console.error(
    `entry must be 1-140 characters, got ${charCount}: ${JSON.stringify(line)}`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
