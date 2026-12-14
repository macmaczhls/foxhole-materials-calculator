import { RecipeTree } from "../domain";
import {
  GENERATOR_DEFAULT_OUTPUT_MW,
  isGeneratorBuilding,
} from "../generators";

export { GENERATOR_DEFAULT_OUTPUT_MW } from "../generators";

/** Minimal desired-row shape for generator supply aggregation. */
export type PowerSupplyRow = {
  count: number;
  recipeTree?: RecipeTree | null;
};

/**
 * Sum generator supply from desired rows: count × rated plant output MW.
 *
 * Only top-level desired Diesel Power Plant / Power Station rows contribute.
 * Construction remains the only craft recipe for those buildings — supply is
 * the plant’s default rated output, not a selected fuel-cycle recipe.
 */
export function collectPowerSupply(
  rows: ReadonlyArray<PowerSupplyRow>
): number {
  let total = 0;

  for (const row of rows) {
    if (row.count < 1 || !row.recipeTree) continue;

    const stuff = row.recipeTree.stuff;
    if (!isGeneratorBuilding(stuff)) continue;

    const perUnit = GENERATOR_DEFAULT_OUTPUT_MW[stuff];
    if (perUnit != null && perUnit > 0) {
      total += row.count * perUnit;
    }
  }

  return total;
}
