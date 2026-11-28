/** Vehicle registry entries for `aircrafts/heavyBomberAircrafts` recipes. */
import { IRecipe, Materials } from "../../domain";
import { createRecipe } from "../../recipes/base";
import {
  VehicleCategoryPack,
  materialsFromNames,
  chapterMapFromPack,
} from "../pack";

export enum HeavyBomberAircrafts {
  TulkaP4Welkinrive = "Tulka P4 Welkinrive",
  V1Tzykalia = "V-1 Tzykalia",
}

/** Icon map entries for aircrafts/heavyBomberAircrafts vehicles. */
export const heavyBomberAircraftsIcons: ReadonlyArray<
  readonly [string, string]
> = [
  [HeavyBomberAircrafts.TulkaP4Welkinrive, "AircraftBomberWIcon"],
  [HeavyBomberAircrafts.V1Tzykalia, "AircraftBomberCIcon"],
];

// ===== HEAVY BOMBER AIRCRAFT =====

// Tulka P4 Welkinrive (Warden Heavy Bomber Aircraft) recipes
const tulkaP4WelkinriveRecipes: IRecipe[] = [
  // Large Assembly Station [Aircraft Assembly]:
  // 60 x Steel Construction Materials
  // 25 x Assembly Materials III
  // 40 x Assembly Materials IV
  // 65 x Assembly Materials V
  // 12 x Rare Alloys
  // 10 x Thermal Shielding
  // → 1 x Tulka P4 Welkinrive
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 60 },
      { stuff: Materials.AssemblyMaterialsIII, count: 25 },
      { stuff: Materials.AssemblyMaterialsIV, count: 40 },
      { stuff: Materials.AssemblyMaterialsV, count: 65 },
      { stuff: Materials.RareAlloys, count: 12 },
      { stuff: Materials.ThermalShielding, count: 10 },
    ],
    [{ stuff: HeavyBomberAircrafts.TulkaP4Welkinrive, count: 1 }]
  ),
];

// V-1 Tzykalia (Colonial Heavy Bomber Aircraft) recipes
const v1TzykaliaRecipes: IRecipe[] = [
  // Large Assembly Station [Aircraft Assembly]:
  // 60 x Steel Construction Materials
  // 25 x Assembly Materials III
  // 40 x Assembly Materials IV
  // 65 x Assembly Materials V
  // 12 x Rare Alloys
  // 10 x Thermal Shielding
  // → 1 x V-1 Tzykalia
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 60 },
      { stuff: Materials.AssemblyMaterialsIII, count: 25 },
      { stuff: Materials.AssemblyMaterialsIV, count: 40 },
      { stuff: Materials.AssemblyMaterialsV, count: 65 },
      { stuff: Materials.RareAlloys, count: 12 },
      { stuff: Materials.ThermalShielding, count: 10 },
    ],
    [{ stuff: HeavyBomberAircrafts.V1Tzykalia, count: 1 }]
  ),
];

export const heavyBomberAircraftRecipes = new Map<string, IRecipe[]>([
  [HeavyBomberAircrafts.TulkaP4Welkinrive, tulkaP4WelkinriveRecipes],
  [HeavyBomberAircrafts.V1Tzykalia, v1TzykaliaRecipes],
]);

/** Wiki types owned by this category pack. */
export const heavyBomberAircraftsWikiTypes = [
  "Heavy Bomber Aircraft",
] as const;

export const heavyBomberAircraftsPack: VehicleCategoryPack = {
  id: "aircrafts/heavyBomberAircrafts",
  names: HeavyBomberAircrafts,
  icons: heavyBomberAircraftsIcons,
  recipes: heavyBomberAircraftRecipes,
  wikiTypes: heavyBomberAircraftsWikiTypes,
};

/** Stuff list entries derived from names (compat for #587 callers). */
export const heavyBomberAircraftsMaterials = materialsFromNames(HeavyBomberAircrafts);

/** Wiki chapter map derived from pack wiki types (compat re-export). */
export const heavyBomberAircraftsChapterMap = chapterMapFromPack(heavyBomberAircraftsPack);
