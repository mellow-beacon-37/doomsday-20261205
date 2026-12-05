// The End Is Nigh: Funniest Doomsday Prediction
// make.fun competition: u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and prints the same line to stdout. Fully deterministic: no randomness,
// no time, no network.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The world ends on Thursday, April 8, 2027, when the last human who still remembers a password finally retires, and civilization locks itself out of everything at once.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
process.stdout.write(LINE + "\n");
