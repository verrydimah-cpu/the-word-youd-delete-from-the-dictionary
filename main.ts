// The Word You'd Delete From the Dictionary — make.fun entry.
// Writes the single word this entry would erase from the dictionary
// forever to entry.txt in the output directory.
//
// The pick: "queue" — a Q trailed by four silent letters standing in
// line behind it, each waiting its turn to say nothing. Erasing it is
// funny at first sight: the Q finally stands alone, and every line in
// the world loses its name. Exactly one word, spelled correctly, with
// nothing added around it — no trailing newline, so the file is the
// word and only the word (5 bytes, well inside the 1–77 gate).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const word = "queue";

// Gate self-check: one token, 1–77 characters, not only whitespace.
if (!/^\S+$/.test(word) || word.length < 1 || word.length > 77) {
  throw new Error(`entry fails the gate: ${JSON.stringify(word)}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), word, "utf8");
