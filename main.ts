// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `ONE POUND, ONE PERFECT BANANA CAKE
Weigh 1lb/454g each: flour, soft butter, sugar, eggs (~8), very ripe peeled bananas.
Plus 2 tsp baking powder, 1 tsp salt, 2 tsp vanilla, 1 tsp cinnamon.
Heat oven 170°C/340°F; line deep 23cm/9in round tin.
Beat butter+sugar 4 min, pale+fluffy. Beat in eggs one by one (if curdled, add 1 tbsp flour).
Mash bananas chunky; stir in with vanilla.
Fold in flour, baking powder, salt, cinnamon just until no dry streaks—stop.
Into tin, level, bake 75–90 min. Done: deep golden, springy, edges pulling away, skewer clean.
Cool 15 min in tin, then rack. Slice thick: moist, buttery, banana-rich, caramelised crust.
Variations: 1) Brown-butter walnut: brown butter, cool, add 100g toasted walnuts. 2) Chocolate marble: swirl 100g melted dark chocolate through half batter.
Tips: Moist—don't overbake; damp crumbs on skewer = tender. Rise—room-temp eggs + gentle folding keep air. Banana—black-speckled skins mean more sugar/aroma; never yellow bananas.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
