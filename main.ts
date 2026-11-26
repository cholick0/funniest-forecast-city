import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 120;
const OUT_PATH = "/output/entry.txt";
const CITY = "Glimmerwick";

// The forecast for Glimmerwick, a city that does not exist:
// flat bulletin phrasing, broken by the weather itself.
const ENTRY =
  `${CITY}: light rain of teaspoons until noon, clearing to a 70% chance of the sky apologising by evening.`;

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, gate needs ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  if (!text.startsWith(CITY + ":")) {
    throw new Error("entry must name its invented city up front");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  const back = readFileSync(OUT_PATH);
  if (!back.equals(Buffer.from(ENTRY, "utf8"))) {
    throw new Error("read-back mismatch: entry.txt does not match the entry byte-for-byte");
  }
  console.log(`wrote ${OUT_PATH}: ${[...ENTRY].length} characters, ${back.length} bytes, 1 line`);
}

main();
