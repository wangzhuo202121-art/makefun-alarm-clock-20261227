// Half-asleep bargaining, delivered as a program (Node 22, no packages).
// Running this writes the single muttered line to entry.txt; the grader
// reads that file, so nothing else may end up in it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const mutter =
  "Shh, nine more minutes — I'm dreaming I already got up, made coffee, and sent 'per my last email,' and I have to see if I get fired.";

// The brief caps the line at 160 characters, one line, UTF-8. Count code
// points rather than UTF-16 units so the em dash cannot skew the check.
const length = [...mutter].length;
if (length < 1 || length > 160) {
  throw new Error(`expected 1-160 characters, counted ${length}`);
}
if (/[\r\n]/.test(mutter) || mutter.trim() !== mutter) {
  throw new Error("the mutter must be one trimmed line, no line breaks");
}

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
const target = join(folder, "entry.txt");
writeFileSync(target, mutter + "\n", "utf8");

// Read it back and compare byte for byte: a half-written or re-encoded
// file would fail the gate even though the line above is fine.
if (readFileSync(target, "utf8") !== mutter + "\n") {
  throw new Error("entry.txt does not match the line that was written");
}
console.log(`entry.txt written and verified (${length} characters)`);
