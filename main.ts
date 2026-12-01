// Entry 2 for make.fun bounty "One Pack, One Seriously Upgraded Bowl".
// Writes one complete instant-noodle upgrade recipe to entry.txt.
// The recipe is at most 1000 characters (the sealed scorer's gate).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "ONE PACK, COCONUT-CURRY LAKSA. 1 single pack of plain or chicken ramen, seasoning included. " +
  "BROTH BOOST: 1 tbsp curry powder, 100ml coconut milk, 1 tsp lime juice, 1 tsp soy sauce, 1/2 tsp sugar. " +
  "PROTEIN: 100g chicken thigh, sliced thin. " +
  "VEG: 1 handful bean sprouts; 1 spring onion, sliced. " +
  "EGG: 1, soft-boiled 6.5 min. " +
  "TOPPINGS: 1 tbsp fried shallots, a pinch of chilli flakes. " +
  "COOK: boil 500ml water; simmer egg 6.5 min, ice bath, halve. " +
  "Medium heat: fry chicken 4 min until golden; set aside. " +
  "Low heat: bloom curry powder in 1 tsp oil 1 min; pour in coconut milk, sugar and seasoning, simmer 2 min. " +
  "Cook noodles 3 min in the broth; stir in soy and lime. " +
  "Bowl it, top with chicken, sprouts, egg, shallots, spring onion. " +
  "VARIATIONS: (1) prawns instead of chicken. (2) veggie: tofu puffs instead of chicken. " +
  "TIPS: (1) bloom the curry powder in oil — raw spice tastes dusty. " +
  "(2) lime goes in last, off the heat, or it turns bitter. " +
  "(3) eat at once: the noodles drink the broth and go soggy fast.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote entry.txt (${recipe.length} characters).`);
