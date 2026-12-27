import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE_LINE =
  "Sorry Dan missed 9:00: at 6:30 he hissed in Latin when I rang, so I muted myself, slowly dimmed my screen, and booked a priest for 10:00.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE_LINE, "utf8");
