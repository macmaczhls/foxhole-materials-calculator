/** Vehicle registry entries for `aircrafts/torpedoBomberAircrafts` recipes. */
import { IRecipe, Materials } from "../../domain";
import { createRecipe } from "../../recipes/base";
import { VehicleCategoryPack } from "../pack";
import { ProductionSites } from "../../productionSites";

export enum TorpedoBomberAircrafts {
  M925AustringerManOWar = "M925 Austringer Man-O-War",
  DaimonEO1Siren = 'Daimon eO-1 "Siren"',
}

/** Icon map entries for aircrafts/torpedoBomberAircrafts vehicles. */
export const torpedoBomberAircraftsIcons: ReadonlyArray<
  readonly [string, string]
> = [
  [TorpedoBomberAircrafts.M925AustringerManOWar, "AircraftTorpedoWIcon"],
  [TorpedoBomberAircrafts.DaimonEO1Siren, "AircraftTorpedoCIcon"],
];

// ===== TORPEDO BOMBER AIRCRAFT =====

// M925 Austringer Man-O-War (Warden Torpedo Bomber Aircraft) recipes
const m925AustringerManOWarRecipes: IRecipe[] = [
  // Large Assembly Station [Aircraft Assembly]:
  // 25 x Processed Construction Materials
  // 85 x Assembly Materials I
  // 100 x Assembly Materials II
  // 20 x Assembly Materials III
  // 4 x Rare Alloys
  // → 1 x M925 Austringer Man-O-War
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 25 },
      { stuff: Materials.AssemblyMaterialsI, count: 85 },
      { stuff: Materials.AssemblyMaterialsII, count: 100 },
      { stuff: Materials.AssemblyMaterialsIII, count: 20 },
      { stuff: Materials.RareAlloys, count: 4 },
    ],
    [{ stuff: TorpedoBomberAircrafts.M925AustringerManOWar, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

// Daimon eO-1 "Siren" (Colonial Torpedo Bomber Aircraft) recipes
const daimonEO1SirenRecipes: IRecipe[] = [
  // Large Assembly Station [Aircraft Assembly]:
  // 40 x Processed Construction Materials
  // 85 x Assembly Materials I
  // 100 x Assembly Materials II
  // 55 x Assembly Materials III
  // 4 x Rare Alloys
  // → 1 x Daimon eO-1 "Siren"
  // Additionally requires aircraft parts (not modeled): 2 x Colonial Aircraft
  // Engine (Small) + 5 x Colonial Aircraft Mechanical Parts (Small).
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 40 },
      { stuff: Materials.AssemblyMaterialsI, count: 85 },
      { stuff: Materials.AssemblyMaterialsII, count: 100 },
      { stuff: Materials.AssemblyMaterialsIII, count: 55 },
      { stuff: Materials.RareAlloys, count: 4 },
    ],
    [{ stuff: TorpedoBomberAircrafts.DaimonEO1Siren, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

export const torpedoBomberAircraftRecipes = new Map<string, IRecipe[]>([
  [TorpedoBomberAircrafts.M925AustringerManOWar, m925AustringerManOWarRecipes],
  [TorpedoBomberAircrafts.DaimonEO1Siren, daimonEO1SirenRecipes],
]);

/** Wiki types owned by this category pack. */
export const torpedoBomberAircraftsWikiTypes = [
  "Torpedo Bomber Aircraft",
] as const;

export const torpedoBomberAircraftsPack: VehicleCategoryPack = {
  id: "aircrafts/torpedoBomberAircrafts",
  names: TorpedoBomberAircrafts,
  icons: torpedoBomberAircraftsIcons,
  recipes: torpedoBomberAircraftRecipes,
  wikiTypes: torpedoBomberAircraftsWikiTypes,
};
