import { mkdirSync, writeFileSync } from "node:fs";

// One word verdict on a former partner. Write it exactly as is.
const line = "unsubscribe";

if (line.trim().length === 0) {
  throw new Error("entry line must not be blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
