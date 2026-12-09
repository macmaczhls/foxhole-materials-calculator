import { IRecipe } from "../domain";

/**
 * Deep building category pack: one module owns names, icons, recipes, and wiki types.
 * Leaf PRs edit a single pack; register it in `./packs` (the registration seam);
 * the collector merges packs into stable surfaces.
 */
export type BuildingCategoryPack = {
  /** Recipe/chapter path id, e.g. `production` or `defence`. */
  id: string;
  /** Display-name registry (enum or const object). */
  names: Record<string, string>;
  /** Icon map entries for this category's buildings. */
  icons: ReadonlyArray<readonly [string, string]>;
  /** Recipes keyed by Stuff name. */
  recipes: Map<string, IRecipe[]>;
  /** Wiki `structures.type` values that map to this category's chapter. */
  wikiTypes: readonly string[];
};

/**
 * Derive stuff-list entries from a pack's name registry.
 * Callers (collector) use this once so category packs never maintain a
 * parallel `*Materials` array that only mirrors names/recipe outputs.
 */
export function materialsFromNames(
  names: Record<string, string>
): { name: string }[] {
  return Object.values(names).map((name) => ({ name }));
}

/** Wiki type → `{id}.ts` chapter path for a pack. */
export function chapterMapFromPack(
  pack: BuildingCategoryPack
): Record<string, string> {
  const chapter = `${pack.id}.ts`;
  return Object.fromEntries(pack.wikiTypes.map((type) => [type, chapter]));
}

export type CollectedBuildingCategories = {
  Buildings: Record<string, string>;
  buildingIcons: ReadonlyArray<readonly [string, string]>;
  availableBuildingMaterials: { name: string }[];
  buildingRecipes: Map<string, IRecipe[]>;
  wikiTypeChapterMap: Record<string, string>;
};

/**
 * Merge building category packs into stable Buildings / icons / materials /
 * recipes / wiki chapter surfaces. Order of `packs` is preserved.
 */
export function collectBuildingCategories(
  packs: readonly BuildingCategoryPack[]
): CollectedBuildingCategories {
  const Buildings: Record<string, string> = {};
  const buildingIcons: Array<readonly [string, string]> = [];
  const availableBuildingMaterials: { name: string }[] = [];
  const buildingRecipes = new Map<string, IRecipe[]>();
  const wikiTypeChapterMap: Record<string, string> = {};

  for (const pack of packs) {
    Object.assign(Buildings, pack.names);
    buildingIcons.push(...pack.icons);
    availableBuildingMaterials.push(...materialsFromNames(pack.names));
    for (const [stuff, recipes] of pack.recipes) {
      buildingRecipes.set(stuff, recipes);
    }
    Object.assign(wikiTypeChapterMap, chapterMapFromPack(pack));
  }

  return {
    Buildings,
    buildingIcons,
    availableBuildingMaterials,
    buildingRecipes,
    wikiTypeChapterMap,
  };
}
