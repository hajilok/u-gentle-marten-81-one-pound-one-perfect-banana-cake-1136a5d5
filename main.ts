// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `ONE POUND, ONE PERFECT BANANA CAKE
Weigh 1 pound (1lb/454g) EACH: flour, soft butter, brown sugar, eggs (~8), very ripe peeled bananas.
Plus 2 tsp baking powder, 1 tsp salt, 2 tsp vanilla, 1 tsp cinnamon.
Heat oven 170°C/340°F; line deep 23cm/9in round tin.
Beat butter+sugar 4 min, pale and fluffy. Beat in eggs one by one (curdled? add 1 tbsp flour).
Mash bananas chunky; stir in with vanilla.
Fold in flour, baking powder, salt, cinnamon just until no dry streaks—stop, or crumb toughens.
Into tin, level, bake 75–90 min. Done: deep golden, springy, edges pulling away, skewer clean.
Cool 15 min in tin, then rack. Slice thick: moist, buttery, banana-rich, toffee crust.
Variations: 1) Brown-butter walnut: brown butter, cool, add 100g toasted walnuts. 2) Chocolate marble: swirl 100g melted dark chocolate through half batter.
Tips: Moist—don't overbake; damp crumbs = tender. Rise—room-temp eggs, gentle folding keep air. Banana—black-speckled skins = peak sugar/aroma; yellow tastes flat.
`;

// Hard guard: the brief caps the entry at 1000 chars and mandates every
// element below; fail loudly instead of shipping a non-compliant entry.
const REQUIRED = [
  "1 pound", "1lb/454g", "flour", "butter", "sugar", "eggs", "bananas",
  "170°C", "23cm", "75–90 min", "skewer clean",
  "Variations:", "1)", "2)", "Tips:", "Moist", "Rise", "Banana",
];
if (ENTRY.length > 1000) {
  throw new Error(`entry is ${ENTRY.length} chars, over the 1000-char cap`);
}
for (const token of REQUIRED) {
  if (!ENTRY.includes(token)) throw new Error(`entry missing: ${token}`);
}
const entry = ENTRY;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
