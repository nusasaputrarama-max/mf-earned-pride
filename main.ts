import { mkdirSync, writeFileSync } from "node:fs";

// One line of earned pride: a small person, a long effort, a quiet landing.
// The pride is earned inside the line — six years of stairwell practice,
// felt in the block going quiet — never asserted or explained.
const line =
  "For six years she practised violin in the stairwell, and tonight the whole block went quiet when her bow finally found the note she had been chasing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
