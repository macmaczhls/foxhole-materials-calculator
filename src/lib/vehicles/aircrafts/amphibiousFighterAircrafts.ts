/** Vehicle registry entries for `aircrafts/amphibiousFighterAircrafts` recipes. */
import { IRecipe, Materials } from "../../domain";
import { createRecipe } from "../../recipes/base";
import {
  VehicleCategoryPack,
  materialsFromNames,
  chapterMapFromPack,
} from "../pack";

export enum AmphibiousFighterAircrafts {
  TulkaI19WhiteRaven = "Tulka I1.9 White Raven",
}

/** Icon map entries for aircrafts/amphibiousFighterAircrafts vehicles. */
export const amphibiousFighterAircraftsIcons: ReadonlyArray<
  readonly [string, string]
> = [[AmphibiousFighterAircrafts.TulkaI19WhiteRaven, "AircraftWaterWIcon"]];

// ===== AMPHIBIOUS FIGHTER AIRCRAFT =====

// Tulka I1.9 White Raven (Warden Amphibious Fighter Aircraft) recipes
const tulkaI19WhiteRavenRecipes: IRecipe[] = [
  // Large Assembly Station [Aircraft Assembly]:
  // 40 x Processed Construction Materials
  // 200 x Assembly Materials II
  // 50 x Assembly Materials III
  // 2 x Rare Alloys
  // → 1 x Tulka I1.9 White Raven
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 40 },
      { stuff: Materials.AssemblyMaterialsII, count: 200 },
      { stuff: Materials.AssemblyMaterialsIII, count: 50 },
      { stuff: Materials.RareAlloys, count: 2 },
    ],
    [{ stuff: AmphibiousFighterAircrafts.TulkaI19WhiteRaven, count: 1 }]
  ),
];

export const amphibiousFighterAircraftRecipes = new Map<string, IRecipe[]>([
  [AmphibiousFighterAircrafts.TulkaI19WhiteRaven, tulkaI19WhiteRavenRecipes],
]);

/** Wiki types owned by this category pack. */
export const amphibiousFighterAircraftsWikiTypes = [
  "Amphibious Fighter Aircraft",
] as const;

export const amphibiousFighterAircraftsPack: VehicleCategoryPack = {
  id: "aircrafts/amphibiousFighterAircrafts",
  names: AmphibiousFighterAircrafts,
  icons: amphibiousFighterAircraftsIcons,
  recipes: amphibiousFighterAircraftRecipes,
  wikiTypes: amphibiousFighterAircraftsWikiTypes,
};

/** Stuff list entries derived from names (compat for #587 callers). */
export const amphibiousFighterAircraftsMaterials = materialsFromNames(AmphibiousFighterAircrafts);

/** Wiki chapter map derived from pack wiki types (compat re-export). */
export const amphibiousFighterAircraftsChapterMap = chapterMapFromPack(amphibiousFighterAircraftsPack);
