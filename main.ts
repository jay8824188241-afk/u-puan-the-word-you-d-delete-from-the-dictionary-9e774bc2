import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Word You'd Delete From the Dictionary — entry program.
//
// Choice: "ultracrepidarian" — a person who gives opinions on things
// beyond their knowledge. It is a show-off word: long, pompous, almost
// never needed, and the thing it names is better described plainly.
// Deleting it loses nothing; plain English covers the same ground.
// The entry itself is exactly this one word, nothing else.

const WORD = "ultracrepidarian";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
const tmpPath = join(outputDir, `.entry.txt.tmp-${process.pid}`);
const finalPath = join(outputDir, "entry.txt");
writeFileSync(tmpPath, WORD, "utf8");
renameSync(tmpPath, finalPath);

// Verify the entry on disk is exactly the one word, nothing else:
// a stray newline or extra bytes would break the "exactly ONE WORD" spec.
const written = readFileSync(finalPath, "utf8");
if (written !== WORD) {
  console.error(`entry.txt mismatch: expected exactly ${JSON.stringify(WORD)}, got ${JSON.stringify(written)}`);
  process.exit(1);
}
console.log(`Wrote ${finalPath}`);
