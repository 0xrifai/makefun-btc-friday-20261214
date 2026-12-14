import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Bitcoin: $48,640 on Friday, December 18. With fear at 7 and $47,400 holding through the weekend, crowded shorts cover into thin pre-Christmas liquidity.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
