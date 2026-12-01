// one-word-monday-jack-r2 — make.fun one-liner entry.
// A single word to replace Monday, at most 20 characters, no spaces.
// Writes only to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry = "Munday";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
// Never writes inside the repo: the scoring sandbox mounts /bot read-only.
