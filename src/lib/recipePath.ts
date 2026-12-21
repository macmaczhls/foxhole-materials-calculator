import { IRecipe } from "./domain";
import { ProductionSites } from "./productionSites";

/** Count of `stuff` produced by one run of `recipe`. */
export function producedCountFor(recipe: IRecipe, stuff: string): number {
  return recipe.produced.find((entity) => entity.stuff === stuff)?.count ?? 0;
}

/**
 * Leftover units of `stuff` when `needed` is filled by repeating this recipe.
 * Matches the Need panel's excess-result math without changing the calc engine.
 */
export function extraOutputCount(
  recipe: IRecipe,
  stuff: string,
  needed: number
): number {
  const produced = producedCountFor(recipe, stuff);
  if (produced <= 0 || needed <= 0) {
    return 0;
  }
  const batches = Math.ceil(needed / produced);
  return batches * produced - needed;
}

/**
 * Crate count for an MPF batch, derived from sibling MPF outputs.
 * Catalog MPF orders start at 3 crates; crate size is that smallest batch / 3.
 */
export function mpfCrateCount(
  recipe: IRecipe,
  siblingRecipes: IRecipe[],
  stuff: string
): number | null {
  if (recipe.productionSite !== ProductionSites.MassProductionFactory) {
    return null;
  }

  const produced = producedCountFor(recipe, stuff);
  if (produced <= 1) {
    return null;
  }

  const mpfOutputs = siblingRecipes
    .filter(
      (candidate) =>
        candidate.productionSite === ProductionSites.MassProductionFactory
    )
    .map((candidate) => producedCountFor(candidate, stuff))
    .filter((count) => count > 1);

  if (mpfOutputs.length === 0) {
    return null;
  }

  const minOutput = Math.min(...mpfOutputs);
  if (minOutput % 3 !== 0) {
    return null;
  }

  const crateSize = minOutput / 3;
  if (crateSize <= 0 || produced % crateSize !== 0) {
    return null;
  }

  return produced / crateSize;
}

export function formatMpfCrateLabel(crateCount: number): string {
  return crateCount === 1 ? "1 crate" : `${crateCount} crates`;
}

/** One-line selected-path summary for a collapsed nested node. */
export function formatCollapsedRecipeSummary(recipe: IRecipe): string {
  const inputs =
    recipe.required.length === 0
      ? "Gathering"
      : recipe.required
          .map((entity) => `${entity.count} ${entity.stuff}`)
          .join(" + ");
  const outputs = recipe.produced
    .map((entity) => `${entity.count} ${entity.stuff}`)
    .join(" + ");
  const site = recipe.productionSite ? ` at ${recipe.productionSite}` : "";
  return `${inputs} → ${outputs}${site}`;
}

export function isRootTreePath(treePath: string[]): boolean {
  return treePath.length === 1;
}
