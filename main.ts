import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE_LINE =
  'Sorry Sam missed 9:00: at 6:30 his wife whispered "one more beep and someone dies," so I muted myself—I\'m $14 plastic, not a hero.';

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE_LINE, "utf8");
