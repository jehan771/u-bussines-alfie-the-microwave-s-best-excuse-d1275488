// The Microwave's Best Excuse — make.fun entry program.
// Writes one single-line excuse from the microwave (108 characters,
// one sentence, one line) to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node 22, stdlib only, no dependencies, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The magnetron called in sick; I kept spinning so nobody would notice I was only a very expensive lazy Susan.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
