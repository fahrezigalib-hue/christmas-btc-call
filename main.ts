// Christmas Day Bitcoin Call — one-line entry for make.fun.
// Writes the call to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 275 characters, within the 800-character cap in RULES.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "BTC trades $46,879, up 1.8% in a day after bouncing hard off the $43k shelf, with buyers defending every dip and year-end flows favouring risk. Momentum plus thin holiday liquidity points higher, not lower. Christmas Day call: $52,000 (range $48,000–$55,000), confidence 60%.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
