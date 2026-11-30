import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copies the committed entry line to the grader's output path.
// Fails loudly if the entry would not pass the gate (1-200 chars).
const root = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(root, "entry.txt"), "utf8");
if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
  throw new Error(`entry.txt must be 1-200 non-blank characters, got ${text.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
