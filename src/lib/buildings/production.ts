/** Building registry entries for player-built production facilities. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { BuildingCategoryPack } from "./pack";

export enum ProductionBuildings {
  MaterialsFactory = "Materials Factory",
  DieselPowerPlant = "Diesel Power Plant",
}

/** Icon map entries for production buildings. */
export const productionBuildingsIcons: ReadonlyArray<
  readonly [string, string]
> = [
  [ProductionBuildings.MaterialsFactory, "MetalworksFactoryBase"],
  [ProductionBuildings.DieselPowerPlant, "DiesePowerPlanetBaseIcon"],
];

// Materials Factory recipes
const materialsFactoryRecipes: IRecipe[] = [
  // Construction Vehicle: 200 x Basic Materials → 1 x Materials Factory
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 200 }],
    [{ stuff: ProductionBuildings.MaterialsFactory, count: 1 }]
  ),
];

// Diesel Power Plant recipes
const dieselPowerPlantRecipes: IRecipe[] = [
  // Construction Vehicle: 150 x Basic Materials → 1 x Diesel Power Plant
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 150 }],
    [{ stuff: ProductionBuildings.DieselPowerPlant, count: 1 }]
  ),
];

export const productionBuildingRecipes = new Map<string, IRecipe[]>([
  [ProductionBuildings.MaterialsFactory, materialsFactoryRecipes],
  [ProductionBuildings.DieselPowerPlant, dieselPowerPlantRecipes],
]);

/** Wiki types owned by this category pack. */
export const productionBuildingsWikiTypes = ["Production"] as const;

export const productionBuildingsPack: BuildingCategoryPack = {
  id: "production",
  names: ProductionBuildings,
  icons: productionBuildingsIcons,
  recipes: productionBuildingRecipes,
  wikiTypes: productionBuildingsWikiTypes,
};
