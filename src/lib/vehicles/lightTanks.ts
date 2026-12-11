/** Vehicle registry entries for `lightTanks` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { VehicleCategoryPack } from "./pack";
import { ProductionSites } from "../productionSites";

export enum LightTanks {
  H5Hatchet = 'H-5 "Hatchet"',
  H8Kranesca = 'H-8 "Kranesca"',
  H10Pelekys = 'H-10 "Pelekys"',
  H19Vulcan = 'H-19 "Vulcan"',
  DevittMkIII = "Devitt Mk. III",
  DevittIronhideMkIV = "Devitt Ironhide Mk. IV",
  DevittCaineMkIVMMR = "Devitt-Caine Mk. IV MMR",
  HC2Scorpion = 'HC-2 "Scorpion"',
  HA1Sagaris = 'HA-1 "Sagaris"',
  SharkeyDevittBirdeaterMkI = "Sharkey-Devitt Birdeater Mk. I",
}

/** Icon map entries for lightTanks vehicles. */
export const lightTanksIcons: ReadonlyArray<readonly [string, string]> = [
  [LightTanks.H5Hatchet, "LightTankColVehicleIcon"],
  [LightTanks.H8Kranesca, "LightTankColMobilityVehicleIcon"],
  [LightTanks.H10Pelekys, "LightTankOffensiveCVehicleIcon"],
  [LightTanks.H19Vulcan, "LightTankFlameCIcon"],
  [LightTanks.DevittMkIII, "LightTankWarVehicleIcon"],
  [LightTanks.DevittIronhideMkIV, "LightTankWarDefensiveVehicleIcon"],
  [LightTanks.DevittCaineMkIVMMR, "LightTankArtilleryWar"],
  [LightTanks.HC2Scorpion, "LightTank2InfantryCVehicleIcon"],
  [LightTanks.HA1Sagaris, "LightTank3CVehicleIcon"],
  [LightTanks.SharkeyDevittBirdeaterMkI, "LightTank3WVehicleIcon"],
];

// ===== LIGHT TANKS =====

// H-5 "Hatchet" Light Tank recipes
const h5HatchetRecipes: IRecipe[] = [
  // Garage production: 115 x Refined Materials → 1 x H-5 "Hatchet"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 115 }],
    [{ stuff: LightTanks.H5Hatchet, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 827 x Refined Materials → 3 crates of 3 x H-5 "Hatchet" (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 827 }],
    [{ stuff: LightTanks.H5Hatchet, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1034 x Refined Materials → 4 crates of 3 x H-5 "Hatchet" (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1034 }],
    [{ stuff: LightTanks.H5Hatchet, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1206 x Refined Materials → 5 crates of 3 x H-5 "Hatchet" (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1206 }],
    [{ stuff: LightTanks.H5Hatchet, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// H-8 "Kranesca" Light Tank recipes
const h8KranescaRecipes: IRecipe[] = [
  // Small Assembly Station: 1 x H-5 "Hatchet" + 5 x Processed Construction Materials + 20 x Assembly Materials I + 5 x Assembly Materials IV → 1 x H-8 "Kranesca"
  createRecipe(
    [
      { stuff: LightTanks.H5Hatchet, count: 1 },
      { stuff: Materials.ProcessedConstructionMaterials, count: 5 },
      { stuff: Materials.AssemblyMaterialsI, count: 20 },
      { stuff: Materials.AssemblyMaterialsIV, count: 5 },
    ],
    [{ stuff: LightTanks.H8Kranesca, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// H-10 "Pelekys" Light Tank recipes
const h10PelekysRecipes: IRecipe[] = [
  // Small Assembly Station: 1 x H-5 "Hatchet" + 8 x Processed Construction Materials + 20 x Assembly Materials II + 5 x Assembly Materials III → 1 x H-10 "Pelekys"
  createRecipe(
    [
      { stuff: LightTanks.H5Hatchet, count: 1 },
      { stuff: Materials.ProcessedConstructionMaterials, count: 8 },
      { stuff: Materials.AssemblyMaterialsII, count: 20 },
      { stuff: Materials.AssemblyMaterialsIII, count: 5 },
    ],
    [{ stuff: LightTanks.H10Pelekys, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// H-19 "Vulcan" Light Tank recipes
const h19VulcanRecipes: IRecipe[] = [
  // Small Assembly Station: 1 x H-5 "Hatchet" + 8 x Processed Construction Materials + 20 x Assembly Materials II + 5 x Assembly Materials III → 1 x H-19 "Vulcan"
  createRecipe(
    [
      { stuff: LightTanks.H5Hatchet, count: 1 },
      { stuff: Materials.ProcessedConstructionMaterials, count: 8 },
      { stuff: Materials.AssemblyMaterialsII, count: 20 },
      { stuff: Materials.AssemblyMaterialsIII, count: 5 },
    ],
    [{ stuff: LightTanks.H19Vulcan, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Devitt Mk. III Light Tank recipes
const devittMkIIIRecipes: IRecipe[] = [
  // Garage production: 120 x Refined Materials → 1 x Devitt Mk. III
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 120 }],
    [{ stuff: LightTanks.DevittMkIII, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 864 x Refined Materials → 3 crates of 3 x Devitt Mk. III (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 864 }],
    [{ stuff: LightTanks.DevittMkIII, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1080 x Refined Materials → 4 crates of 3 x Devitt Mk. III (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1080 }],
    [{ stuff: LightTanks.DevittMkIII, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1260 x Refined Materials → 5 crates of 3 x Devitt Mk. III (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1260 }],
    [{ stuff: LightTanks.DevittMkIII, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Devitt Ironhide Mk. IV Light Tank recipes
const devittIronhideMkIVRecipes: IRecipe[] = [
  // Small Assembly Station: 1 x Devitt Mk. III + 8 x Processed Construction Materials + 20 x Assembly Materials II + 5 x Assembly Materials III → 1 x Devitt Ironhide Mk. IV
  createRecipe(
    [
      { stuff: LightTanks.DevittMkIII, count: 1 },
      { stuff: Materials.ProcessedConstructionMaterials, count: 8 },
      { stuff: Materials.AssemblyMaterialsII, count: 20 },
      { stuff: Materials.AssemblyMaterialsIII, count: 5 },
    ],
    [{ stuff: LightTanks.DevittIronhideMkIV, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Devitt-Caine Mk. IV MMR Light Tank recipes
const devittCaineMkIVMMRRecipes: IRecipe[] = [
  // Small Assembly Station: 1 x Devitt Mk. III + 3 x Processed Construction Materials + 20 x Assembly Materials I + 3 x Assembly Materials IV → 1 x Devitt-Caine Mk. IV MMR
  createRecipe(
    [
      { stuff: LightTanks.DevittMkIII, count: 1 },
      { stuff: Materials.ProcessedConstructionMaterials, count: 3 },
      { stuff: Materials.AssemblyMaterialsI, count: 20 },
      { stuff: Materials.AssemblyMaterialsIV, count: 3 },
    ],
    [{ stuff: LightTanks.DevittCaineMkIVMMR, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// HC-2 "Scorpion" Light Infantry Tank recipes
const hc2ScorpionRecipes: IRecipe[] = [
  // Garage production: 100 x Refined Materials → 1 x HC-2 "Scorpion"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 100 }],
    [{ stuff: LightTanks.HC2Scorpion, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 720 x Refined Materials → 3 crates of 3 x HC-2 "Scorpion" (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 720 }],
    [{ stuff: LightTanks.HC2Scorpion, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 900 x Refined Materials → 4 crates of 3 x HC-2 "Scorpion" (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 900 }],
    [{ stuff: LightTanks.HC2Scorpion, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1050 x Refined Materials → 5 crates of 3 x HC-2 "Scorpion" (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1050 }],
    [{ stuff: LightTanks.HC2Scorpion, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// HA-1 "Sagaris" Light Tank recipes (Colonial Anti-Air)
const ha1SagarisRecipes: IRecipe[] = [
  // Garage production: 125 x Refined Materials → 1 x HA-1 "Sagaris"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 125 }],
    [{ stuff: LightTanks.HA1Sagaris, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 899 x Refined Materials → 3 crates of 3 x HA-1 "Sagaris" (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 899 }],
    [{ stuff: LightTanks.HA1Sagaris, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1124 x Refined Materials → 4 crates of 3 x HA-1 "Sagaris" (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1124 }],
    [{ stuff: LightTanks.HA1Sagaris, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1311 x Refined Materials → 5 crates of 3 x HA-1 "Sagaris" (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1311 }],
    [{ stuff: LightTanks.HA1Sagaris, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Sharkey-Devitt Birdeater Mk. I Light Tank recipes (Warden Anti-Air)
const sharkeyDevittBirdeaterMkIRecipes: IRecipe[] = [
  // Garage production: 125 x Refined Materials → 1 x Sharkey-Devitt Birdeater Mk. I
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 125 }],
    [{ stuff: LightTanks.SharkeyDevittBirdeaterMkI, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 899 x Refined Materials → 3 crates of 3 x Sharkey-Devitt Birdeater Mk. I (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 899 }],
    [{ stuff: LightTanks.SharkeyDevittBirdeaterMkI, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1124 x Refined Materials → 4 crates of 3 x Sharkey-Devitt Birdeater Mk. I (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1124 }],
    [{ stuff: LightTanks.SharkeyDevittBirdeaterMkI, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1311 x Refined Materials → 5 crates of 3 x Sharkey-Devitt Birdeater Mk. I (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1311 }],
    [{ stuff: LightTanks.SharkeyDevittBirdeaterMkI, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

export const lightTankRecipes = new Map<string, IRecipe[]>([
  // Light Tanks
  [LightTanks.H5Hatchet, h5HatchetRecipes],
  [LightTanks.H8Kranesca, h8KranescaRecipes],
  [LightTanks.H10Pelekys, h10PelekysRecipes],
  [LightTanks.H19Vulcan, h19VulcanRecipes],
  [LightTanks.DevittMkIII, devittMkIIIRecipes],
  [LightTanks.DevittIronhideMkIV, devittIronhideMkIVRecipes],
  [LightTanks.DevittCaineMkIVMMR, devittCaineMkIVMMRRecipes],
  [LightTanks.HC2Scorpion, hc2ScorpionRecipes],
  [LightTanks.HA1Sagaris, ha1SagarisRecipes],
  [LightTanks.SharkeyDevittBirdeaterMkI, sharkeyDevittBirdeaterMkIRecipes],
]);

/** Wiki types owned by this category pack. */
export const lightTanksWikiTypes = [
  "Light Tank",
  "Relic Light Tank",
  "Light Infantry Tank",
] as const;

export const lightTanksPack: VehicleCategoryPack = {
  id: "lightTanks",
  names: LightTanks,
  icons: lightTanksIcons,
  recipes: lightTankRecipes,
  wikiTypes: lightTanksWikiTypes,
};
