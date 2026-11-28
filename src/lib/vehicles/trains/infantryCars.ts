/** Vehicle registry entries for `trains/infantryCars` recipes. */
import { IRecipe, Materials } from "../../domain";
import { createRecipe } from "../../recipes/base";
import {
  VehicleCategoryPack,
  materialsFromNames,
  chapterMapFromPack,
} from "../pack";

export enum InfantryCars {
  BMSHoldout = "BMS Holdout",
  AegisSteelbreakerK5a = "Aegis Steelbreaker K5a",
  OBrienWarsmithV215 = "O'Brien Warsmith v.215",
}

/** Icon map entries for trains/infantryCars vehicles. */
export const infantryCarsIcons: ReadonlyArray<readonly [string, string]> = [
  [InfantryCars.BMSHoldout, "InfantryCarVehicleIcon"],
  [InfantryCars.AegisSteelbreakerK5a, "CombatCarCVehicleIcon"],
  [InfantryCars.OBrienWarsmithV215, "CombatCarWVehicleIcon"],
];

// BMS Holdout (Infantry Car) recipes
const bmsHoldoutRecipes: IRecipe[] = [
  // Large Assembly Station: 20 x Processed Construction Materials + 15 x Assembly Materials II + 5 x Assembly Materials III → 1 x BMS Holdout
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 20 },
      { stuff: Materials.AssemblyMaterialsII, count: 15 },
      { stuff: Materials.AssemblyMaterialsIII, count: 5 },
    ],
    [{ stuff: InfantryCars.BMSHoldout, count: 1 }]
  ),
];

// Aegis Steelbreaker K5a (Combat Car) recipes
const aegisSteelbreakerK5aRecipes: IRecipe[] = [
  // Large Assembly Station: 30 x Steel Construction Materials + 30 x Assembly Materials I + 30 x Assembly Materials IV → 1 x Aegis Steelbreaker K5a
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 30 },
      { stuff: Materials.AssemblyMaterialsI, count: 30 },
      { stuff: Materials.AssemblyMaterialsIV, count: 30 },
    ],
    [{ stuff: InfantryCars.AegisSteelbreakerK5a, count: 1 }]
  ),
];

// O'Brien Warsmith v.215 (Combat Car) recipes
const oBrienWarsmithV215Recipes: IRecipe[] = [
  // Large Assembly Station: 30 x Steel Construction Materials + 30 x Assembly Materials I + 30 x Assembly Materials IV → 1 x O'Brien Warsmith v.215
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 30 },
      { stuff: Materials.AssemblyMaterialsI, count: 30 },
      { stuff: Materials.AssemblyMaterialsIV, count: 30 },
    ],
    [{ stuff: InfantryCars.OBrienWarsmithV215, count: 1 }]
  ),
];

export const infantryCarRecipes = new Map<string, IRecipe[]>([
  [InfantryCars.BMSHoldout, bmsHoldoutRecipes],
  [InfantryCars.AegisSteelbreakerK5a, aegisSteelbreakerK5aRecipes],
  [InfantryCars.OBrienWarsmithV215, oBrienWarsmithV215Recipes],
]);

/** Wiki types owned by this category pack. */
export const infantryCarsWikiTypes = [
  "Infantry Car",
  "Combat Car",
] as const;

export const infantryCarsPack: VehicleCategoryPack = {
  id: "trains/infantryCars",
  names: InfantryCars,
  icons: infantryCarsIcons,
  recipes: infantryCarRecipes,
  wikiTypes: infantryCarsWikiTypes,
};

/** Stuff list entries derived from names (compat for #587 callers). */
export const infantryCarsMaterials = materialsFromNames(InfantryCars);

/** Wiki chapter map derived from pack wiki types (compat re-export). */
export const infantryCarsChapterMap = chapterMapFromPack(infantryCarsPack);
