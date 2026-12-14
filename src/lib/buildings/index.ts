/**
 * Building collector surfaces built from the pack registration seam (`./packs`).
 * Leaf PRs edit one category pack module and register it in `./packs` only.
 */
import { collectBuildingCategories } from "./pack";
import { buildingCategoryPacks } from "./packs";

export { buildingCategoryPacks } from "./packs";

const collected = collectBuildingCategories(buildingCategoryPacks);

/**
 * Merged building name registry from category packs.
 * Keys come from pack name enums via the collector.
 */
export const Buildings = collected.Buildings as {
  readonly [key: string]: string;
};

export type Buildings = (typeof Buildings)[keyof typeof Buildings];

/** All building icon entries, in registry order. */
export const buildingIcons = collected.buildingIcons;

/** All building stuff entries, in registry order. */
export const availableBuildingMaterials = collected.availableBuildingMaterials;

/** All building recipes from category packs. */
export const buildingRecipes = collected.buildingRecipes;

/** Wiki type → chapter path map collected from building packs. */
export const buildingWikiTypeChapterMap = collected.wikiTypeChapterMap;

export type { BuildingCategoryPack } from "./pack";
export {
  materialsFromNames,
  chapterMapFromPack,
  collectBuildingCategories,
} from "./pack";

export {
  ProductionBuildings,
  productionBuildingsIcons,
  productionBuildingRecipes,
  productionBuildingsPack,
} from "./production";
export {
  DefenceBuildings,
  defenceBuildingsIcons,
  defenceBuildingRecipes,
  defenceBuildingsPack,
} from "./defence";
export {
  HardDefenceBuildings,
  hardDefenceBuildingsIcons,
  hardDefenceBuildingRecipes,
  hardDefenceBuildingsPack,
} from "./hardDefence";
export {
  ResourceHarvesterBuildings,
  resourceHarvesterBuildingsIcons,
  resourceHarvesterBuildingRecipes,
  resourceHarvesterBuildingsPack,
} from "./resourceHarvesters";
export {
  ShippableBuildings,
  shippableBuildingsIcons,
  shippableBuildingRecipes,
  shippableBuildingsPack,
} from "./shippables";
export {
  FacilityUpgrades,
  facilityUpgradeIcons,
  facilityUpgradeRecipes,
  facilityUpgradesPack,
} from "./facilityUpgrades";
