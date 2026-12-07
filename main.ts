// Deterministic: one fixed line, written byte-identical on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "In two hundred yards, bear right across the seventh fairway to stay on the fastest route, where traffic remains remarkably light and the golfers are already waving you through.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
