/** Vehicle registry entries for `ambulances` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { VehicleCategoryPack } from "./pack";
import { ProductionSites } from "../productionSites";

export enum Ambulances {
  DunneResponder3e = "Dunne Responder 3e",
}

/** Icon map entries for ambulances vehicles. */
export const ambulancesIcons: ReadonlyArray<readonly [string, string]> = [
  [Ambulances.DunneResponder3e, "AmbulanceWar"],
];

// ===== AMBULANCES =====

// Dunne Responder 3e (Warden Ambulance) recipes
const dunneResponder3eRecipes: IRecipe[] = [
  // Garage production: 150 x Basic Materials → 1 x Dunne Responder 3e
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 150 }],
    [{ stuff: Ambulances.DunneResponder3e, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 1080 x Basic Materials → 3 crates of 3 x Dunne Responder 3e (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1080 }],
    [{ stuff: Ambulances.DunneResponder3e, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1350 x Basic Materials → 4 crates of 3 x Dunne Responder 3e (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1350 }],
    [{ stuff: Ambulances.DunneResponder3e, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1575 x Basic Materials → 5 crates of 3 x Dunne Responder 3e (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1575 }],
    [{ stuff: Ambulances.DunneResponder3e, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

export const ambulanceRecipes = new Map<string, IRecipe[]>([
  [Ambulances.DunneResponder3e, dunneResponder3eRecipes],
]);

/** Wiki types owned by this category pack. */
export const ambulancesWikiTypes = ["Ambulance"] as const;

export const ambulancesPack: VehicleCategoryPack = {
  id: "ambulances",
  names: Ambulances,
  icons: ambulancesIcons,
  recipes: ambulanceRecipes,
  wikiTypes: ambulancesWikiTypes,
};
