/** Vehicle registry entries for `aircrafts/transportAircrafts` recipes. */
import { IRecipe, Materials } from "../../domain";
import { createRecipe } from "../../recipes/base";
import { VehicleCategoryPack } from "../pack";
import { ProductionSites } from "../../productionSites";

export enum TransportAircrafts {
  RinnspeirMkIZealot = "Rinnspeir Mk. I Zealot",
  V5bPegasus = "V-5b Pegasus",
}

/** Icon map entries for aircrafts/transportAircrafts vehicles. */
export const transportAircraftsIcons: ReadonlyArray<readonly [string, string]> =
  [
    [TransportAircrafts.RinnspeirMkIZealot, "AircraftParatrooperWIcon"],
    [TransportAircrafts.V5bPegasus, "AircraftParatrooperCIcon"],
  ];

// ===== TRANSPORT AIRCRAFT =====

// Rinnspeir Mk. I Zealot (Warden Transport Aircraft) recipes
const rinnspeirMkIZealotRecipes: IRecipe[] = [
  // Large Assembly Station [Aircraft Assembly]:
  // 5 x Steel Construction Materials
  // 20 x Assembly Materials III
  // 20 x Assembly Materials IV
  // 6 x Rare Alloys
  // 10 x Thermal Shielding
  // → 1 x Rinnspeir Mk. I Zealot
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 5 },
      { stuff: Materials.AssemblyMaterialsIII, count: 20 },
      { stuff: Materials.AssemblyMaterialsIV, count: 20 },
      { stuff: Materials.RareAlloys, count: 6 },
      { stuff: Materials.ThermalShielding, count: 10 },
    ],
    [{ stuff: TransportAircrafts.RinnspeirMkIZealot, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

// V-5b Pegasus (Colonial Transport Aircraft) recipes
const v5bPegasusRecipes: IRecipe[] = [
  // Large Assembly Station [Aircraft Assembly]:
  // 5 x Steel Construction Materials
  // 20 x Assembly Materials III
  // 20 x Assembly Materials IV
  // 6 x Rare Alloys
  // 10 x Thermal Shielding
  // → 1 x V-5b Pegasus
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 5 },
      { stuff: Materials.AssemblyMaterialsIII, count: 20 },
      { stuff: Materials.AssemblyMaterialsIV, count: 20 },
      { stuff: Materials.RareAlloys, count: 6 },
      { stuff: Materials.ThermalShielding, count: 10 },
    ],
    [{ stuff: TransportAircrafts.V5bPegasus, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

export const transportAircraftRecipes = new Map<string, IRecipe[]>([
  [TransportAircrafts.RinnspeirMkIZealot, rinnspeirMkIZealotRecipes],
  [TransportAircrafts.V5bPegasus, v5bPegasusRecipes],
]);

/** Wiki types owned by this category pack. */
export const transportAircraftsWikiTypes = ["Transport Aircraft"] as const;

export const transportAircraftsPack: VehicleCategoryPack = {
  id: "aircrafts/transportAircrafts",
  names: TransportAircrafts,
  icons: transportAircraftsIcons,
  recipes: transportAircraftRecipes,
  wikiTypes: transportAircraftsWikiTypes,
};
