/** Vehicle registry entries for `assaultTanks` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { VehicleCategoryPack } from "./pack";
import { ProductionSites } from "../productionSites";

export enum AssaultTanks {
  Falchion = '85K-b "Falchion"',
  Spatha = '85K-a "Spatha"',
  Talos = '85V-g "Talos"',
  SilverhandMkIV = "Silverhand - Mk. IV",
  SilverhandChieftainMkVI = "Silverhand Chieftain - Mk. VI",
  SilverhandLordscarMkX = "Silverhand Lordscar - Mk. X",
  Bardiche = '86K-a "Bardiche"',
  Ranseur = '86K-c "Ranseur"',
  Nemesis = '90T-v "Nemesis"',
}

/** Icon map entries for assaultTanks vehicles. */
export const assaultTanksIcons: ReadonlyArray<readonly [string, string]> = [
  [AssaultTanks.Falchion, "ColonialMediumTankIcon"],
  [AssaultTanks.Spatha, "ColonialMediumTankOffensive"],
  [AssaultTanks.Talos, "MediumTankLargeCIcon"],
  [AssaultTanks.SilverhandMkIV, "WardenMediumTankIcon"],
  [AssaultTanks.SilverhandChieftainMkVI, "MediumTankSiegeWVehicleIcon"],
  [AssaultTanks.SilverhandLordscarMkX, "MediumTankATWIcon"],
  [AssaultTanks.Bardiche, "MediumTank2CIcon"],
  [AssaultTanks.Ranseur, "MediumTank2TwinCVehicleIcon"],
  [AssaultTanks.Nemesis, "MediumTank3CItemIcon"],
];

// ===== ASSAULT TANKS =====

// 85K-b "Falchion" Assault Tank recipes
const falchionRecipes: IRecipe[] = [
  // Garage production: 135 x Refined Materials → 1 x 85K-b "Falchion"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 135 }],
    [{ stuff: AssaultTanks.Falchion, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 971 x Refined Materials → 3 crates of 5 x 85K-b "Falchion" (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 971 }],
    [{ stuff: AssaultTanks.Falchion, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1214 x Refined Materials → 4 crates of 5 x 85K-b "Falchion" (20 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1214 }],
    [{ stuff: AssaultTanks.Falchion, count: 20 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1416 x Refined Materials → 5 crates of 5 x 85K-b "Falchion" (25 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1416 }],
    [{ stuff: AssaultTanks.Falchion, count: 25 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// 85K-a "Spatha" Assault Tank recipes
const spathaRecipes: IRecipe[] = [
  // Small Assembly Station: 1 x 85K-b "Falchion" + 8 x Processed Construction Materials + 10 x Assembly Materials I + 8 x Assembly Materials IV → 1 x 85K-a "Spatha"
  createRecipe(
    [
      { stuff: AssaultTanks.Falchion, count: 1 },
      { stuff: Materials.ProcessedConstructionMaterials, count: 8 },
      { stuff: Materials.AssemblyMaterialsI, count: 10 },
      { stuff: Materials.AssemblyMaterialsIV, count: 8 },
    ],
    [{ stuff: AssaultTanks.Spatha, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];
// 85V-g "Talos" Assault Tank recipes
const talosRecipes: IRecipe[] = [
  // Small Assembly Station (Weapons Platform) production:
  // 15 Processed Construction Materials + 10 Assembly Materials I +
  // 15 Assembly Materials III + 15 Assembly Materials IV + 1 85K-b "Falchion" → 1 85V-g "Talos"
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 15 },
      { stuff: Materials.AssemblyMaterialsI, count: 10 },
      { stuff: Materials.AssemblyMaterialsIII, count: 15 },
      { stuff: Materials.AssemblyMaterialsIV, count: 15 },
      { stuff: AssaultTanks.Falchion, count: 1 },
    ],
    [{ stuff: AssaultTanks.Talos, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// 86K-a "Bardiche" Assault Tank recipes
const bardicheRecipes: IRecipe[] = [
  // Garage production: 165 x Refined Materials → 1 x 86K-a "Bardiche"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 165 }],
    [{ stuff: AssaultTanks.Bardiche, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 1187 x Refined Materials → 3 crates of 3 x 86K-a "Bardiche" (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1187 }],
    [{ stuff: AssaultTanks.Bardiche, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1484 x Refined Materials → 4 crates of 3 x 86K-a "Bardiche" (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1484 }],
    [{ stuff: AssaultTanks.Bardiche, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1731 x Refined Materials → 5 crates of 3 x 86K-a "Bardiche" (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1731 }],
    [{ stuff: AssaultTanks.Bardiche, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// 86K-c "Ranseur" Assault Tank recipes
const ranseurRecipes: IRecipe[] = [
  // Small Assembly Station: 1 x 86K-a "Bardiche" + 10 x Processed Construction Materials + 10 x Assembly Materials II + 10 x Assembly Materials III → 1 x 86K-c "Ranseur"
  createRecipe(
    [
      { stuff: AssaultTanks.Bardiche, count: 1 },
      { stuff: Materials.ProcessedConstructionMaterials, count: 10 },
      { stuff: Materials.AssemblyMaterialsII, count: 10 },
      { stuff: Materials.AssemblyMaterialsIII, count: 10 },
    ],
    [{ stuff: AssaultTanks.Ranseur, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Silverhand - Mk. IV Assault Tank recipes
const silverhandMkIVRecipes: IRecipe[] = [
  // Garage production: 155 x Refined Materials → 1 x Silverhand - Mk. IV
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 155 }],
    [{ stuff: AssaultTanks.SilverhandMkIV, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 1115 x Refined Materials → 3 crates of 3 x Silverhand - Mk. IV (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1115 }],
    [{ stuff: AssaultTanks.SilverhandMkIV, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1394 x Refined Materials → 4 crates of 3 x Silverhand - Mk. IV (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1394 }],
    [{ stuff: AssaultTanks.SilverhandMkIV, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1626 x Refined Materials → 5 crates of 3 x Silverhand - Mk. IV (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1626 }],
    [{ stuff: AssaultTanks.SilverhandMkIV, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Silverhand Chieftain - Mk. VI Assault Tank recipes (upgraded vehicle)
const silverhandChieftainMkVIRecipes: IRecipe[] = [
  // Small Assembly Station upgrade: 5 x Processed Construction Materials + 10 x Assembly Materials I + 8 x Assembly Materials IV + 1 x Silverhand - Mk. IV → 1 x Silverhand Chieftain - Mk. VI
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 5 },
      { stuff: Materials.AssemblyMaterialsI, count: 10 },
      { stuff: Materials.AssemblyMaterialsIV, count: 8 },
      { stuff: AssaultTanks.SilverhandMkIV, count: 1 },
    ],
    [{ stuff: AssaultTanks.SilverhandChieftainMkVI, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Silverhand Lordscar - Mk. X Assault Tank recipes
const silverhandLordscarMkXRecipes: IRecipe[] = [
  // Small Assembly Station (Weapons Platform) upgrade: 40 x Steel Construction Materials + 25 x Assembly Materials II + 25 x Assembly Materials III + 1 x Silverhand - Mk. IV → 1 x Silverhand Lordscar - Mk. X
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 40 },
      { stuff: Materials.AssemblyMaterialsII, count: 25 },
      { stuff: Materials.AssemblyMaterialsIII, count: 25 },
      { stuff: AssaultTanks.SilverhandMkIV, count: 1 },
    ],
    [{ stuff: AssaultTanks.SilverhandLordscarMkX, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// 90T-v "Nemesis" Assault Tank recipes
const nemesisRecipes: IRecipe[] = [
  // Garage production: 150 x Refined Materials → 1 x 90T-v "Nemesis"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 150 }],
    [{ stuff: AssaultTanks.Nemesis, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 1080 x Refined Materials → 3 crates of 3 x 90T-v "Nemesis" (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1080 }],
    [{ stuff: AssaultTanks.Nemesis, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1350 x Refined Materials → 4 crates of 3 x 90T-v "Nemesis" (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1350 }],
    [{ stuff: AssaultTanks.Nemesis, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1575 x Refined Materials → 5 crates of 3 x 90T-v "Nemesis" (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1575 }],
    [{ stuff: AssaultTanks.Nemesis, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

export const assaultTankRecipes = new Map<string, IRecipe[]>([
  // Assault Tanks
  [AssaultTanks.Falchion, falchionRecipes],
  [AssaultTanks.Spatha, spathaRecipes],
  [AssaultTanks.Talos, talosRecipes],
  [AssaultTanks.Bardiche, bardicheRecipes],
  [AssaultTanks.Ranseur, ranseurRecipes],
  [AssaultTanks.SilverhandMkIV, silverhandMkIVRecipes],
  [AssaultTanks.SilverhandChieftainMkVI, silverhandChieftainMkVIRecipes],
  [AssaultTanks.SilverhandLordscarMkX, silverhandLordscarMkXRecipes],
  [AssaultTanks.Nemesis, nemesisRecipes],
]);

/** Wiki types owned by this category pack. */
export const assaultTanksWikiTypes = ["Assault Tank"] as const;

export const assaultTanksPack: VehicleCategoryPack = {
  id: "assaultTanks",
  names: AssaultTanks,
  icons: assaultTanksIcons,
  recipes: assaultTankRecipes,
  wikiTypes: assaultTanksWikiTypes,
};
