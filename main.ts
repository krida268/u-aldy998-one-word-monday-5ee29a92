// One Word Monday — a single word that sums up Monday.
// The word: "Reboot" — Monday as the weekly reboot:
// everything restarts, fresh, a little slow to spin up,
// but full of possibility. No dependencies, no network,
// no secrets, no reading of the environment beyond the
// output directory. Output is fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Reboot";

// The entry must be a single word of 1-16 characters.
if (WORD.length < 1 || WORD.length > 16 || /\s/.test(WORD)) {
  throw new Error("entry must be a single word of 1-16 characters");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, WORD, "utf8");
  console.log(`wrote ${WORD.length}-character entry to ${target}`);
}

main();
