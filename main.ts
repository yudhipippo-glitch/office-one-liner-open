import { mkdirSync, writeFileSync } from "node:fs";

// The Office One-Liner Open — one sharp, original office one-liner.
// Why this line: the setup earns its own punchline (a meeting about too
// many meetings running over), it dodges stock phrases like "quiet
// quitting", and it sounds like something a real coworker would mutter.
const ENTRY =
  "My boss called a meeting to discuss why we have too many meetings. It ran twenty minutes over.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
