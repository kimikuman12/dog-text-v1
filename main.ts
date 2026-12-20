// The Funniest Text Your Dog Would Send You
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "hi. your left shoe died. i chewed the right one so they match. unrelated: the squirrel owes me $40 and won't pay. come home.";
if (line.length > 160 || line.includes("\n")) throw new Error("entry must be one line, max 160 characters");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
