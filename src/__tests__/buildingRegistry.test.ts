/**
 * Integrity checks for the buildings pack registries.
 * Building stuff-list entries are derived from pack names (no per-category
 * materials arrays).
 */
import { ICONS_MAP } from "../lib/constants";
import { Buildings, availableMaterials } from "../lib/models";
import {
  availableBuildingMaterials,
  buildingCategoryPacks,
  buildingIcons,
  buildingWikiTypeChapterMap,
  materialsFromNames,
  DefenceBuildings,
  ProductionBuildings,
} from "../lib/buildings";
import * as productionModule from "../lib/buildings/production";
import * as defenceModule from "../lib/buildings/defence";

describe("split building registries", () => {
  test("Buildings re-export includes category enum members", () => {
    expect(Buildings.MaterialsFactory).toBe(
      ProductionBuildings.MaterialsFactory
    );
    expect(Buildings.DieselPowerPlant).toBe(
      ProductionBuildings.DieselPowerPlant
    );
    expect(Buildings.MetalworksFactory).toBe(
      ProductionBuildings.MetalworksFactory
    );
    expect(Buildings.DryDock).toBe(ProductionBuildings.DryDock);
    expect(Buildings.A0E9RocketPlatform).toBe(
      ProductionBuildings.A0E9RocketPlatform
    );
    expect(Buildings.Garage).toBe(ProductionBuildings.Garage);
    expect(Buildings.MassProductionFactory).toBe(
      ProductionBuildings.MassProductionFactory
    );
    expect(Buildings.AircraftHangar).toBe(ProductionBuildings.AircraftHangar);
    expect(Buildings.WatchTower).toBe(DefenceBuildings.WatchTower);
    expect(Buildings.WallTier1).toBe(DefenceBuildings.WallTier1);
    expect(Buildings.RiflePillbox).toBe(DefenceBuildings.RiflePillbox);
    expect(Buildings.BarbedWireFence).toBe(DefenceBuildings.BarbedWireFence);
  });

  test("production pack covers player facilities and world rebuilds", () => {
    // 14 player-built + 8 world structure rebuilds
    expect(Object.values(ProductionBuildings)).toHaveLength(22);
    expect(productionModule.productionBuildingsIcons).toHaveLength(22);
    expect(productionModule.productionBuildingRecipes.size).toBe(22);
  });

  test("defence pack covers field fortifications and pillboxes", () => {
    expect(Object.values(DefenceBuildings)).toHaveLength(16);
    expect(defenceModule.defenceBuildingsIcons).toHaveLength(16);
    expect(defenceModule.defenceBuildingRecipes.size).toBe(16);
  });

  test("availableBuildingMaterials is derived from pack names", () => {
    const derived = buildingCategoryPacks.flatMap((pack) =>
      materialsFromNames(pack.names)
    );
    expect(availableBuildingMaterials).toEqual(derived);
    expect(availableBuildingMaterials).toHaveLength(
      Object.values(Buildings).length
    );
  });

  test("category packs do not export pass-through materials arrays", () => {
    expect(
      Object.keys(productionModule).some((key) => key.endsWith("Materials"))
    ).toBe(false);
    expect(
      Object.keys(defenceModule).some((key) => key.endsWith("Materials"))
    ).toBe(false);
  });

  test("availableMaterials includes all building materials", () => {
    const materialNames = new Set(availableMaterials.map((s) => s.name));
    for (const name of Object.values(Buildings)) {
      expect(materialNames.has(name)).toBe(true);
    }
  });

  test("buildingIcons covers every Buildings value and feeds ICONS_MAP", () => {
    expect(buildingIcons).toHaveLength(Object.values(Buildings).length);
    for (const [name, icon] of buildingIcons) {
      expect(ICONS_MAP.get(name)).toBe(icon);
      expect(icon.length).toBeGreaterThan(0);
    }
  });

  test("pack wikiTypes contribute to building wiki chapter map", () => {
    expect(buildingWikiTypeChapterMap.Production).toBe("production.ts");
    expect(buildingWikiTypeChapterMap["Automated Defense"]).toBe("defence.ts");
    expect(buildingWikiTypeChapterMap["Passive Defense"]).toBe("defence.ts");
  });
});
