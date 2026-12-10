// Baccarat Rouge 540: Write the Home Recipe — make.fun bounty entry.
// Reads the original inspired-by DIY recipe from entry.txt, validates it
// against the gate (1-1000 characters, not only whitespace), and writes it
// to /output/entry.txt. The recipe is an original inspired-by formula,
// not the commercial one.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

function main(): void {
  const here: string = dirname(fileURLToPath(import.meta.url));
  const text: string = readFileSync(join(here, "entry.txt"), "utf8").trim();
  // Gate: UTF-8 text, 1-1000 characters, not only whitespace.
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry length ${text.length} is outside the 1-1000 character gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath: string = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  // Read back and confirm what was written is exactly the entry.
  const back: string = readFileSync(outPath, "utf8");
  if (back !== text) {
    throw new Error("read-back mismatch: entry.txt does not match the recipe");
  }
  console.log(`wrote ${outPath} (${text.length} chars)`);
}

main();
