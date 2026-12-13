import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTE =
  "Don't flatten your left cowlick. It's the only one of us happy to be up at 6:30.";

function validateNote(text: string): void {
  const chars = Array.from(text).length;
  if (chars < 1 || chars > 140) {
    throw new Error(`Note length ${chars} is out of range (1..140).`);
  }
  if (text.trim().length === 0) {
    throw new Error("Note must not be only whitespace.");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Note must be a single line.");
  }
}

function main(): void {
  validateNote(NOTE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), NOTE, "utf8");
}

main();
