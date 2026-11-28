/** Vehicle registry entries for `superTanks` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import {
  VehicleCategoryPack,
  materialsFromNames,
  chapterMapFromPack,
} from "./pack";

export enum SuperTanks {
  CullenPredatorMkIII = "Cullen Predator Mk. III",
  O75bAres = 'O-75b "Ares"',
}

/** Icon map entries for superTanks vehicles. */
export const superTanksIcons: ReadonlyArray<readonly [string, string]> = [
  [SuperTanks.CullenPredatorMkIII, "SuperTankWVehicleIcon"],
  [SuperTanks.O75bAres, "SuperTankCtemIcon"],
];

// ===== SUPER TANKS =====

// Cullen Predator Mk. III Super Tank recipes
const cullenPredatorMkIIIRecipes: IRecipe[] = [
  // Large Assembly Station (Heavy Tank Assembly)
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 275 },
      { stuff: Materials.AssemblyMaterialsIII, count: 105 },
      { stuff: Materials.AssemblyMaterialsIV, count: 95 },
      { stuff: Materials.AssemblyMaterialsV, count: 105 },
      { stuff: Materials.RareAlloys, count: 3 },
    ],
    [{ stuff: SuperTanks.CullenPredatorMkIII, count: 1 }]
  ),
];

// O-75b "Ares" Super Tank recipes
const o75bAresRecipes: IRecipe[] = [
  // Large Assembly Station (Heavy Tank Assembly)
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 275 },
      { stuff: Materials.AssemblyMaterialsIII, count: 105 },
      { stuff: Materials.AssemblyMaterialsIV, count: 95 },
      { stuff: Materials.AssemblyMaterialsV, count: 105 },
      { stuff: Materials.RareAlloys, count: 3 },
    ],
    [{ stuff: SuperTanks.O75bAres, count: 1 }]
  ),
];

export const superTankRecipes = new Map<string, IRecipe[]>([
  // Super Tanks
  [SuperTanks.CullenPredatorMkIII, cullenPredatorMkIIIRecipes],
  [SuperTanks.O75bAres, o75bAresRecipes],
]);

/** Wiki types owned by this category pack. */
export const superTanksWikiTypes = [
  "Super Tank",
] as const;

export const superTanksPack: VehicleCategoryPack = {
  id: "superTanks",
  names: SuperTanks,
  icons: superTanksIcons,
  recipes: superTankRecipes,
  wikiTypes: superTanksWikiTypes,
};

/** Stuff list entries derived from names (compat for #587 callers). */
export const superTanksMaterials = materialsFromNames(SuperTanks);

/** Wiki chapter map derived from pack wiki types (compat re-export). */
export const superTanksChapterMap = chapterMapFromPack(superTanksPack);
