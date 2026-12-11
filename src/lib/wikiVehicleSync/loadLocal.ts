import type { IRecipe } from "../domain";
import { Vehicles } from "../models";
import { vehicleRecipes } from "../recipes/vehicles";

/** Display names from the Vehicles registry (calculator inventory). */
export function loadLocalVehicleNames(): string[] {
  // Merged category registry: Object.values yields display-name strings.
  return Object.values(Vehicles);
}

/**
 * Names that appear as keys in `vehicleRecipes`.
 * Useful to spot enum entries that lack recipe modules.
 */
export function loadLocalRecipeVehicleNames(): string[] {
  return [...vehicleRecipes.keys()];
}

/** Local vehicle craft recipes keyed by display name (for power drift). */
export function loadLocalVehicleRecipes(): Map<string, IRecipe[]> {
  return vehicleRecipes;
}
