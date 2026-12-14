/** Vehicle registry entries for `aircrafts/rocketArmedAircrafts` recipes. */
import { IRecipe, Materials } from "../../domain";
import { createRecipe } from "../../recipes/base";
import { VehicleCategoryPack } from "../pack";
import { ProductionSites } from "../../productionSites";

export enum RocketArmedAircrafts {
  TulkaS2Wyvern = "Tulka S2 Wyvern",
}

/** Icon map entries for aircrafts/rocketArmedAircrafts vehicles. */
export const rocketArmedAircraftsIcons: ReadonlyArray<
  readonly [string, string]
> = [[RocketArmedAircrafts.TulkaS2Wyvern, "AircraftRocketWIcon"]];

// ===== ROCKET-ARMED AIRCRAFT =====

// Tulka S2 Wyvern (Warden Rocket-Armed Aircraft) recipes
const tulkaS2WyvernRecipes: IRecipe[] = [
  // Large Assembly Station [Aircraft Assembly]:
  // 25 x Processed Construction Materials
  // 85 x Assembly Materials I
  // 135 x Assembly Materials II
  // 30 x Assembly Materials III
  // 4 x Rare Alloys
  // → 1 x Tulka S2 Wyvern
  // Additionally requires aircraft parts (not modeled): 2 x Warden Aircraft
  // Engine (Small) + 5 x Warden Aircraft Mechanical Parts (Small).
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 25 },
      { stuff: Materials.AssemblyMaterialsI, count: 85 },
      { stuff: Materials.AssemblyMaterialsII, count: 135 },
      { stuff: Materials.AssemblyMaterialsIII, count: 30 },
      { stuff: Materials.RareAlloys, count: 4 },
    ],
    [{ stuff: RocketArmedAircrafts.TulkaS2Wyvern, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

export const rocketArmedAircraftRecipes = new Map<string, IRecipe[]>([
  [RocketArmedAircrafts.TulkaS2Wyvern, tulkaS2WyvernRecipes],
]);

/** Wiki types owned by this category pack. */
export const rocketArmedAircraftsWikiTypes = ["Rocket-Armed Aircraft"] as const;

export const rocketArmedAircraftsPack: VehicleCategoryPack = {
  id: "aircrafts/rocketArmedAircrafts",
  names: RocketArmedAircrafts,
  icons: rocketArmedAircraftsIcons,
  recipes: rocketArmedAircraftRecipes,
  wikiTypes: rocketArmedAircraftsWikiTypes,
};
