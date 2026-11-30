import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "1 KG HIGH-PROTEIN DONUTS (makes 28)\n" +
  "Dough: 1000g bread flour (13%+ protein), 520g milk (35C), 2 eggs (100g), 100g sugar, 10g instant yeast, 20g salt. Hydration 62%.\n" +
  "1. Mix 2 min, rest 20 min. Add 70g soft butter; knead 12 min until windowpane-thin.\n" +
  "2. Rise 70 min, doubled.\n" +
  "3. Roll 1.5cm thick, cut 8cm rings (or 65g balls). Rest 10 min, proof 40 min until puffy.\n" +
  "4. Fry in 175C oil, 90 sec per side, golden. Drain 2 min.\n" +
  "Glaze: 200g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts.\n" +
  "Cinnamon: 100g sugar, 2 tsp cinnamon; toss hot.\n" +
  "Tips: 1) Strong flour needs the 20 min rest and 12 min knead, or it fights back and turns chewy. 2) Poke test: dent springs back slowly = ready; overproofed soaks oil. 3) Hold oil 170-180C; cooler is greasy, hotter burns raw. Fry few at a time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
