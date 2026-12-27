import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE_LINE =
  "Sorry Jake missed 9:00: at 6:30 he begged me for five minutes in a voice so broken I muted myself, dimmed my display, and set his LinkedIn to Open to Work.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE_LINE, "utf8");
