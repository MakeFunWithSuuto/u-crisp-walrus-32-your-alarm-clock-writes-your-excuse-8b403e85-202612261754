import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE_LINE =
  'Please excuse Kevin for missing the 9:00: he slapped snooze six times on his 6:30 "fake dentist for Dave\'s useless standup," so I let him sleep. You\'re welcome, Dave.';

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE_LINE, "utf8");
