import { RecipeTree } from "../domain";
import { ProductionBuildings } from "../buildings/production";

/**
 * Rated MW for a generator building when the selected recipe is construction
 * (no `outputPowerMw`). Matches the wiki base fuel line for that plant.
 */
export const GENERATOR_DEFAULT_OUTPUT_MW: Readonly<Record<string, number>> = {
  [ProductionBuildings.DieselPowerPlant]: 5,
  [ProductionBuildings.PowerStation]: 10,
};

/** Minimal desired-row shape for generator supply aggregation. */
export type PowerSupplyRow = {
  count: number;
  recipeTree?: RecipeTree | null;
};

/**
 * Sum generator supply from desired rows: count × output MW.
 *
 * Uses `selectedRecipe.outputPowerMw` when set (fuel / upgrade lines);
 * otherwise the building's default rated output for known generators.
 */
export function collectPowerSupply(
  rows: ReadonlyArray<PowerSupplyRow>
): number {
  let total = 0;

  for (const row of rows) {
    if (row.count < 1 || !row.recipeTree) continue;

    const stuff = row.recipeTree.stuff;
    const fromRecipe = row.recipeTree.selectedRecipe.outputPowerMw;
    const perUnit =
      fromRecipe != null && fromRecipe > 0
        ? fromRecipe
        : GENERATOR_DEFAULT_OUTPUT_MW[stuff];

    if (perUnit != null && perUnit > 0) {
      total += row.count * perUnit;
    }
  }

  return total;
}
