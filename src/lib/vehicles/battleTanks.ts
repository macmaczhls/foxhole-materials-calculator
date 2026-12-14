/** Vehicle registry entries for `battleTanks` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { VehicleCategoryPack } from "./pack";
import { ProductionSites } from "../productionSites";

export enum BattleTanks {
  FloodMkI = "Flood Mk. I",
  FloodJuggernautMkVII = "Flood Juggernaut Mk. VII",
  FloodMkIXStain = "Flood Mk. IX Stain",
  FloodVeilcleaveMkX = "Flood Veilcleave Mk. X",
  Lance25Hasta = 'Lance-25 "Hasta"',
  Lance36 = "Lance-36",
  Lance46Sarissa = 'Lance-46 "Sarissa"',
  Lance50Lampades = 'Lance-50 "Lampades"',
}

/** Icon map entries for battleTanks vehicles. */
export const battleTanksIcons: ReadonlyArray<readonly [string, string]> = [
  [BattleTanks.FloodMkI, "BattleTankWar"],
  [BattleTanks.FloodJuggernautMkVII, "BattleTankWarDefensiveVehicleIcon"],
  [BattleTanks.FloodMkIXStain, "BattleTankHeavyArtilleryWIcon"],
  [BattleTanks.FloodVeilcleaveMkX, "BattleTankAAw"],
  [BattleTanks.Lance25Hasta, "BattleTankATCIcon"],
  [BattleTanks.Lance36, "BattleTank"],
  [BattleTanks.Lance46Sarissa, "BattleTankHeavyArtilleryCIcon"],
  [BattleTanks.Lance50Lampades, "BattleTankAAC"],
];

// ===== BATTLE TANKS =====

// Flood Mk. I Battle Tank recipes
const floodMkIRecipes: IRecipe[] = [
  // Large Assembly Station (Heavy Tank Assembly): 50 x Steel Construction Materials + 30 x Assembly Materials III + 60 x Assembly Materials IV + 35 x Assembly Materials V → 1 x Flood Mk. I
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 50 },
      { stuff: Materials.AssemblyMaterialsIII, count: 30 },
      { stuff: Materials.AssemblyMaterialsIV, count: 60 },
      { stuff: Materials.AssemblyMaterialsV, count: 35 },
    ],
    [{ stuff: BattleTanks.FloodMkI, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

// Flood Juggernaut Mk. VII Battle Tank recipes
const floodJuggernautMkVIIRecipes: IRecipe[] = [
  // Large Assembly Station (Heavy Tank Assembly): 40 x Steel Construction Materials + 65 x Assembly Materials III + 30 x Assembly Materials IV + 45 x Assembly Materials V → 1 x Flood Juggernaut Mk. VII
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 40 },
      { stuff: Materials.AssemblyMaterialsIII, count: 65 },
      { stuff: Materials.AssemblyMaterialsIV, count: 30 },
      { stuff: Materials.AssemblyMaterialsV, count: 45 },
    ],
    [{ stuff: BattleTanks.FloodJuggernautMkVII, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

// Flood Mk. IX Stain Battle Tank recipes
const floodMkIXStainRecipes: IRecipe[] = [
  // Large Assembly Station (Heavy Tank Assembly): 150 x Steel Construction Materials + 65 x Assembly Materials III + 40 x Assembly Materials IV + 85 x Assembly Materials V → 1 x Flood Mk. IX Stain
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 150 },
      { stuff: Materials.AssemblyMaterialsIII, count: 65 },
      { stuff: Materials.AssemblyMaterialsIV, count: 40 },
      { stuff: Materials.AssemblyMaterialsV, count: 85 },
    ],
    [{ stuff: BattleTanks.FloodMkIXStain, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

// Flood Veilcleave Mk. X Battle Tank recipes
const floodVeilcleaveMkXRecipes: IRecipe[] = [
  // Large Assembly Station (Heavy Tank Assembly): 75 x Steel Construction Materials + 80 x Assembly Materials III + 65 x Assembly Materials IV + 70 x Assembly Materials V → 1 x Flood Veilcleave Mk. X
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 75 },
      { stuff: Materials.AssemblyMaterialsIII, count: 80 },
      { stuff: Materials.AssemblyMaterialsIV, count: 65 },
      { stuff: Materials.AssemblyMaterialsV, count: 70 },
    ],
    [{ stuff: BattleTanks.FloodVeilcleaveMkX, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

// Lance-25 "Hasta" Battle Tank Destroyer recipes
const lance25HastaRecipes: IRecipe[] = [
  // Large Assembly Station (Heavy Tank Assembly): 60 x Steel Construction Materials + 65 x Assembly Materials III + 45 x Assembly Materials IV + 65 x Assembly Materials V → 1 x Lance-25 "Hasta"
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 60 },
      { stuff: Materials.AssemblyMaterialsIII, count: 65 },
      { stuff: Materials.AssemblyMaterialsIV, count: 45 },
      { stuff: Materials.AssemblyMaterialsV, count: 65 },
    ],
    [{ stuff: BattleTanks.Lance25Hasta, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

// Lance-36 Battle Tank recipes
const lance36Recipes: IRecipe[] = [
  // Large Assembly Station (Heavy Tank Assembly): 50 x Steel Construction Materials + 30 x Assembly Materials III + 60 x Assembly Materials IV + 35 x Assembly Materials V → 1 x Lance-36
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 50 },
      { stuff: Materials.AssemblyMaterialsIII, count: 30 },
      { stuff: Materials.AssemblyMaterialsIV, count: 60 },
      { stuff: Materials.AssemblyMaterialsV, count: 35 },
    ],
    [{ stuff: BattleTanks.Lance36, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

// Lance-46 "Sarissa" Battle Tank SPG recipes
const lance46SarissaRecipes: IRecipe[] = [
  // Large Assembly Station (Heavy Tank Assembly): 150 x Steel Construction Materials + 65 x Assembly Materials III + 40 x Assembly Materials IV + 85 x Assembly Materials V → 1 x Lance-46 "Sarissa"
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 150 },
      { stuff: Materials.AssemblyMaterialsIII, count: 65 },
      { stuff: Materials.AssemblyMaterialsIV, count: 40 },
      { stuff: Materials.AssemblyMaterialsV, count: 85 },
    ],
    [{ stuff: BattleTanks.Lance46Sarissa, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

// Lance-50 "Lampades" Battle Tank recipes
const lance50LampadesRecipes: IRecipe[] = [
  // Large Assembly Station (Heavy Tank Assembly): 75 x Steel Construction Materials + 80 x Assembly Materials III + 65 x Assembly Materials IV + 70 x Assembly Materials V → 1 x Lance-50 "Lampades"
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 75 },
      { stuff: Materials.AssemblyMaterialsIII, count: 80 },
      { stuff: Materials.AssemblyMaterialsIV, count: 65 },
      { stuff: Materials.AssemblyMaterialsV, count: 70 },
    ],
    [{ stuff: BattleTanks.Lance50Lampades, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

export const battleTankRecipes = new Map<string, IRecipe[]>([
  // Battle Tanks
  [BattleTanks.FloodMkI, floodMkIRecipes],
  [BattleTanks.FloodJuggernautMkVII, floodJuggernautMkVIIRecipes],
  [BattleTanks.FloodMkIXStain, floodMkIXStainRecipes],
  [BattleTanks.FloodVeilcleaveMkX, floodVeilcleaveMkXRecipes],
  [BattleTanks.Lance25Hasta, lance25HastaRecipes],
  [BattleTanks.Lance36, lance36Recipes],
  [BattleTanks.Lance46Sarissa, lance46SarissaRecipes],
  [BattleTanks.Lance50Lampades, lance50LampadesRecipes],
]);

/** Wiki types owned by this category pack. */
export const battleTanksWikiTypes = ["Battle Tank"] as const;

export const battleTanksPack: VehicleCategoryPack = {
  id: "battleTanks",
  names: BattleTanks,
  icons: battleTanksIcons,
  recipes: battleTankRecipes,
  wikiTypes: battleTanksWikiTypes,
};
