/** Vehicle registry entries for `tanks` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { VehicleCategoryPack } from "./pack";
import { ProductionSites } from "../productionSites";

export enum Tanks {
  KingSpireMkI = "King Spire Mk. I",
  KingJesterMkI1 = "King Jester - Mk. I-1",
  KingGallantMkII = "King Gallant Mk. II",
}

/** Icon map entries for tanks vehicles. */
export const tanksIcons: ReadonlyArray<readonly [string, string]> = [
  [Tanks.KingSpireMkI, "ScoutTankWIcon"],
  [Tanks.KingJesterMkI1, "ScoutTankMultiWIcon"],
  [Tanks.KingGallantMkII, "ScoutTankOffensiveWIcon"],
];

// ===== SCOUT TANKS =====

// King Spire Mk. I Scout Tank recipes
const kingSpireMkIRecipes: IRecipe[] = [
  // Garage production: 70 x Refined Materials → 1 x King Spire Mk. I
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 70 }],
    [{ stuff: Tanks.KingSpireMkI, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 504 x Refined Materials → 3 crates of 3 x King Spire Mk. I (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 504 }],
    [{ stuff: Tanks.KingSpireMkI, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 630 x Refined Materials → 4 crates of 3 x King Spire Mk. I (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 630 }],
    [{ stuff: Tanks.KingSpireMkI, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 735 x Refined Materials → 5 crates of 3 x King Spire Mk. I (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 735 }],
    [{ stuff: Tanks.KingSpireMkI, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// King Jester - Mk. I-1 Scout Tank recipes
const kingJesterMkI1Recipes: IRecipe[] = [
  // Small Assembly Station upgrade: 5 x Steel Construction Materials + 15 x Assembly Materials I + 3 x Assembly Materials III + 1 x Rare Alloys + 1 x King Spire Mk. I → 1 x King Jester - Mk. I-1
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 5 },
      { stuff: Materials.AssemblyMaterialsI, count: 15 },
      { stuff: Materials.AssemblyMaterialsIII, count: 3 },
      { stuff: Materials.RareAlloys, count: 1 },
      { stuff: Tanks.KingSpireMkI, count: 1 },
    ],
    [{ stuff: Tanks.KingJesterMkI1, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// King Gallant Mk. II Scout Tank recipes (upgraded vehicle)
const kingGallantMkIIRecipes: IRecipe[] = [
  // Small Assembly Station upgrade recipe: 5 x Processed Construction Materials + 5 x Assembly Materials III + 1 x King Spire Mk. I → 1 x King Gallant Mk. II
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 5 },
      { stuff: Materials.AssemblyMaterialsIII, count: 5 },
      { stuff: Tanks.KingSpireMkI, count: 1 },
    ],
    [{ stuff: Tanks.KingGallantMkII, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

export const tankRecipes = new Map<string, IRecipe[]>([
  // Scout Tanks
  [Tanks.KingSpireMkI, kingSpireMkIRecipes],
  [Tanks.KingJesterMkI1, kingJesterMkI1Recipes],
  [Tanks.KingGallantMkII, kingGallantMkIIRecipes],
]);

/** Wiki types owned by this category pack. */
export const tanksWikiTypes = ["Scout Tank"] as const;

export const tanksPack: VehicleCategoryPack = {
  id: "tanks",
  names: Tanks,
  icons: tanksIcons,
  recipes: tankRecipes,
  wikiTypes: tanksWikiTypes,
};
