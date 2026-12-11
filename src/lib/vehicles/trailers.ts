/** Vehicle registry entries for `trailers` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { VehicleCategoryPack } from "./pack";
import { ProductionSites } from "../productionSites";

export enum Trailers {
  RoosterJunkwagon = "Rooster - Junkwagon",
  RoosterLamploader = "Rooster - Lamploader",
  RoosterTumblebox = "Rooster - Tumblebox",
}

/** Icon map entries for trailers vehicles. */
export const trailersIcons: ReadonlyArray<readonly [string, string]> = [
  [Trailers.RoosterJunkwagon, "ResourceTrailerIcon"],
  [Trailers.RoosterLamploader, "FuelTrailerIcon"],
  [Trailers.RoosterTumblebox, "MaterialTrailerIcon"],
];

// ===== TRAILERS =====

// Rooster - Junkwagon (Base Trailer) recipes
const roosterJunkwagonRecipes: IRecipe[] = [
  // Garage production: 10 x Refined Materials → 1 x Rooster - Junkwagon
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 10 }],
    [{ stuff: Trailers.RoosterJunkwagon, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 72 x Refined Materials → 3 crates of 3 x Rooster - Junkwagon (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 72 }],
    [{ stuff: Trailers.RoosterJunkwagon, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 90 x Refined Materials → 4 crates of 3 x Rooster - Junkwagon (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 90 }],
    [{ stuff: Trailers.RoosterJunkwagon, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 105 x Refined Materials → 5 crates of 3 x Rooster - Junkwagon (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 105 }],
    [{ stuff: Trailers.RoosterJunkwagon, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Rooster - Lamploader (Fuel Trailer Variant) recipes
const roosterLamploaderRecipes: IRecipe[] = [
  // Small Assembly Station: 10 x Processed Construction Materials + 5 x Assembly Materials II + 1 x Rooster - Junkwagon → 1 x Rooster - Lamploader
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 10 },
      { stuff: Materials.AssemblyMaterialsII, count: 5 },
      { stuff: Trailers.RoosterJunkwagon, count: 1 },
    ],
    [{ stuff: Trailers.RoosterLamploader, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Rooster - Tumblebox (Material Trailer Variant) recipes
const roosterTumbleboxRecipes: IRecipe[] = [
  // Small Assembly Station: 10 x Processed Construction Materials + 5 x Assembly Materials II + 1 x Rooster - Junkwagon → 1 x Rooster - Tumblebox
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 10 },
      { stuff: Materials.AssemblyMaterialsII, count: 5 },
      { stuff: Trailers.RoosterJunkwagon, count: 1 },
    ],
    [{ stuff: Trailers.RoosterTumblebox, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

export const trailerRecipes = new Map<string, IRecipe[]>([
  // Trailers
  [Trailers.RoosterJunkwagon, roosterJunkwagonRecipes],
  [Trailers.RoosterLamploader, roosterLamploaderRecipes],
  [Trailers.RoosterTumblebox, roosterTumbleboxRecipes],
]);

/** Wiki types owned by this category pack. */
export const trailersWikiTypes = ["Trailer"] as const;

export const trailersPack: VehicleCategoryPack = {
  id: "trailers",
  names: Trailers,
  icons: trailersIcons,
  recipes: trailerRecipes,
  wikiTypes: trailersWikiTypes,
};
