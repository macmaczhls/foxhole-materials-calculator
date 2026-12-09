/** Building registry entries for defence structures. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { BuildingCategoryPack } from "./pack";

export enum DefenceBuildings {
  WatchTower = "Watch Tower",
}

/** Icon map entries for defence buildings. */
export const defenceBuildingsIcons: ReadonlyArray<readonly [string, string]> = [
  [DefenceBuildings.WatchTower, "WatchTowerStructureIcon"],
];

// Watch Tower recipes
const watchTowerRecipes: IRecipe[] = [
  // Hammer: 60 x Basic Materials → 1 x Watch Tower
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 60 }],
    [{ stuff: DefenceBuildings.WatchTower, count: 1 }]
  ),
];

export const defenceBuildingRecipes = new Map<string, IRecipe[]>([
  [DefenceBuildings.WatchTower, watchTowerRecipes],
]);

/** Wiki types owned by this category pack. */
export const defenceBuildingsWikiTypes = ["Automated Defense"] as const;

export const defenceBuildingsPack: BuildingCategoryPack = {
  id: "defence",
  names: DefenceBuildings,
  icons: defenceBuildingsIcons,
  recipes: defenceBuildingRecipes,
  wikiTypes: defenceBuildingsWikiTypes,
};
