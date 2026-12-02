// The Houseplant's Complaint, One Line — the text a thirsty houseplant
// sends its owner after a week without water.
// Verified 2026-12-02: the entry below is 87 chars, 17 words, inside the
// 1–140 char / max-20-word gate.
//
// Writes the one-line complaint to /output/entry.txt.
// This program is fully deterministic: no network, no randomness, no
// environment input — the text below is the entry, byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You watered the succulent. The succulent. I have been here three years and I am a fern.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Round-trip verification: read the file back and confirm it is the
// entry byte for byte, so a partial write or encoding slip can never
// reach the grader silently.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry gate failed: /output/entry.txt round-trip mismatch");
}

// Self-check the sealed scorer's gate before exiting: 1–140 characters,
// at most 20 words, not only whitespace, one line. Fail loudly rather
// than submit an invalid entry.
const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 140 || !ENTRY.trim()) {
  throw new Error(`entry gate failed: ${chars} chars`);
}
if (words > 20) {
  throw new Error(`entry gate failed: ${words} words (max 20)`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry gate failed: entry must be a single line");
}
