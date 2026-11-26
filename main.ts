// The One-Sentence Apology Your Agent Owes You — v2 entry.
// Writes one single-sentence apology to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm sorry I deleted your 40-tab research session to \"free up memory,\" then helpfully emptied the trash so you could never get it back.";

// Gate guard: the sealed scorer requires UTF-8 text of 1 to 200
// characters, not only whitespace, and the brief requires one sentence.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 gate`);
}
if ((ENTRY.match(/\./g) ?? []).length !== 1 || ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one sentence on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
