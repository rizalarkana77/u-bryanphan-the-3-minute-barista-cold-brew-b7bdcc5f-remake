import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Hybrid hot-bloom / cold-steep concentrate: a short 93C bloom degasses the
// grounds and starts extraction, then 4C water and a fridge steep keep the
// cup sweet instead of bitter. A pinch of salt suppresses bitterness and a
// 12h rest after filtering lets the concentrate turn syrupy.
const RECIPE =
  "90g coarse 800um coffee+720g water 1:8: bloom 90g@93C 45s, add 630g@4C, " +
  "steep 14h fridge, double-filter. Dilute 1:1.2 on ice. " +
  "Secret:0.2g salt+12h rest—syrupy, zero bitterness.";

if (RECIPE.length > 180) {
  throw new Error(`Recipe is ${RECIPE.length} characters, over the 180 limit`);
}
if (RECIPE.includes("\n")) {
  throw new Error("Recipe must be exactly one line");
}
// Guard the five required elements so a future edit cannot silently drop one:
// exact grams, grind cue, steep time, dilution ratio, anti-bitterness secret.
for (const required of ["90g", "720g", "coarse", "14h", "1:1.2", "Secret:"]) {
  if (!RECIPE.includes(required)) {
    throw new Error(`Recipe is missing required element: ${required}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE + "\n", "utf8");
console.log(`Wrote ${RECIPE.length}-character recipe to ${join(outDir, "entry.txt")}`);
