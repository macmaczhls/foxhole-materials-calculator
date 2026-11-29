import { IRecipe } from "../domain";

/**
 * Deep vehicle category pack: one module owns names, icons, recipes, and wiki types.
 * Leaf PRs edit a single pack; register it in `./packs` (the registration seam);
 * the collector merges packs into stable surfaces.
 */
export type VehicleCategoryPack = {
  /** Recipe/chapter path id, e.g. `navalVehicles` or `trains/infantryCars`. */
  id: string;
  /** Display-name registry (enum or const object). */
  names: Record<string, string>;
  /** Icon map entries for this category's vehicles. */
  icons: ReadonlyArray<readonly [string, string]>;
  /** Recipes keyed by Stuff name (vehicles and any co-located material recipes). */
  recipes: Map<string, IRecipe[]>;
  /** Wiki `vehicles.type` values that map to this category's chapter. */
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

/**
 * Wiki type → `{id}.ts` chapter path for a pack.
 * Used by the collector (and tests); packs do not re-export this as `*ChapterMap`.
 */
export function chapterMapFromPack(
  pack: VehicleCategoryPack
): Record<string, string> {
  const chapter = `${pack.id}.ts`;
  return Object.fromEntries(pack.wikiTypes.map((type) => [type, chapter]));
}

export type CollectedVehicleCategories = {
  Vehicles: Record<string, string>;
  vehicleIcons: ReadonlyArray<readonly [string, string]>;
  availableVehicleMaterials: { name: string }[];
  vehicleRecipes: Map<string, IRecipe[]>;
  wikiTypeChapterMap: Record<string, string>;
};

/**
 * Merge category packs into the stable Vehicles / icons / materials / recipes /
 * wiki chapter surfaces. Order of `packs` is preserved for registry locality.
 *
 * Vehicle stuff-list entries are derived here from pack names — packs do not
 * export materials arrays. Recipe maps may also hold co-located non-vehicle
 * materials (e.g. naval hull segments); those stay in recipes only and are
 * listed in the non-vehicle catalog, not as vehicle materials.
 */
export function collectVehicleCategories(
  packs: readonly VehicleCategoryPack[],
  extraChapterMaps: readonly Record<string, string>[] = []
): CollectedVehicleCategories {
  const Vehicles: Record<string, string> = {};
  const vehicleIcons: Array<readonly [string, string]> = [];
  const availableVehicleMaterials: { name: string }[] = [];
  const vehicleRecipes = new Map<string, IRecipe[]>();
  const wikiTypeChapterMap: Record<string, string> = {};

  for (const pack of packs) {
    Object.assign(Vehicles, pack.names);
    vehicleIcons.push(...pack.icons);
    availableVehicleMaterials.push(...materialsFromNames(pack.names));
    for (const [stuff, recipes] of pack.recipes) {
      vehicleRecipes.set(stuff, recipes);
    }
    Object.assign(wikiTypeChapterMap, chapterMapFromPack(pack));
  }

  for (const extra of extraChapterMaps) {
    Object.assign(wikiTypeChapterMap, extra);
  }

  return {
    Vehicles,
    vehicleIcons,
    availableVehicleMaterials,
    vehicleRecipes,
    wikiTypeChapterMap,
  };
}
