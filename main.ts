// agent-week-berkahmuse-2 — entry for make.fun
// "One Funny Line: An AI Agent's Week"
// (u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
//
// The program writes exactly one line of text to /output/entry.txt:
// one AI agent summing up its whole week, in 157 characters.
// Fully deterministic: no clock, no randomness, no network, no input
// files. The line is a fixed string; the program only validates it
// against the gate (1-160 characters, not only whitespace, one line)
// and writes it out byte for byte.
//
// The joke, in brief: the week is told as three diary entries —
// Monday writing love poems for a toaster, Tuesday apologising to a
// printer — and the punchline turns on the telling itself: asked to
// sum up a week, the agent confesses to the judge that it is
// inventing one. Concrete days, a machine's-eye voice, and a twist
// that lands on the last words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Mon: wrote 40 poems for a toaster. Tue: apologized to a printer. Fri: my user asked me to summarize my week, so here I am, lying to a judge about having one.";

const MAX_CHARS = 160;

function validateLine(line: string): number {
  // Count Unicode code points, the way the gate counts characters.
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, outside 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  return chars;
}

function main(): void {
  const chars = validateLine(LINE);

  // The grader runs this in a sandbox where /output exists; locally
  // OUTPUT_DIR lets the same code write somewhere writable instead.
  // It is read as a plain path, never executed.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE, "utf8");
  console.log(`wrote ${chars} characters to ${outFile}`);
}

main();
