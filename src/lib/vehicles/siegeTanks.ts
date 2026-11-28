/** Vehicle registry entries for `siegeTanks` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import {
  VehicleCategoryPack,
  materialsFromNames,
  chapterMapFromPack,
} from "./pack";
import { LightTanks } from "./lightTanks";

export enum SiegeTanks {
  HC7Ballista = 'HC-7 "Ballista"',
}

/** Icon map entries for siegeTanks vehicles. */
export const siegeTanksIcons: ReadonlyArray<readonly [string, string]> = [
  [SiegeTanks.HC7Ballista, "MortarTankVehicleIcon"],
];

// ===== SIEGE TANKS =====

// HC-7 "Ballista" Siege Tank recipes
const hc7BallistaRecipes: IRecipe[] = [
  // Small Assembly Station upgrade: 15 x Processed Construction Materials + 15 x Assembly Materials II + 1 x HC-2 "Scorpion" → 1 x HC-7 "Ballista"
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 15 },
      { stuff: Materials.AssemblyMaterialsII, count: 15 },
      { stuff: LightTanks.HC2Scorpion, count: 1 },
    ],
    [{ stuff: SiegeTanks.HC7Ballista, count: 1 }]
  ),
];

export const siegeTankRecipes = new Map<string, IRecipe[]>([
  // Siege Tanks
  [SiegeTanks.HC7Ballista, hc7BallistaRecipes],
]);

/** Wiki types owned by this category pack. */
export const siegeTanksWikiTypes = [
  "Siege Tank",
] as const;

export const siegeTanksPack: VehicleCategoryPack = {
  id: "siegeTanks",
  names: SiegeTanks,
  icons: siegeTanksIcons,
  recipes: siegeTankRecipes,
  wikiTypes: siegeTanksWikiTypes,
};

/** Stuff list entries derived from names (compat for #587 callers). */
export const siegeTanksMaterials = materialsFromNames(SiegeTanks);

/** Wiki chapter map derived from pack wiki types (compat re-export). */
export const siegeTanksChapterMap = chapterMapFromPack(siegeTanksPack);
