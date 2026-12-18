import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 19 words: the excuse an employee gives the boss.
const line =
  "Sorry, I saw 'important meeting' and my brain filed it under 'future me's problem,' and future me is furious.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output may already exist or be provided by the grader sandbox.
}

writeFileSync("/output/entry.txt", line + "\n", "utf8");
