/** Vehicle registry entries for `aircrafts/scoutAircrafts` recipes. */
import { IRecipe, Materials } from "../../domain";
import { createRecipe } from "../../recipes/base";
import { VehicleCategoryPack } from "../pack";
import { ProductionSites } from "../../productionSites";

export enum ScoutAircrafts {
  A59VentiPerdix = 'A59 Venti "Perdix"',
  LuminaryMkVIEmissary = "Luminary Mk. VI Emissary",
}

/** Icon map entries for aircrafts/scoutAircrafts vehicles. */
export const scoutAircraftsIcons: ReadonlyArray<readonly [string, string]> = [
  [ScoutAircrafts.A59VentiPerdix, "AircraftScout2CIcon"],
  [ScoutAircrafts.LuminaryMkVIEmissary, "AircraftScout2WIcon"],
];

// ===== SCOUT AIRCRAFT =====

// A59 Venti "Perdix" (Colonial Scout Aircraft) recipes
const a59VentiPerdixRecipes: IRecipe[] = [
  // Aircraft Hangar production: 100 x Refined Materials → 1 x A59 Venti "Perdix"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 100 }],
    [{ stuff: ScoutAircrafts.A59VentiPerdix, count: 1 }],
    { productionSite: ProductionSites.AircraftHangar }
  ),
];

// Luminary Mk. VI Emissary (Warden Scout Aircraft) recipes
const luminaryMkVIEmissaryRecipes: IRecipe[] = [
  // Aircraft Hangar production: 100 x Refined Materials → 1 x Luminary Mk. VI Emissary
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 100 }],
    [{ stuff: ScoutAircrafts.LuminaryMkVIEmissary, count: 1 }],
    { productionSite: ProductionSites.AircraftHangar }
  ),
];

export const scoutAircraftRecipes = new Map<string, IRecipe[]>([
  [ScoutAircrafts.A59VentiPerdix, a59VentiPerdixRecipes],
  [ScoutAircrafts.LuminaryMkVIEmissary, luminaryMkVIEmissaryRecipes],
]);

/** Wiki types owned by this category pack. */
export const scoutAircraftsWikiTypes = ["Scout Aircraft"] as const;

export const scoutAircraftsPack: VehicleCategoryPack = {
  id: "aircrafts/scoutAircrafts",
  names: ScoutAircrafts,
  icons: scoutAircraftsIcons,
  recipes: scoutAircraftRecipes,
  wikiTypes: scoutAircraftsWikiTypes,
};
