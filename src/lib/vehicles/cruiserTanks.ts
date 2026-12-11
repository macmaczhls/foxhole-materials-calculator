/** Vehicle registry entries for `cruiserTanks` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { VehicleCategoryPack } from "./pack";
import { ProductionSites } from "../productionSites";

export enum CruiserTanks {
  GallagherBrigandMkI = "Gallagher Brigand Mk. I",
  GallagherHighwaymanMkIII = "Gallagher Highwayman Mk. III",
  GallagherThornfallMkVI = "Gallagher Thornfall Mk. VI",
  GallagherOutlawMkII = "Gallagher Outlaw Mk. II",
}

/** Icon map entries for cruiserTanks vehicles. */
export const cruiserTanksIcons: ReadonlyArray<readonly [string, string]> = [
  [CruiserTanks.GallagherBrigandMkI, "MediumTank2WIcon"],
  [CruiserTanks.GallagherHighwaymanMkIII, "MediumTank2MultiWIcon"],
  [CruiserTanks.GallagherThornfallMkVI, "MediumTank2IndirectWIcon"],
  [CruiserTanks.GallagherOutlawMkII, "MediumTank2RangeWIcon"],
];

// ===== CRUISER TANKS =====

// Gallagher Brigand Mk. I Cruiser Tank recipes
const gallagherBrigandMkIRecipes: IRecipe[] = [
  // Garage production: 150 x Refined Materials → 1 x Gallagher Brigand Mk. I
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 150 }],
    [{ stuff: CruiserTanks.GallagherBrigandMkI, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 1080 x Refined Materials → 3 crates of 3 x Gallagher Brigand Mk. I (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1080 }],
    [{ stuff: CruiserTanks.GallagherBrigandMkI, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1350 x Refined Materials → 4 crates of 3 x Gallagher Brigand Mk. I (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1350 }],
    [{ stuff: CruiserTanks.GallagherBrigandMkI, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1575 x Refined Materials → 5 crates of 3 x Gallagher Brigand Mk. I (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1575 }],
    [{ stuff: CruiserTanks.GallagherBrigandMkI, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Gallagher Highwayman Mk. III Cruiser Tank recipes
const gallagherHighwaymanMkIIIRecipes: IRecipe[] = [
  // Small Assembly Station: 1 x Gallagher Brigand Mk. I + 5 x PCM + 10 x AM II + 5 x AM III → 1 x Gallagher Highwayman Mk. III
  createRecipe(
    [
      { stuff: CruiserTanks.GallagherBrigandMkI, count: 1 },
      { stuff: Materials.ProcessedConstructionMaterials, count: 5 },
      { stuff: Materials.AssemblyMaterialsII, count: 10 },
      { stuff: Materials.AssemblyMaterialsIII, count: 5 },
    ],
    [{ stuff: CruiserTanks.GallagherHighwaymanMkIII, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Gallagher Thornfall Mk. VI Cruiser Tank recipes
const gallagherThornfallMkVIRecipes: IRecipe[] = [
  // Small Assembly Station: 1 x Gallagher Brigand Mk. I + 60 x Processed Construction Materials + 10 x Assembly Materials I + 15 x Assembly Materials III + 15 x Assembly Materials IV → 1 x Gallagher Thornfall Mk. VI
  createRecipe(
    [
      { stuff: CruiserTanks.GallagherBrigandMkI, count: 1 },
      { stuff: Materials.ProcessedConstructionMaterials, count: 60 },
      { stuff: Materials.AssemblyMaterialsI, count: 10 },
      { stuff: Materials.AssemblyMaterialsIII, count: 15 },
      { stuff: Materials.AssemblyMaterialsIV, count: 15 },
    ],
    [{ stuff: CruiserTanks.GallagherThornfallMkVI, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Gallagher Outlaw Mk. II Cruiser Tank recipes
const gallagherOutlawMkIIRecipes: IRecipe[] = [
  // Small Assembly Station: 1 x Gallagher Brigand Mk. I + 10 x Processed Construction Materials + 10 x Assembly Materials I + 10 x Assembly Materials IV → 1 x Gallagher Outlaw Mk. II
  createRecipe(
    [
      { stuff: CruiserTanks.GallagherBrigandMkI, count: 1 },
      { stuff: Materials.ProcessedConstructionMaterials, count: 10 },
      { stuff: Materials.AssemblyMaterialsI, count: 10 },
      { stuff: Materials.AssemblyMaterialsIV, count: 10 },
    ],
    [{ stuff: CruiserTanks.GallagherOutlawMkII, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

export const cruiserTankRecipes = new Map<string, IRecipe[]>([
  // Cruiser Tanks
  [CruiserTanks.GallagherBrigandMkI, gallagherBrigandMkIRecipes],
  [CruiserTanks.GallagherHighwaymanMkIII, gallagherHighwaymanMkIIIRecipes],
  [CruiserTanks.GallagherThornfallMkVI, gallagherThornfallMkVIRecipes],
  [CruiserTanks.GallagherOutlawMkII, gallagherOutlawMkIIRecipes],
]);

/** Wiki types owned by this category pack. */
export const cruiserTanksWikiTypes = ["Cruiser Tank"] as const;

export const cruiserTanksPack: VehicleCategoryPack = {
  id: "cruiserTanks",
  names: CruiserTanks,
  icons: cruiserTanksIcons,
  recipes: cruiserTankRecipes,
  wikiTypes: cruiserTanksWikiTypes,
};
