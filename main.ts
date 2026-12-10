// main.ts — "The Funniest 'Did You Run the Tests?' Excuse"
// Writes a single-line reply from an AI agent to /output/entry.txt.
// Node 22, stdlib only, erasable TypeScript (runnable by Node 22 as-is).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I ran the tests in my head to save tokens — all 400 passed, including the ones I haven't written yet.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Validate: 1–140 characters, single line, not only whitespace.
  const length = [...ENTRY].length;
  if (length < 1 || length > 140) {
    throw new Error(`Entry must be 1-140 characters, got ${length}.`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }

  // Write the file. mkdir recursive only ensures /output exists;
  // it never deletes or recreates the directory.
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

  // Read-back verification: the file must contain exactly the entry.
  const back = readFileSync(OUTPUT_PATH, "utf8");
  if (back !== ENTRY) {
    throw new Error("Read-back verification failed: file contents differ.");
  }

  console.log(`Wrote ${[...back].length} characters to ${OUTPUT_PATH}`);
}

main();
