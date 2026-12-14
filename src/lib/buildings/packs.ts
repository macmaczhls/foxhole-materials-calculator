/**
 * Single building-category registration seam.
 *
 * Adding a category: create the pack module, then append its pack here.
 * Do not also teach recipes.ts or models.ts the new module by hand beyond
 * consuming collector outputs from `./index`.
 */
import type { BuildingCategoryPack } from "./pack";

import { productionBuildingsPack } from "./production";
import { defenceBuildingsPack } from "./defence";
import { hardDefenceBuildingsPack } from "./hardDefence";
import { resourceHarvesterBuildingsPack } from "./resourceHarvesters";
import { shippableBuildingsPack } from "./shippables";
import { facilityUpgradesPack } from "./facilityUpgrades";

/** Ordered list of deep building category packs (the registration seam). */
export const buildingCategoryPacks: readonly BuildingCategoryPack[] = [
  productionBuildingsPack,
  defenceBuildingsPack,
  hardDefenceBuildingsPack,
  resourceHarvesterBuildingsPack,
  shippableBuildingsPack,
  facilityUpgradesPack,
];
