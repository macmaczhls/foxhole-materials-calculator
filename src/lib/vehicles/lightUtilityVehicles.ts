/** Vehicle registry entries for `lightUtilityVehicles` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { VehicleCategoryPack } from "./pack";
import { ProductionSites } from "../productionSites";

export enum LightUtilityVehicles {
  UV05aArgonaut = 'UV-05a "Argonaut"',
  UV24Icarus = 'UV-24 "Icarus"',
  UV5cOdyssey = 'UV-5c "Odyssey"',
  Drummond100a = "Drummond 100a",
  DrummondLoscann55c = "Drummond Loscann 55c",
  DrummondSpitfire100d = "Drummond Spitfire 100d",
}

/** Icon map entries for lightUtilityVehicles vehicles. */
export const lightUtilityVehiclesIcons: ReadonlyArray<
  readonly [string, string]
> = [
  [LightUtilityVehicles.UV05aArgonaut, "ScoutVehicleMobilityVehicleIcon"],
  [LightUtilityVehicles.UV24Icarus, "ScoutVehicleOffensiveVehicleIcon"],
  [LightUtilityVehicles.UV5cOdyssey, "ScoutVehicleUtilityCVehicleIcon"],
  [LightUtilityVehicles.Drummond100a, "ScoutVehicleWarVehicleIcon"],
  [
    LightUtilityVehicles.DrummondLoscann55c,
    "ScoutVehicleAmphibiousWarVehicleIcon",
  ],
  [
    LightUtilityVehicles.DrummondSpitfire100d,
    "ScoutVehicleOffensiveWarVehicleIcon",
  ],
];

// ===== LIGHT UTILITY VEHICLES =====

// UV-05a "Argonaut" (Colonial Light Utility Vehicle) recipes
const uv05aArgonautRecipes: IRecipe[] = [
  // Garage production: 10 x Refined Materials → 1 x UV-05a "Argonaut"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 10 }],
    [{ stuff: LightUtilityVehicles.UV05aArgonaut, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 72 x Refined Materials → 3 crates of 3 x UV-05a "Argonaut" (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 72 }],
    [{ stuff: LightUtilityVehicles.UV05aArgonaut, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 90 x Refined Materials → 4 crates of 3 x UV-05a "Argonaut" (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 90 }],
    [{ stuff: LightUtilityVehicles.UV05aArgonaut, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 105 x Refined Materials → 5 crates of 3 x UV-05a "Argonaut" (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 105 }],
    [{ stuff: LightUtilityVehicles.UV05aArgonaut, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// UV-24 "Icarus" (Colonial Light Utility Vehicle - RPG variant) recipes
const uv24IcarusRecipes: IRecipe[] = [
  // Small Assembly Station (Motor Pool): 3 x Construction Materials + 10 x Assembly Materials II + UV-05a "Argonaut" → 1 x UV-24 "Icarus"
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 3 },
      { stuff: Materials.AssemblyMaterialsII, count: 10 },
      { stuff: LightUtilityVehicles.UV05aArgonaut, count: 1 },
    ],
    [{ stuff: LightUtilityVehicles.UV24Icarus, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// UV-5c "Odyssey" (Colonial Light Utility Vehicle - Utility variant) recipes
const uv5cOdysseyRecipes: IRecipe[] = [
  // Small Assembly Station (Motor Pool): 3 x Construction Materials + UV-05a "Argonaut" → 1 x UV-5c "Odyssey"
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 3 },
      { stuff: LightUtilityVehicles.UV05aArgonaut, count: 1 },
    ],
    [{ stuff: LightUtilityVehicles.UV5cOdyssey, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Drummond 100a (Warden Light Utility Vehicle) recipes
const drummond100aRecipes: IRecipe[] = [
  // Garage production: 10 x Refined Materials → 1 x Drummond 100a
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 10 }],
    [{ stuff: LightUtilityVehicles.Drummond100a, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 72 x Refined Materials → 3 crates of 3 x Drummond 100a (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 72 }],
    [{ stuff: LightUtilityVehicles.Drummond100a, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 90 x Refined Materials → 4 crates of 3 x Drummond 100a (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 90 }],
    [{ stuff: LightUtilityVehicles.Drummond100a, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 105 x Refined Materials → 5 crates of 3 x Drummond 100a (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 105 }],
    [{ stuff: LightUtilityVehicles.Drummond100a, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Drummond Loscann 55c (Warden Amphibious Light Utility Vehicle) recipes
const drummondLoscann55cRecipes: IRecipe[] = [
  // Small Assembly Station (Motor Pool): 3 x Construction Materials + 5 x Assembly Materials II + Drummond 100a → 1 x Drummond Loscann 55c
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 3 },
      { stuff: Materials.AssemblyMaterialsII, count: 5 },
      { stuff: LightUtilityVehicles.Drummond100a, count: 1 },
    ],
    [{ stuff: LightUtilityVehicles.DrummondLoscann55c, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Drummond Spitfire 100d (Warden LMG-mounted Light Utility Vehicle) recipes
const drummondSpitfire100dRecipes: IRecipe[] = [
  // Small Assembly Station (Motor Pool): 3 x Construction Materials + 10 x Assembly Materials II + Drummond 100a → 1 x Drummond Spitfire 100d
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 3 },
      { stuff: Materials.AssemblyMaterialsII, count: 10 },
      { stuff: LightUtilityVehicles.Drummond100a, count: 1 },
    ],
    [{ stuff: LightUtilityVehicles.DrummondSpitfire100d, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

export const lightUtilityVehicleRecipes = new Map<string, IRecipe[]>([
  [LightUtilityVehicles.UV05aArgonaut, uv05aArgonautRecipes],
  [LightUtilityVehicles.UV24Icarus, uv24IcarusRecipes],
  [LightUtilityVehicles.UV5cOdyssey, uv5cOdysseyRecipes],
  [LightUtilityVehicles.Drummond100a, drummond100aRecipes],
  [LightUtilityVehicles.DrummondLoscann55c, drummondLoscann55cRecipes],
  [LightUtilityVehicles.DrummondSpitfire100d, drummondSpitfire100dRecipes],
]);

/** Wiki types owned by this category pack. */
export const lightUtilityVehiclesWikiTypes = ["Light Utility Vehicle"] as const;

export const lightUtilityVehiclesPack: VehicleCategoryPack = {
  id: "lightUtilityVehicles",
  names: LightUtilityVehicles,
  icons: lightUtilityVehiclesIcons,
  recipes: lightUtilityVehicleRecipes,
  wikiTypes: lightUtilityVehiclesWikiTypes,
};
