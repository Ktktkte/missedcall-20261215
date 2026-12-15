import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the bundled entry.txt relative to this script, never the cwd,
// so the program works no matter where the grader invokes it from.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const bundledEntryPath = join(scriptDir, "entry.txt");

const FALLBACK_LINE =
  "Sorry I missed the 9am — my toddler hid my phone in the washing machine and hit start.";

function loadLine(): string {
  if (existsSync(bundledEntryPath)) {
    const fromRepo = readFileSync(bundledEntryPath, "utf8").replace(/\r?\n$/, "");
    if (fromRepo.length > 0) return fromRepo;
  }
  return FALLBACK_LINE;
}

function validate(line: string): void {
  const codePoints = [...line].length;
  if (codePoints < 1 || codePoints > 120) {
    throw new Error(`entry must be 1-120 characters, got ${codePoints}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  // Reject control characters (tab included): the gate counts them as
  // characters, and a stray one would only waste the 120-character budget.
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
}

function main(): void {
  const line = loadLine();
  validate(line);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
