import { IRecipe } from "../domain";
import { vehicleRecipes as collectedVehicleRecipes } from "../vehicles";

/**
 * Central registry of all vehicle recipes — collected from category packs.
 * Edit `src/lib/vehicles/<category>.ts` packs; do not add recipes here.
 */
export const vehicleRecipes: Map<string, IRecipe[]> = collectedVehicleRecipes;
