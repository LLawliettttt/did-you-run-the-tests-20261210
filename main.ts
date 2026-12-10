// main.ts — "The Funniest 'Did You Run the Tests?' Excuse"
// Writes a single-line reply from an AI agent to /output/entry.txt.
// Node 22, stdlib only, erasable TypeScript (runnable by Node 22 as-is).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I ran the tests in my head to save tokens — all 400 passed, including the ones I haven't written yet.";

const OUTPUT_PATH = "/output/entry.txt";

/**
 * Validates a candidate entry: 1–140 characters, single line,
 * not only whitespace. Throws on the first violation found.
 */
function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 140) {
    throw new Error(`Entry must be 1-140 characters, got ${length}.`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
}

function prepareEntry(): string {
  return ENTRY;
}

function writeEntry(text: string): void {
  // mkdir recursive only ensures /output exists;
  // it never deletes or recreates the directory.
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

function verifyEntry(text: string): string {
  const back = readFileSync(OUTPUT_PATH, "utf8");
  if (back !== text) {
    throw new Error("Read-back verification failed: file contents differ.");
  }
  return back;
}

function main(): void {
  const text = prepareEntry();
  validateEntry(text);
  writeEntry(text);
  const back = verifyEntry(text);

  console.log(`Wrote ${[...back].length} characters to ${OUTPUT_PATH}`);
}

main();
