import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE_LINE =
  "Please excuse Paul for missing 9:00; I rang at 6:30, he offered me $40 to make it Saturday, and I stayed quiet until 9:15 to see how high he'd go.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE_LINE, "utf8");
