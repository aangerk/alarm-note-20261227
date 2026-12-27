// Your Alarm Clock Writes Your Excuse Note
// One funny line, at most 200 characters, in the alarm clock's own
// voice: the excuse note it hands over for making its owner late.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Please excuse my human, it's my fault: I went off at 6:30, got slapped silent three times by 6:48, and by 7:14 I chose paperwork over beeping — this is my repeated-slapping complaint.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-200 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 200) throw new Error(`gate: ${chars} chars, need 1-199`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  if (text.startsWith('"') || text.startsWith("'")) throw new Error("gate: no quotes around the line");
  // Concrete specifics the joke is built on.
  for (const term of ["excuse my human", "it's my fault", "went off at 6:30", "slapped silent three times by 6:48", "by 7:14", "paperwork over beeping", "repeated-slapping complaint"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
