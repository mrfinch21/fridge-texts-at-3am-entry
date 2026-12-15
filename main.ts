import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3:07 a.m. — you opened me, stared like I owed you answers, then took the cheese. We need to talk about us.";

// Gate: UTF-8 text of 1 to 160 characters, not only whitespace.
if (line.trim().length < 1 || line.length > 160) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
