import { mkdirSync, writeFileSync } from "node:fs";

// The Office One-Liner Open — one sharp, original office one-liner.
const ENTRY =
  "My boss calls it quiet quitting when I stop answering emails after 6pm; I call it going home.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
