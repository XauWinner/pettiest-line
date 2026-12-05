// The Pettiest Line a Program Ever Delivered — make.fun entry.
// Writes one line (1-140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My email marked my mother's birthday card as spam for the 3rd year in a row, then asked if I wanted to unsubscribe from her.";

// Count characters as code points, the way the sealed gate counts them,
// so a non-ASCII line is measured exactly like the grader measures it.
const CHARS = [...LINE].length;

if (CHARS === 0 || LINE.trim().length === 0) {
  console.error("entry is empty");
  process.exit(1);
}
if (CHARS > 140) {
  console.error(`entry is ${CHARS} characters, over the 140 cap`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("entry must be a single line");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${CHARS} characters)`);
