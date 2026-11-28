/** Vehicle registry entries for `aircrafts/torpedoBomberAircrafts` recipes. */
import { IRecipe, Materials } from "../../domain";
import { createRecipe } from "../../recipes/base";
import { VehicleCategoryPack, chapterMapFromPack } from "../pack";

export enum TorpedoBomberAircrafts {
  M925AustringerManOWar = "M925 Austringer Man-O-War",
}

/** Icon map entries for aircrafts/torpedoBomberAircrafts vehicles. */
export const torpedoBomberAircraftsIcons: ReadonlyArray<
  readonly [string, string]
> = [[TorpedoBomberAircrafts.M925AustringerManOWar, "AircraftTorpedoWIcon"]];

// ===== TORPEDO BOMBER AIRCRAFT =====

// M925 Austringer Man-O-War (Warden Torpedo Bomber Aircraft) recipes
const m925AustringerManOWarRecipes: IRecipe[] = [
  // Large Assembly Station [Aircraft Assembly]:
  // 25 x Processed Construction Materials
  // 85 x Assembly Materials I
  // 100 x Assembly Materials II
  // 20 x Assembly Materials III
  // 4 x Rare Alloys
  // → 1 x M925 Austringer Man-O-War
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 25 },
      { stuff: Materials.AssemblyMaterialsI, count: 85 },
      { stuff: Materials.AssemblyMaterialsII, count: 100 },
      { stuff: Materials.AssemblyMaterialsIII, count: 20 },
      { stuff: Materials.RareAlloys, count: 4 },
    ],
    [{ stuff: TorpedoBomberAircrafts.M925AustringerManOWar, count: 1 }]
  ),
];

export const torpedoBomberAircraftRecipes = new Map<string, IRecipe[]>([
  [TorpedoBomberAircrafts.M925AustringerManOWar, m925AustringerManOWarRecipes],
]);

/** Wiki types owned by this category pack. */
export const torpedoBomberAircraftsWikiTypes = [
  "Torpedo Bomber Aircraft",
] as const;

export const torpedoBomberAircraftsPack: VehicleCategoryPack = {
  id: "aircrafts/torpedoBomberAircrafts",
  names: TorpedoBomberAircrafts,
  icons: torpedoBomberAircraftsIcons,
  recipes: torpedoBomberAircraftRecipes,
  wikiTypes: torpedoBomberAircraftsWikiTypes,
};

/** Wiki chapter map derived from pack wiki types (compat re-export). */
export const torpedoBomberAircraftsChapterMap = chapterMapFromPack(
  torpedoBomberAircraftsPack
);
