// The Funniest Excuse for Skipping a Meeting — make.fun one-line entry.
// SPDX-License-Identifier: MIT
// Writes exactly one line — the excuse — to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

const EXCUSE =
  "Sorry, I can't make the meeting — my calendar and I are in couples therapy today, and this is the session where we work on boundaries.";

function main(): void {
  const line = EXCUSE.trim();
  if (line.length === 0) {
    throw new Error("excuse must not be empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("excuse must not contain control characters");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`excuse is ${line.length} characters, over the ${MAX_CHARS} limit`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
