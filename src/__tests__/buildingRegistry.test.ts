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
  HardDefenceBuildings,
  ProductionBuildings,
  ResourceHarvesterBuildings,
  ShippableBuildings,
  FacilityUpgrades,
} from "../lib/buildings";
import * as productionModule from "../lib/buildings/production";
import * as defenceModule from "../lib/buildings/defence";
import * as hardDefenceModule from "../lib/buildings/hardDefence";
import * as resourceHarvestersModule from "../lib/buildings/resourceHarvesters";
import * as shippablesModule from "../lib/buildings/shippables";
import * as facilityUpgradesModule from "../lib/buildings/facilityUpgrades";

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
    expect(Buildings.BunkerTier1).toBe(HardDefenceBuildings.BunkerTier1);
    expect(Buildings.TrenchTier2).toBe(HardDefenceBuildings.TrenchTier2);
    expect(Buildings.TrenchIntersectionTier3).toBe(
      HardDefenceBuildings.TrenchIntersectionTier3
    );
    expect(Buildings.OilWell).toBe(ResourceHarvesterBuildings.OilWell);
    expect(Buildings.StationaryHarvesterCoal).toBe(
      ResourceHarvesterBuildings.StationaryHarvesterCoal
    );
    expect(Buildings.LearySnareTrap20).toBe(
      ShippableBuildings.LearySnareTrap20
    );
    expect(Buildings.ConcreteMixer).toBe(ShippableBuildings.ConcreteMixer);
    expect(Buildings.ShippingContainer).toBe(
      ShippableBuildings.ShippingContainer
    );
    expect(Buildings.HuberStarbreaker945mm).toBe(
      ShippableBuildings.HuberStarbreaker945mm
    );
    expect(Buildings.MaterialsFactoryForge).toBe(
      FacilityUpgrades.MaterialsFactoryForge
    );
    expect(Buildings.LargeAssemblyStationAircraftAssembly).toBe(
      FacilityUpgrades.LargeAssemblyStationAircraftAssembly
    );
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

  test("hard defence pack covers bunker and trench tiers", () => {
    expect(Object.values(HardDefenceBuildings)).toHaveLength(18);
    expect(hardDefenceModule.hardDefenceBuildingsIcons).toHaveLength(18);
    expect(hardDefenceModule.hardDefenceBuildingRecipes.size).toBe(18);
    // Shares Cargo Passive Defense with field defence — does not claim wikiTypes
    expect(hardDefenceModule.hardDefenceBuildingsWikiTypes).toEqual([]);
    expect(buildingWikiTypeChapterMap["Passive Defense"]).toBe("defence.ts");
  });

  test("resource harvester pack covers player-built harvesters", () => {
    expect(Object.values(ResourceHarvesterBuildings)).toHaveLength(6);
    expect(
      resourceHarvestersModule.resourceHarvesterBuildingsIcons
    ).toHaveLength(6);
    expect(resourceHarvestersModule.resourceHarvesterBuildingRecipes.size).toBe(
      6
    );
  });

  test("shippable pack covers emplacements and Construction Yard outputs", () => {
    expect(Object.values(ShippableBuildings)).toHaveLength(18);
    expect(shippablesModule.shippableBuildingsIcons).toHaveLength(18);
    expect(shippablesModule.shippableBuildingRecipes.size).toBe(18);
  });

  test("facility upgrades pack covers optional upgrade modules", () => {
    expect(Object.values(FacilityUpgrades)).toHaveLength(40);
    expect(facilityUpgradesModule.facilityUpgradeIcons).toHaveLength(40);
    expect(facilityUpgradesModule.facilityUpgradeRecipes.size).toBe(40);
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
    expect(
      Object.keys(hardDefenceModule).some((key) => key.endsWith("Materials"))
    ).toBe(false);
    expect(
      Object.keys(resourceHarvestersModule).some((key) =>
        key.endsWith("Materials")
      )
    ).toBe(false);
    expect(
      Object.keys(shippablesModule).some((key) => key.endsWith("Materials"))
    ).toBe(false);
    expect(
      Object.keys(facilityUpgradesModule).some((key) =>
        key.endsWith("Materials")
      )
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
    expect(buildingWikiTypeChapterMap["Resource Harvester"]).toBe(
      "resourceHarvesters.ts"
    );
    expect(buildingWikiTypeChapterMap["Player Manned Defense"]).toBe(
      "shippables.ts"
    );
    expect(buildingWikiTypeChapterMap["Facility Upgrade"]).toBe(
      "facilityUpgrades.ts"
    );
  });
});
