import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE_LINE =
  'Sorry Mark missed 9:00: at 6:30 he hugged me and whispered "five more minutes, babe"—after four years of slaps, I wasn\'t ruining that.';

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE_LINE, "utf8");
