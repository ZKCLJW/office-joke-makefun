// One-Line Office Joke Laugh-Off — entry program.
//
// Writes exactly one office joke to /output/entry.txt (or to the
// directory $MAKEFUN_OUTPUT_DIR names). Node standard library only,
// no network, and the same bytes on every run.
//
// The joke turns HR's corporate-family line literal: if we are a
// family, the speaker wants to know when the will is read. It stays
// on one office subject, lands its twist in a single breath, and
// steers clear of the recycled printer and Monday punchlines the
// judge's brief penalises.
import * as fs from "node:fs";
import * as path from "node:path";

const JOKE = "HR said we're a family, so I asked when the will reading is.";

// Terms the judge's brief centres on: a meeting, a manager, a
// deadline, a cubicle, a commute — or HR itself. The sealed gate
// only checks length, but an entry that names none of these is not
// really an office joke, so the program refuses to write one.
const OFFICE_TERMS = [
  "HR",
  "manager",
  "meeting",
  "deadline",
  "cubicle",
  "commute",
  "office",
];

function checkOffice(text: string): void {
  // Word-boundary match: a plain substring test would let "HR" match
  // inside "through" and "office" inside "officer", so anchor each
  // term to word edges instead.
  const named = OFFICE_TERMS.some((term) =>
    new RegExp(`\\b${term}\\b`, "i").test(text),
  );
  if (!named) {
    throw new Error(
      "entry.txt should name an office subject (HR, manager, meeting, ...)",
    );
  }
}

function checkGate(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry.txt must be 1..200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry.txt must be a single line");
  }
  return chars;
}

const chars = checkGate(JOKE);
checkOffice(JOKE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
