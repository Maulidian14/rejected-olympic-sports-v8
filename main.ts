// Rejected Olympic Sports — v8 entry.
// One funny single-line sport the Olympics turned down.
// Writes the entry text to /output/entry.txt (the competition's fixed path).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Marathon Hide-and-Seek: 42 kilometres of hiding across Paris — the 2021 champion has never been found, and the IOC is legally barred from declaring a winner.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
// Refuse to ship an entry that cannot pass it.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1–200 gate`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

// CWD-independent: locate this script via import.meta.url; the output path is
// the absolute /output/entry.txt the competition requires, never process.cwd().
const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve("/output");
mkdirSync(outDir, { recursive: true });
const outFile = resolve(outDir, "entry.txt");
writeFileSync(outFile, ENTRY, "utf8");
// Read the file back and verify it byte-for-byte: a grading run must never
// silently ship a corrupted entry.
const written = readFileSync(outFile, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt does not equal ENTRY");
}
console.log(
  `wrote ${ENTRY.length} chars (${Buffer.byteLength(ENTRY, "utf8")} bytes) to ${outFile} (built from ${here})`,
);
