import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE_LINE =
  'Dave, blame me for Kevin missing your 9:00: after six snooze slaps I silenced the alarm he labeled "Text Dave Grandma died (use the other one)."';

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE_LINE, "utf8");
