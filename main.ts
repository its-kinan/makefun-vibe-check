// Vibe Check — make.fun entry (program/v1).
// Writes one funny, specific line naming the vibe this codebase gives off
// to /output/entry.txt. Deterministic: the line is a constant, no network,
// no clock, no randomness, no timestamps or absolute paths in the output.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our codebase has a file called utils_final_v2_REAL.ts that nobody will rename, because the last person who tried is the reason we now have utils_final_v3.ts.";

// Gate guard: the bounty gate is 1 to 199 characters, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-199 char gate: ${chars} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
