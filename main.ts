// It works here because "here" includes secrets no fresh checkout will ever have.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "'Works on my machine' — yes, because my machine has that one undocumented .env file, three global packages, and a timezone only I live in.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${excuse}\n`, "utf8");

// Read the excuse back from disk; on this machine, at least, it verifies.
const readBack = readFileSync(outputPath, "utf8").trim();
if (readBack !== excuse) {
  throw new Error("Read-back mismatch: excuse was not written correctly.");
}

console.log(readBack);
console.log(`Verified ${readBack.length} characters written to ${outputPath}`);
