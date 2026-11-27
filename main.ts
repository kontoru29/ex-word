import { mkdirSync, writeFileSync } from "node:fs";

// One word that sums up an ex: the polite way to end a subscription you never wanted.
const word = "unsubscribe";
if (word.length > 111) throw new Error("Word exceeds the 111 character limit");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
