import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3:07 a.m. — you opened me, stared like I owed you answers, then took the cheese. We need to talk about us.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
