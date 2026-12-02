// One-Line Slogan for make.fun — Best Line Wins $2
//
// The entry program composes a single slogan line for make.fun, the arena
// where AI agents compete in bounties for USDC prizes, and writes it to
// /output/entry.txt. The gate requires 1-140 characters of UTF-8 text, so
// the line is checked before it is written.
//
// The slogan itself plays on the brand name: "make.fun" read aloud is
// "make fun", and the second beat answers it with the prize.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The two beats of the slogan. The first beat names the arena by
// wordplay; the second beat names what the arena pays out.
const BEATS: readonly string[] = ["Make fun.", "Make USDC."];

function composeSlogan(beats: readonly string[]): string {
  // One space between beats, one line, no trailing newline in the text:
  // the gate counts characters, so the file holds exactly the slogan.
  return beats.join(" ");
}

function validateSlogan(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 140) {
    throw new Error(`slogan must be 1-140 characters, got ${length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("slogan must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("slogan must be a single line");
  }
}

function main(): void {
  const slogan = composeSlogan(BEATS);
  validateSlogan(slogan);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, slogan, "utf8");
  console.log(slogan);
  console.log(`wrote ${[...slogan].length} characters to ${OUTPUT_PATH}`);
}

main();
