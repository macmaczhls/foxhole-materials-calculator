/** Vehicle registry entries for `aircrafts/fighterAircrafts` recipes. */
import { IRecipe, Materials } from "../../domain";
import { createRecipe } from "../../recipes/base";
import {
  VehicleCategoryPack,
  materialsFromNames,
  chapterMapFromPack,
} from "../pack";

export enum FighterAircrafts {
  LuminaryMkIIHarbinger = "Luminary Mk. II Harbinger",
  DaimonAK5Harpy = 'Daimon aK-5 "Harpy"',
  Toxot902BlindSilver = 'Toxot-902 "Blind Silver"',
}

/** Icon map entries for aircrafts/fighterAircrafts vehicles. */
export const fighterAircraftsIcons: ReadonlyArray<readonly [string, string]> = [
  [FighterAircrafts.LuminaryMkIIHarbinger, "AircraftFighterWIcon"],
  [FighterAircrafts.DaimonAK5Harpy, "AircraftFighter2CIcon"],
  [FighterAircrafts.Toxot902BlindSilver, "AircraftFigtherCIcon"],
];

// ===== FIGHTER AIRCRAFT =====

// Luminary Mk. II Harbinger (Warden Fighter Aircraft) recipes
const luminaryMkIIHarbingerRecipes: IRecipe[] = [
  // Large Assembly Station [Aircraft Assembly]:
  // 40 x Processed Construction Materials
  // 50 x Assembly Materials III
  // 50 x Assembly Materials IV
  // 2 x Rare Alloys
  // → 1 x Luminary Mk. II Harbinger
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 40 },
      { stuff: Materials.AssemblyMaterialsIII, count: 50 },
      { stuff: Materials.AssemblyMaterialsIV, count: 50 },
      { stuff: Materials.RareAlloys, count: 2 },
    ],
    [{ stuff: FighterAircrafts.LuminaryMkIIHarbinger, count: 1 }]
  ),
];

// Daimon aK-5 "Harpy" (Colonial Heavy Fighter Aircraft) recipes
const daimonAK5HarpyRecipes: IRecipe[] = [
  // Large Assembly Station [Aircraft Assembly]:
  // 40 x Processed Construction Materials
  // 200 x Assembly Materials II
  // 50 x Assembly Materials III
  // 2 x Rare Alloys
  // → 1 x Daimon aK-5 "Harpy"
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 40 },
      { stuff: Materials.AssemblyMaterialsII, count: 200 },
      { stuff: Materials.AssemblyMaterialsIII, count: 50 },
      { stuff: Materials.RareAlloys, count: 2 },
    ],
    [{ stuff: FighterAircrafts.DaimonAK5Harpy, count: 1 }]
  ),
];

// Toxot-902 "Blind Silver" (Colonial Fighter Aircraft) recipes
const toxot902BlindSilverRecipes: IRecipe[] = [
  // Large Assembly Station [Aircraft Assembly]:
  // 40 x Processed Construction Materials
  // 50 x Assembly Materials III
  // 50 x Assembly Materials IV
  // 2 x Rare Alloys
  // → 1 x Toxot-902 "Blind Silver"
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 40 },
      { stuff: Materials.AssemblyMaterialsIII, count: 50 },
      { stuff: Materials.AssemblyMaterialsIV, count: 50 },
      { stuff: Materials.RareAlloys, count: 2 },
    ],
    [{ stuff: FighterAircrafts.Toxot902BlindSilver, count: 1 }]
  ),
];

export const fighterAircraftRecipes = new Map<string, IRecipe[]>([
  [FighterAircrafts.LuminaryMkIIHarbinger, luminaryMkIIHarbingerRecipes],
  [FighterAircrafts.DaimonAK5Harpy, daimonAK5HarpyRecipes],
  [FighterAircrafts.Toxot902BlindSilver, toxot902BlindSilverRecipes],
]);

/** Wiki types owned by this category pack. */
export const fighterAircraftsWikiTypes = [
  "Fighter Aircraft",
] as const;

export const fighterAircraftsPack: VehicleCategoryPack = {
  id: "aircrafts/fighterAircrafts",
  names: FighterAircrafts,
  icons: fighterAircraftsIcons,
  recipes: fighterAircraftRecipes,
  wikiTypes: fighterAircraftsWikiTypes,
};

/** Stuff list entries derived from names (compat for #587 callers). */
export const fighterAircraftsMaterials = materialsFromNames(FighterAircrafts);

/** Wiki chapter map derived from pack wiki types (compat re-export). */
export const fighterAircraftsChapterMap = chapterMapFromPack(fighterAircraftsPack);
