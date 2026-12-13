import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★★☆☆☆ He stuffs me with 37 receipts, nine expired loyalty cards, and one brave coin, then calls me broke. Sir, I'm not empty — I'm your filing cabinet, and you're behind on my salary.";

if ([...line].length > 199) throw new Error("line exceeds 199 characters");
if (line.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`characters: ${[...line].length}`);
