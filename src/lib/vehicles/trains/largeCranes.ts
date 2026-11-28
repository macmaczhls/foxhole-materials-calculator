/** Vehicle registry entries for `trains/largeCranes` recipes. */
import { IRecipe, Materials } from "../../domain";
import { createRecipe } from "../../recipes/base";
import {
  VehicleCategoryPack,
  materialsFromNames,
  chapterMapFromPack,
} from "../pack";

export enum LargeCranes {
  BMSOverseerSkyHauler = "BMS - Overseer Sky-Hauler",
}

/** Icon map entries for trains/largeCranes vehicles. */
export const largeCranesIcons: ReadonlyArray<readonly [string, string]> = [
  [LargeCranes.BMSOverseerSkyHauler, "LargeCraneItemIcon"],
];

// BMS - Overseer Sky-Hauler (Large Crane) recipes
const bmsOverseerSkyHaulerRecipes: IRecipe[] = [
  // Crane Railway Track: 250 x Processed Construction Materials → 1 x BMS - Overseer Sky-Hauler
  createRecipe(
    [{ stuff: Materials.ProcessedConstructionMaterials, count: 250 }],
    [{ stuff: LargeCranes.BMSOverseerSkyHauler, count: 1 }]
  ),
];

export const largeCraneRecipes = new Map<string, IRecipe[]>([
  [LargeCranes.BMSOverseerSkyHauler, bmsOverseerSkyHaulerRecipes],
]);

/** Wiki types owned by this category pack. */
export const largeCranesWikiTypes = [
  "Large Crane",
] as const;

export const largeCranesPack: VehicleCategoryPack = {
  id: "trains/largeCranes",
  names: LargeCranes,
  icons: largeCranesIcons,
  recipes: largeCraneRecipes,
  wikiTypes: largeCranesWikiTypes,
};

/** Stuff list entries derived from names (compat for #587 callers). */
export const largeCranesMaterials = materialsFromNames(LargeCranes);

/** Wiki chapter map derived from pack wiki types (compat re-export). */
export const largeCranesChapterMap = chapterMapFromPack(largeCranesPack);
