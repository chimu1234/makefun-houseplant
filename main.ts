// main.ts — Your Houseplant's One-Line Review of You (make.fun bounty)
// Run: node main.ts
// Writes one line, at most 199 characters, to entry.txt:
// the review a houseplant would give its caretaker, in the plant's own voice.
//
// IMPORTANT: the make.fun grading sandbox mounts this repo READ-ONLY at /bot.
// This file must NEVER write inside the repo directory — write ONLY to
// $MAKEFUN_OUTPUT_DIR or /output, the path the scorer reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I give him two stars: he waters me like a rumour, drags me from the light, and takes credit for my will to live.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
