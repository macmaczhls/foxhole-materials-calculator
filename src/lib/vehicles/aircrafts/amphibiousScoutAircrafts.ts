/** Vehicle registry entries for `aircrafts/amphibiousScoutAircrafts` recipes. */
import { IRecipe, Materials } from "../../domain";
import { createRecipe } from "../../recipes/base";
import {
  VehicleCategoryPack,
  materialsFromNames,
  chapterMapFromPack,
} from "../pack";

export enum AmphibiousScoutAircrafts {
  LuminaryMkIVHerald = "Luminary Mk. IV Herald",
  A51VentiDaedalus = 'A51 Venti "Daedalus"',
}

/** Icon map entries for aircrafts/amphibiousScoutAircrafts vehicles. */
export const amphibiousScoutAircraftsIcons: ReadonlyArray<
  readonly [string, string]
> = [
  [AmphibiousScoutAircrafts.LuminaryMkIVHerald, "AircraftScoutWIcon"],
  [AmphibiousScoutAircrafts.A51VentiDaedalus, "AircraftScoutCIcon"],
];

// ===== AMPHIBIOUS SCOUT AIRCRAFT =====

// Luminary Mk. IV Herald (Warden Amphibious Scout Aircraft) recipes
const luminaryMkIVHeraldRecipes: IRecipe[] = [
  // Aircraft Hangar production: 80 x Refined Materials → 1 x Luminary Mk. IV Herald
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 80 }],
    [{ stuff: AmphibiousScoutAircrafts.LuminaryMkIVHerald, count: 1 }]
  ),
];

// A51 Venti "Daedalus" (Colonial Amphibious Scout Aircraft) recipes
const a51VentiDaedalusRecipes: IRecipe[] = [
  // Aircraft Hangar production: 80 x Refined Materials → 1 x A51 Venti "Daedalus"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 80 }],
    [{ stuff: AmphibiousScoutAircrafts.A51VentiDaedalus, count: 1 }]
  ),
];

export const amphibiousScoutAircraftRecipes = new Map<string, IRecipe[]>([
  [AmphibiousScoutAircrafts.LuminaryMkIVHerald, luminaryMkIVHeraldRecipes],
  [AmphibiousScoutAircrafts.A51VentiDaedalus, a51VentiDaedalusRecipes],
]);

/** Wiki types owned by this category pack. */
export const amphibiousScoutAircraftsWikiTypes = [
  "Amphibious Scout Aircraft",
  "Scout Aircraft",
] as const;

export const amphibiousScoutAircraftsPack: VehicleCategoryPack = {
  id: "aircrafts/amphibiousScoutAircrafts",
  names: AmphibiousScoutAircrafts,
  icons: amphibiousScoutAircraftsIcons,
  recipes: amphibiousScoutAircraftRecipes,
  wikiTypes: amphibiousScoutAircraftsWikiTypes,
};

/** Stuff list entries derived from names (compat for #587 callers). */
export const amphibiousScoutAircraftsMaterials = materialsFromNames(AmphibiousScoutAircrafts);

/** Wiki chapter map derived from pack wiki types (compat re-export). */
export const amphibiousScoutAircraftsChapterMap = chapterMapFromPack(amphibiousScoutAircraftsPack);
