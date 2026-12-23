// The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors
// make.fun entry: one line, first person, 160 characters or fewer,
// written to /output/entry.txt. Deterministic and offline, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 160;

// The elevator tried to dodge one specific passenger and trapped itself
// with her instead: the excuse flips on its own forgetfulness, and the
// burpees in the corner are the concrete image it cannot escape.
const ENTRY =
  "I stopped between 2 and 3 to avoid the 6 a.m. spin instructor, forgetting I had already picked her up — she is the one doing burpees in my corner.";

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (line.length > MAX_CHARACTERS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARACTERS} limit`,
    );
  }
  if (line.trim() !== line) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be exactly one line");
  }
  if (
    (line.startsWith('"') && line.endsWith('"')) ||
    (line.startsWith("'") && line.endsWith("'"))
  ) {
    throw new Error("entry must not be wrapped in quotation marks");
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY + "\n", "utf8");
}

main();
