// main.ts — Your Houseplant's One-Line Review of You (make.fun bounty)
// Run: node main.ts
// Writes one line, at most 199 characters, to output/entry.txt:
// the review a houseplant would give its caretaker, in the plant's own voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I give him three stars: he waters me like a rumour, moves me like furniture, and still expects applause for keeping me alive.";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = join(root, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

// Also write to /output (or MAKEFUN_OUTPUT_DIR), the path the make.fun
// scorer reads: /output/entry.txt.
const extDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(extDir, { recursive: true });
  writeFileSync(join(extDir, "entry.txt"), LINE + "\n", "utf8");
} catch {
  // /output may not be writable in a local run; output/entry.txt is the fallback.
}
console.log(`Wrote ${LINE.length} characters to output/entry.txt`);
