/** Vehicle registry entries for `motorcycles` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { VehicleCategoryPack } from "./pack";
import { ProductionSites } from "../productionSites";

export enum Motorcycles {
  O3MMCaster = '03MM "Caster"',
  O0MSStinger = '00MS "Stinger"',
  KivelaPowerWheel801 = "Kivela Power Wheel 80-1",
  FadenAndCoAugurRelayBike = "Faden & Co. Augur Relay Bike",
  Kb12Oracle = 'Kb-12 "Oracle"',
}

/** Icon map entries for motorcycles vehicles. */
export const motorcyclesIcons: ReadonlyArray<readonly [string, string]> = [
  [Motorcycles.O3MMCaster, "MotorcycleVehicleIcon"],
  [Motorcycles.O0MSStinger, "MotorcycleOffensiveVehicleIcon"],
  [Motorcycles.KivelaPowerWheel801, "MotorcycleWIcon"],
  [Motorcycles.FadenAndCoAugurRelayBike, "Motorcycle2IntelWVehicleIcon"],
  [Motorcycles.Kb12Oracle, "Motorcycle2IntelCVehicleIcon"],
];

// ===== MOTORCYCLES =====

// 03MM "Caster" (Colonial Motorcycle) recipes
const o3mmCasterRecipes: IRecipe[] = [
  // Garage production: 85 x Basic Materials → 1 x 03MM "Caster"
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 85 }],
    [{ stuff: Motorcycles.O3MMCaster, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 611 x Basic Materials → 3 crates of 3 x 03MM "Caster" (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 611 }],
    [{ stuff: Motorcycles.O3MMCaster, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 764 x Basic Materials → 4 crates of 3 x 03MM "Caster" (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 764 }],
    [{ stuff: Motorcycles.O3MMCaster, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 891 x Basic Materials → 5 crates of 3 x 03MM "Caster" (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 891 }],
    [{ stuff: Motorcycles.O3MMCaster, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// 00MS "Stinger" (Colonial MG Motorcycle) recipes
const o0msStingerRecipes: IRecipe[] = [
  // Small Assembly Station: 5 x Construction Materials + 1 x 03MM "Caster" → 1 x 00MS "Stinger"
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 5 },
      { stuff: Motorcycles.O3MMCaster, count: 1 },
    ],
    [{ stuff: Motorcycles.O0MSStinger, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Kivela Power Wheel 80-1 (Warden Motorcycle) recipes
const kivelaPowerWheel801Recipes: IRecipe[] = [
  // Garage production: 85 x Basic Materials → 1 x Kivela Power Wheel 80-1
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 85 }],
    [{ stuff: Motorcycles.KivelaPowerWheel801, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 611 x Basic Materials → 3 crates of 3 x Kivela Power Wheel 80-1 (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 611 }],
    [{ stuff: Motorcycles.KivelaPowerWheel801, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 764 x Basic Materials → 4 crates of 3 x Kivela Power Wheel 80-1 (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 764 }],
    [{ stuff: Motorcycles.KivelaPowerWheel801, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 891 x Basic Materials → 5 crates of 3 x Kivela Power Wheel 80-1 (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 891 }],
    [{ stuff: Motorcycles.KivelaPowerWheel801, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Faden & Co. Augur Relay Bike (Warden Half-Track Motorcycle) recipes
const fadenAndCoAugurRelayBikeRecipes: IRecipe[] = [
  // Small Assembly Station [Field Station]: 30 x Processed Construction Materials + 3 x Assembly Materials I → 1 x Faden & Co. Augur Relay Bike
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 30 },
      { stuff: Materials.AssemblyMaterialsI, count: 3 },
    ],
    [{ stuff: Motorcycles.FadenAndCoAugurRelayBike, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Kb-12 "Oracle" (Colonial Half-Track Motorcycle) recipes
const kb12OracleRecipes: IRecipe[] = [
  // Small Assembly Station [Field Station]: 30 x Processed Construction Materials + 3 x Assembly Materials I → 1 x Kb-12 "Oracle"
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 30 },
      { stuff: Materials.AssemblyMaterialsI, count: 3 },
    ],
    [{ stuff: Motorcycles.Kb12Oracle, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

export const motorcycleRecipes = new Map<string, IRecipe[]>([
  // Motorcycles
  [Motorcycles.O3MMCaster, o3mmCasterRecipes],
  [Motorcycles.O0MSStinger, o0msStingerRecipes],
  [Motorcycles.KivelaPowerWheel801, kivelaPowerWheel801Recipes],
  [Motorcycles.FadenAndCoAugurRelayBike, fadenAndCoAugurRelayBikeRecipes],
  [Motorcycles.Kb12Oracle, kb12OracleRecipes],
]);

/** Wiki types owned by this category pack. */
export const motorcyclesWikiTypes = [
  "Motorcycle",
  "Bicycle",
  "Half-Track Motorcycle",
] as const;

export const motorcyclesPack: VehicleCategoryPack = {
  id: "motorcycles",
  names: Motorcycles,
  icons: motorcyclesIcons,
  recipes: motorcycleRecipes,
  wikiTypes: motorcyclesWikiTypes,
};
