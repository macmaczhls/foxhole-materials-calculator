/** Vehicle registry entries for `destroyerTanks` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import {
  VehicleCategoryPack,
  materialsFromNames,
  chapterMapFromPack,
} from "./pack";

export enum DestroyerTanks {
  NobleWidowMkXIV = "Noble Widow MK. XIV",
  NobleFirebrandMkXVII = "Noble Firebrand Mk. XVII",
}

/** Icon map entries for destroyerTanks vehicles. */
export const destroyerTanksIcons: ReadonlyArray<readonly [string, string]> = [
  [DestroyerTanks.NobleWidowMkXIV, "DestroyerTankWVehicleIcon"],
  [DestroyerTanks.NobleFirebrandMkXVII, "DestroyerTankFlameWIcon"],
];

// ===== DESTROYER TANKS =====

// Noble Widow MK. XIV Destroyer Tank recipes
const nobleWidowMkXIVRecipes: IRecipe[] = [
  // Garage production: 160 x Refined Materials → 1 x Noble Widow MK. XIV
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 160 }],
    [{ stuff: DestroyerTanks.NobleWidowMkXIV, count: 1 }]
  ),
  // Mass Production Factory: 1152 x Refined Materials → 3 crates of 3 x Noble Widow MK. XIV (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1152 }],
    [{ stuff: DestroyerTanks.NobleWidowMkXIV, count: 9 }]
  ),
  // Mass Production Factory: 1440 x Refined Materials → 4 crates of 3 x Noble Widow MK. XIV (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1440 }],
    [{ stuff: DestroyerTanks.NobleWidowMkXIV, count: 12 }]
  ),
  // Mass Production Factory: 1680 x Refined Materials → 5 crates of 3 x Noble Widow MK. XIV (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1680 }],
    [{ stuff: DestroyerTanks.NobleWidowMkXIV, count: 15 }]
  ),
];

// Noble Firebrand Mk. XVII Destroyer Tank recipes
// Small Assembly Station (Tank Factory): 10 PCMats + 10 Assembly II + 15 Assembly III + 1 Noble Widow MK. XIV → 1 Noble Firebrand Mk. XVII
const nobleFirebrandMkXVIIRecipes: IRecipe[] = [
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 10 },
      { stuff: Materials.AssemblyMaterialsII, count: 10 },
      { stuff: Materials.AssemblyMaterialsIII, count: 15 },
      { stuff: DestroyerTanks.NobleWidowMkXIV, count: 1 },
    ],
    [{ stuff: DestroyerTanks.NobleFirebrandMkXVII, count: 1 }]
  ),
];

export const destroyerTankRecipes = new Map<string, IRecipe[]>([
  // Destroyer Tanks
  [DestroyerTanks.NobleWidowMkXIV, nobleWidowMkXIVRecipes],
  [DestroyerTanks.NobleFirebrandMkXVII, nobleFirebrandMkXVIIRecipes],
]);

/** Wiki types owned by this category pack. */
export const destroyerTanksWikiTypes = [
  "Destroyer Tank",
] as const;

export const destroyerTanksPack: VehicleCategoryPack = {
  id: "destroyerTanks",
  names: DestroyerTanks,
  icons: destroyerTanksIcons,
  recipes: destroyerTankRecipes,
  wikiTypes: destroyerTanksWikiTypes,
};

/** Stuff list entries derived from names (compat for #587 callers). */
export const destroyerTanksMaterials = materialsFromNames(DestroyerTanks);

/** Wiki chapter map derived from pack wiki types (compat re-export). */
export const destroyerTanksChapterMap = chapterMapFromPack(destroyerTanksPack);
