/** Vehicle registry entries for `aircrafts/diveBomberAircrafts` recipes. */
import { IRecipe, Materials } from "../../domain";
import { createRecipe } from "../../recipes/base";
import { VehicleCategoryPack, chapterMapFromPack } from "../pack";

export enum DiveBomberAircrafts {
  Mergo4Myrmidon = 'Mergo-4 "Myrmidon"',
}

/** Icon map entries for aircrafts/diveBomberAircrafts vehicles. */
export const diveBomberAircraftsIcons: ReadonlyArray<
  readonly [string, string]
> = [[DiveBomberAircrafts.Mergo4Myrmidon, "AircraftDiveCIcon"]];

// ===== DIVE BOMBER AIRCRAFT =====

// Mergo-4 "Myrmidon" (Colonial Dive Bomber Aircraft) recipes
const mergo4MyrmidonRecipes: IRecipe[] = [
  // Large Assembly Station [Aircraft Assembly]:
  // 40 x Processed Construction Materials
  // 85 x Assembly Materials I
  // 175 x Assembly Materials II
  // 50 x Assembly Materials III
  // 4 x Rare Alloys
  // → 1 x Mergo-4 "Myrmidon"
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 40 },
      { stuff: Materials.AssemblyMaterialsI, count: 85 },
      { stuff: Materials.AssemblyMaterialsII, count: 175 },
      { stuff: Materials.AssemblyMaterialsIII, count: 50 },
      { stuff: Materials.RareAlloys, count: 4 },
    ],
    [{ stuff: DiveBomberAircrafts.Mergo4Myrmidon, count: 1 }]
  ),
];

export const diveBomberAircraftRecipes = new Map<string, IRecipe[]>([
  [DiveBomberAircrafts.Mergo4Myrmidon, mergo4MyrmidonRecipes],
]);

/** Wiki types owned by this category pack. */
export const diveBomberAircraftsWikiTypes = ["Dive Bomber Aircraft"] as const;

export const diveBomberAircraftsPack: VehicleCategoryPack = {
  id: "aircrafts/diveBomberAircrafts",
  names: DiveBomberAircrafts,
  icons: diveBomberAircraftsIcons,
  recipes: diveBomberAircraftRecipes,
  wikiTypes: diveBomberAircraftsWikiTypes,
};

/** Wiki chapter map derived from pack wiki types (compat re-export). */
export const diveBomberAircraftsChapterMap = chapterMapFromPack(
  diveBomberAircraftsPack
);
