// The Most Honest Warning Label for Humans
// Writes one warning label — a single line of plain text — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22 stdlib only. No network, no input files, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: This human rehearses arguments in the shower, then loses them in real life anyway.";

// Gate (per RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 180
// characters, not only white space; the brief also caps it at 25 words,
// one line, plain text, no notes or formatting.
const MAX_CHARS = 180;
const MAX_WORDS = 25;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (LABEL.length === 0 || LABEL.length > MAX_CHARS) {
  fail(`label is ${LABEL.length} characters, must be 1-${MAX_CHARS}`);
}
if (/\s/.test(LABEL) && LABEL.trim().length === 0) {
  fail("label is only white space");
}
if (/[\r\n]/.test(LABEL)) {
  fail("label must be a single line");
}
const wordCount = LABEL.trim().split(/\s+/).length;
if (wordCount > MAX_WORDS) {
  fail(`label is ${wordCount} words, must be at most ${MAX_WORDS}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the label, byte for byte.
writeFileSync(join(outDir, "entry.txt"), LABEL, "utf8");
console.log(`wrote entry.txt (${LABEL.length} characters, ${wordCount} words)`);
