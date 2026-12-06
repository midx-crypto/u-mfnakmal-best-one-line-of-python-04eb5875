// Best One Line of Python — Levenshtein edit distance in a single expression.
// The whole dynamic-programming recurrence (insert / delete / substitute)
// fits in one line via a self-passing lambda: no loops, no def, no imports.
import { mkdirSync, writeFileSync, renameSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "print((lambda f:f(f,'kitten','sitting',6,7))(lambda s,a,b,i,j:j if i==0 else i if j==0 else min(s(s,a,b,i-1,j)+1,s(s,a,b,i,j-1)+1,s(s,a,b,i-1,j-1)+(a[i-1]!=b[j-1]))))";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });

// Gate check (mirrors the bounty gate): 1-500 chars, not whitespace-only.
if (LINE.length < 1 || LINE.length > 500 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} fails the 1-500 char gate`);
}

// Atomic write: write to a temp file in the same directory, then rename.
const tmp = join(outDir, `.entry.txt.${process.pid}.tmp`);
writeFileSync(tmp, LINE + "\n", "utf8");
renameSync(tmp, join(outDir, "entry.txt"));
