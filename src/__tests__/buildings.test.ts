/**
 * Tests for building packs (production, defence, hard defence, shippables,
 * facility upgrades).
 */
import { Materials, RecipeTree, IRecipe, Buildings } from "../lib/models";
import { calculateComponents } from "../lib/services/calculateComponents";
import { RecipiesByStuff } from "../lib/recipes";
import { adjustReport } from "../lib/services/adjustReport";
import {
  buildingRecipes,
  productionBuildingRecipes,
  defenceBuildingRecipes,
  hardDefenceBuildingRecipes,
  resourceHarvesterBuildingRecipes,
  shippableBuildingRecipes,
  facilityUpgradeRecipes,
  ProductionBuildings,
  DefenceBuildings,
  HardDefenceBuildings,
  ResourceHarvesterBuildings,
  ShippableBuildings,
  FacilityUpgrades,
} from "../lib/buildings";

const PLAYER_PRODUCTION_BUILDINGS = Object.values(ProductionBuildings);
const DEFENCE_BUILDINGS = Object.values(DefenceBuildings);
const HARD_DEFENCE_BUILDINGS = Object.values(HardDefenceBuildings);
const RESOURCE_HARVESTER_BUILDINGS = Object.values(ResourceHarvesterBuildings);
const SHIPPABLE_BUILDINGS = Object.values(ShippableBuildings);
const FACILITY_UPGRADES = Object.values(FacilityUpgrades);

const PRODUCTION_COSTS: Record<string, { material: string; count: number }> = {
  [Buildings.MaterialsFactory]: {
    material: Materials.BasicMaterials,
    count: 200,
  },
  [Buildings.DieselPowerPlant]: {
    material: Materials.BasicMaterials,
    count: 150,
  },
  [Buildings.MetalworksFactory]: {
    material: Materials.ConstructionMaterials,
    count: 125,
  },
  [Buildings.SmallAssemblyStation]: {
    material: Materials.ConstructionMaterials,
    count: 75,
  },
  [Buildings.CoalRefinery]: {
    material: Materials.ConstructionMaterials,
    count: 50,
  },
  [Buildings.OilRefinery]: {
    material: Materials.ConstructionMaterials,
    count: 50,
  },
  [Buildings.InfantryKitFactory]: {
    material: Materials.ConstructionMaterials,
    count: 250,
  },
  [Buildings.AmmunitionFactory]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 25,
  },
  [Buildings.PowerStation]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 25,
  },
  [Buildings.AircraftMaintenanceFactory]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 250,
  },
  [Buildings.FieldModificationCenter]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 150,
  },
  [Buildings.LargeAssemblyStation]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 250,
  },
  [Buildings.DryDock]: { material: Materials.RareAlloys, count: 35 },
  [Buildings.A0E9RocketPlatform]: {
    material: Materials.RareAlloys,
    count: 100,
  },
  // World structure rebuild costs
  [Buildings.Garage]: { material: Materials.BasicMaterials, count: 400 },
  [Buildings.Factory]: { material: Materials.BasicMaterials, count: 400 },
  [Buildings.Refinery]: { material: Materials.BasicMaterials, count: 400 },
  [Buildings.MassProductionFactory]: {
    material: Materials.BasicMaterials,
    count: 400,
  },
  [Buildings.ConstructionYard]: {
    material: Materials.BasicMaterials,
    count: 400,
  },
  [Buildings.Shipyard]: { material: Materials.BasicMaterials, count: 400 },
  [Buildings.EngineeringCenter]: {
    material: Materials.BasicMaterials,
    count: 400,
  },
  [Buildings.AircraftHangar]: {
    material: Materials.BasicMaterials,
    count: 400,
  },
};

const DEFENCE_COSTS: Record<string, { material: string; count: number }> = {
  [Buildings.WatchTower]: { material: Materials.BasicMaterials, count: 60 },
  [Buildings.WallTier1]: { material: Materials.BasicMaterials, count: 15 },
  [Buildings.WallTier2]: { material: Materials.BasicMaterials, count: 30 },
  [Buildings.WallTier3]: { material: Materials.ConcreteMaterials, count: 15 },
  [Buildings.GateTier1]: { material: Materials.BasicMaterials, count: 25 },
  [Buildings.GateTier2]: { material: Materials.BasicMaterials, count: 50 },
  [Buildings.GateTier3]: { material: Materials.ConcreteMaterials, count: 25 },
  [Buildings.SandbagCover]: { material: Materials.Sandbag, count: 3 },
  [Buildings.SandbagWall]: { material: Materials.Sandbag, count: 3 },
  [Buildings.BarbedWireFence]: { material: Materials.BarbedWire, count: 3 },
  [Buildings.TankTrap]: { material: Materials.MetalBeam, count: 3 },
  [Buildings.DragonsTeeth]: {
    material: Materials.ConcreteMaterials,
    count: 10,
  },
  [Buildings.RiflePillbox]: { material: Materials.BasicMaterials, count: 60 },
  [Buildings.MachineGunPillbox]: {
    material: Materials.BasicMaterials,
    count: 75,
  },
  [Buildings.AntiTankRiflePillbox]: {
    material: Materials.BasicMaterials,
    count: 75,
  },
  [Buildings.InfantrySupportGunPillbox]: {
    material: Materials.BasicMaterials,
    count: 85,
  },
};

/** Flat hard-defence costs. T1 shovel digs have no materials (`null`). */
const HARD_DEFENCE_COSTS: Record<
  string,
  { material: string; count: number } | null
> = {
  [Buildings.BunkerTier1]: null,
  [Buildings.BunkerTier2]: { material: Materials.BasicMaterials, count: 75 },
  [Buildings.BunkerTier3]: {
    material: Materials.ConcreteMaterials,
    count: 15,
  },
  [Buildings.BunkerCornerTier1]: null,
  [Buildings.BunkerCornerTier2]: {
    material: Materials.BasicMaterials,
    count: 75,
  },
  [Buildings.BunkerCornerTier3]: {
    material: Materials.ConcreteMaterials,
    count: 15,
  },
  [Buildings.TrenchTier1]: null,
  [Buildings.TrenchTier2]: { material: Materials.BasicMaterials, count: 50 },
  [Buildings.TrenchTier3]: {
    material: Materials.ConcreteMaterials,
    count: 10,
  },
  [Buildings.TrenchConnectorTier1]: null,
  [Buildings.TrenchConnectorTier2]: {
    material: Materials.BasicMaterials,
    count: 60,
  },
  [Buildings.TrenchConnectorTier3]: {
    material: Materials.ConcreteMaterials,
    count: 15,
  },
  [Buildings.TrenchEmplacementTier1]: null,
  [Buildings.TrenchEmplacementTier2]: {
    material: Materials.BasicMaterials,
    count: 50,
  },
  [Buildings.TrenchEmplacementTier3]: {
    material: Materials.ConcreteMaterials,
    count: 10,
  },
  [Buildings.TrenchIntersectionTier1]: null,
  [Buildings.TrenchIntersectionTier2]: {
    material: Materials.BasicMaterials,
    count: 50,
  },
  [Buildings.TrenchIntersectionTier3]: {
    material: Materials.ConcreteMaterials,
    count: 10,
  },
};

const HARVESTER_COSTS: Record<string, { material: string; count: number }> = {
  [Buildings.OilWell]: {
    material: Materials.ConstructionMaterials,
    count: 35,
  },
  [Buildings.WaterPump]: {
    material: Materials.ConstructionMaterials,
    count: 35,
  },
  [Buildings.StationaryHarvesterCoal]: {
    material: Materials.ConstructionMaterials,
    count: 175,
  },
  [Buildings.StationaryHarvesterComponents]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 45,
  },
  [Buildings.StationaryHarvesterSalvage]: {
    material: Materials.ConstructionMaterials,
    count: 150,
  },
  [Buildings.StationaryHarvesterSulfur]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 45,
  },
};

/** Primary (recipe[0]) costs for shippables — single-material CY or multi SAS. */
const SHIPPABLE_PRIMARY_COSTS: Record<
  string,
  ReadonlyArray<{ stuff: string; count: number }>
> = {
  [Buildings.LearySnareTrap20]: [
    { stuff: Materials.BasicMaterials, count: 75 },
  ],
  [Buildings.DAE1b2Serra]: [{ stuff: Materials.BasicMaterials, count: 100 }],
  [Buildings.LearyShellbore68mm]: [
    { stuff: Materials.BasicMaterials, count: 150 },
  ],
  [Buildings.DAE1o3Polybolos]: [
    { stuff: Materials.BasicMaterials, count: 125 },
  ],
  [Buildings.HuberLariat120mm]: [
    { stuff: Materials.RefinedMaterials, count: 35 },
  ],
  [Buildings.HuberExalt150mm]: [
    { stuff: Materials.RefinedMaterials, count: 175 },
  ],
  [Buildings.ThunderboltCannon]: [
    { stuff: Materials.RefinedMaterials, count: 195 },
  ],
  [Buildings.LearyAA70Bolas]: [
    { stuff: Materials.RefinedMaterials, count: 175 },
  ],
  [Buildings.DAE5bZeal]: [{ stuff: Materials.RefinedMaterials, count: 175 }],
  [Buildings.HuberStarbreaker945mm]: [
    { stuff: Materials.ProcessedConstructionMaterials, count: 135 },
    { stuff: Materials.AssemblyMaterialsI, count: 10 },
    { stuff: Materials.AssemblyMaterialsIV, count: 15 },
  ],
  [Buildings.DAE2a1Ruptura]: [
    { stuff: Materials.ProcessedConstructionMaterials, count: 135 },
    { stuff: Materials.AssemblyMaterialsI, count: 10 },
    { stuff: Materials.AssemblyMaterialsIV, count: 15 },
  ],
  [Buildings.DAE3b2HadesNet]: [
    { stuff: Materials.ProcessedConstructionMaterials, count: 20 },
    { stuff: Materials.AssemblyMaterialsII, count: 15 },
    { stuff: Materials.AssemblyMaterialsIV, count: 3 },
  ],
  [Buildings.ConcreteMixer]: [{ stuff: Materials.RefinedMaterials, count: 75 }],
  [Buildings.ConstructionEquipment]: [
    { stuff: Materials.RefinedMaterials, count: 50 },
  ],
  [Buildings.LiquidContainer]: [
    { stuff: Materials.BasicMaterials, count: 100 },
  ],
  [Buildings.MaterialPallet]: [{ stuff: Materials.BasicMaterials, count: 25 }],
  [Buildings.ResourceContainer]: [
    { stuff: Materials.BasicMaterials, count: 50 },
  ],
  [Buildings.ShippingContainer]: [
    { stuff: Materials.BasicMaterials, count: 100 },
  ],
};

const SHIPPABLE_RECIPE_COUNTS: Record<string, number> = {
  [Buildings.LearyAA70Bolas]: 2,
  [Buildings.DAE5bZeal]: 2,
};

/** Wiki-verified facility upgrade install costs (upgrade materials only). */
const FACILITY_UPGRADE_COSTS: Record<
  string,
  { material: string; count: number }
> = {
  [FacilityUpgrades.MaterialsFactoryAssemblyBay]: {
    material: Materials.BasicMaterials,
    count: 50,
  },
  [FacilityUpgrades.MaterialsFactoryForge]: {
    material: Materials.ConstructionMaterials,
    count: 200,
  },
  [FacilityUpgrades.MaterialsFactoryMetalPress]: {
    material: Materials.ConstructionMaterials,
    count: 25,
  },
  [FacilityUpgrades.MaterialsFactorySmelter]: {
    material: Materials.ConstructionMaterials,
    count: 25,
  },
  [FacilityUpgrades.DieselPowerPlantPetrol]: {
    material: Materials.ConstructionMaterials,
    count: 100,
  },
  [FacilityUpgrades.DieselPowerPlantCoal]: {
    material: Materials.ConstructionMaterials,
    count: 100,
  },
  [FacilityUpgrades.MetalworksFactoryRecycler]: {
    material: Materials.ConstructionMaterials,
    count: 150,
  },
  [FacilityUpgrades.MetalworksFactoryBlastFurnace]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 200,
  },
  [FacilityUpgrades.MetalworksFactoryEngineeringStation]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 150,
  },
  [FacilityUpgrades.CoalRefineryCokeFurnace]: {
    material: Materials.ConstructionMaterials,
    count: 200,
  },
  [FacilityUpgrades.CoalRefineryCoalLiquefier]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 20,
  },
  [FacilityUpgrades.CoalRefineryAdvancedCoalLiquefier]: {
    material: Materials.SteelConstructionMaterials,
    count: 40,
  },
  [FacilityUpgrades.OilRefineryReformer]: {
    material: Materials.ConstructionMaterials,
    count: 200,
  },
  [FacilityUpgrades.OilRefineryCrackingUnit]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 20,
  },
  [FacilityUpgrades.OilRefineryPetrochemicalPlant]: {
    material: Materials.SteelConstructionMaterials,
    count: 25,
  },
  [FacilityUpgrades.PowerStationSulfuricReactor]: {
    material: Materials.SteelConstructionMaterials,
    count: 25,
  },
  [FacilityUpgrades.AmmunitionFactoryTripodFactory]: {
    material: Materials.ConstructionMaterials,
    count: 50,
  },
  [FacilityUpgrades.AmmunitionFactoryRocketBatteryWorkshop]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 35,
  },
  [FacilityUpgrades.AmmunitionFactoryLargeShellFactory]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 175,
  },
  [FacilityUpgrades.InfantryKitFactorySpecialIssueFirearms]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 35,
  },
  [FacilityUpgrades.InfantryKitFactorySmallArmsWorkshop]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 175,
  },
  [FacilityUpgrades.InfantryKitFactoryHeavyMunitionsFoundry]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 250,
  },
  [FacilityUpgrades.SmallAssemblyStationMotorPool]: {
    material: Materials.ConstructionMaterials,
    count: 200,
  },
  [FacilityUpgrades.SmallAssemblyStationBatteryLine]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 65,
  },
  [FacilityUpgrades.SmallAssemblyStationFieldStation]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 25,
  },
  [FacilityUpgrades.SmallAssemblyStationTankFactory]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 200,
  },
  [FacilityUpgrades.SmallAssemblyStationWeaponsPlatform]: {
    material: Materials.SteelConstructionMaterials,
    count: 20,
  },
  [FacilityUpgrades.SmallAssemblyStationNavalWorks]: {
    material: Materials.RareAlloys,
    count: 10,
  },
  [FacilityUpgrades.SmallAssemblyStationAdvancedStructureManufactory]: {
    material: Materials.RareAlloys,
    count: 35,
  },
  [FacilityUpgrades.LargeAssemblyStationAircraftAssembly]: {
    material: Materials.ThermalShielding,
    count: 5,
  },
  [FacilityUpgrades.LargeAssemblyStationTrainAssembly]: {
    material: Materials.SteelConstructionMaterials,
    count: 150,
  },
  [FacilityUpgrades.LargeAssemblyStationHeavyTankAssembly]: {
    material: Materials.SteelConstructionMaterials,
    count: 150,
  },
  [FacilityUpgrades.AircraftMaintenanceFactoryStrategicHangar]: {
    material: Materials.RareAlloys,
    count: 15,
  },
  [FacilityUpgrades.OilWellElectric]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 25,
  },
  [FacilityUpgrades.OilWellFracker]: {
    material: Materials.SteelConstructionMaterials,
    count: 25,
  },
  [FacilityUpgrades.WaterPumpPiped]: {
    material: Materials.ConstructionMaterials,
    count: 150,
  },
  [FacilityUpgrades.StationaryHarvesterCoalExcavator]: {
    material: Materials.SteelConstructionMaterials,
    count: 10,
  },
  [FacilityUpgrades.StationaryHarvesterComponentsExcavator]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 75,
  },
  [FacilityUpgrades.StationaryHarvesterSalvageExcavator]: {
    material: Materials.SteelConstructionMaterials,
    count: 10,
  },
  [FacilityUpgrades.StationaryHarvesterSulfurExcavator]: {
    material: Materials.SteelConstructionMaterials,
    count: 20,
  },
};

describe("Buildings", () => {
  describe("Recipe availability", () => {
    test("all production buildings have recipes defined", () => {
      // 14 player-built + 8 world rebuilds
      expect(PLAYER_PRODUCTION_BUILDINGS).toHaveLength(22);

      PLAYER_PRODUCTION_BUILDINGS.forEach((building) => {
        expect(RecipiesByStuff.has(building)).toBe(true);
        const recipes = RecipiesByStuff.get(building);
        expect(recipes).toBeDefined();
        expect(recipes!.length).toBe(1);
        expect(productionBuildingRecipes.has(building)).toBe(true);
        expect(buildingRecipes.has(building)).toBe(true);
      });
    });

    test("world production sites use rebuild cost of 400 Basic Materials", () => {
      const worldSites = [
        Buildings.Garage,
        Buildings.Factory,
        Buildings.Refinery,
        Buildings.MassProductionFactory,
        Buildings.ConstructionYard,
        Buildings.Shipyard,
        Buildings.EngineeringCenter,
        Buildings.AircraftHangar,
      ];

      worldSites.forEach((building) => {
        const recipe = RecipiesByStuff.get(building)![0];
        expect(recipe.required).toEqual([
          { stuff: Materials.BasicMaterials, count: 400 },
        ]);
      });
    });

    test("all defence buildings have recipes defined", () => {
      expect(DEFENCE_BUILDINGS).toHaveLength(16);

      DEFENCE_BUILDINGS.forEach((building) => {
        expect(RecipiesByStuff.has(building)).toBe(true);
        const recipes = RecipiesByStuff.get(building);
        expect(recipes).toBeDefined();
        expect(recipes!.length).toBe(1);
        expect(defenceBuildingRecipes.has(building)).toBe(true);
        expect(buildingRecipes.has(building)).toBe(true);
      });
    });

    test("skips Barbed Wire structure to avoid material name collision", () => {
      expect(Object.values(DefenceBuildings)).not.toContain("Barbed Wire");
      expect(Materials.BarbedWire).toBe("Barbed Wire");
    });

    test("all hard defence buildings have flat standalone recipes", () => {
      expect(HARD_DEFENCE_BUILDINGS).toHaveLength(18);

      HARD_DEFENCE_BUILDINGS.forEach((building) => {
        expect(RecipiesByStuff.has(building)).toBe(true);
        const recipes = RecipiesByStuff.get(building);
        expect(recipes).toBeDefined();
        expect(recipes!.length).toBe(1);
        expect(hardDefenceBuildingRecipes.has(building)).toBe(true);
        expect(buildingRecipes.has(building)).toBe(true);
        // Flat only: no lower-tier structure as a recipe input
        expect(
          recipes![0].required.every(
            (req) => !HARD_DEFENCE_BUILDINGS.includes(req.stuff)
          )
        ).toBe(true);
      });
    });

    test("all player resource harvesters have recipes defined", () => {
      expect(RESOURCE_HARVESTER_BUILDINGS).toHaveLength(6);

      RESOURCE_HARVESTER_BUILDINGS.forEach((building) => {
        expect(RecipiesByStuff.has(building)).toBe(true);
        const recipes = RecipiesByStuff.get(building);
        expect(recipes).toBeDefined();
        expect(recipes!.length).toBe(1);
        expect(resourceHarvesterBuildingRecipes.has(building)).toBe(true);
        expect(buildingRecipes.has(building)).toBe(true);
      });
    });

    test("all shippable buildings have recipes defined", () => {
      expect(SHIPPABLE_BUILDINGS).toHaveLength(18);

      SHIPPABLE_BUILDINGS.forEach((building) => {
        expect(RecipiesByStuff.has(building)).toBe(true);
        const recipes = RecipiesByStuff.get(building);
        expect(recipes).toBeDefined();
        const expectedCount = SHIPPABLE_RECIPE_COUNTS[building] ?? 1;
        expect(recipes!.length).toBe(expectedCount);
        expect(shippableBuildingRecipes.has(building)).toBe(true);
        expect(buildingRecipes.has(building)).toBe(true);
      });
    });

    test("shippable Construction Yard crafts expose productionSite", () => {
      const yardCrafts = [
        Buildings.LearySnareTrap20,
        Buildings.ConcreteMixer,
        Buildings.ShippingContainer,
      ];
      yardCrafts.forEach((building) => {
        expect(RecipiesByStuff.get(building)![0].productionSite).toBe(
          ProductionBuildings.ConstructionYard
        );
      });
    });

    test("advanced emplacements craft at Small Assembly Station", () => {
      const sasOnly = [
        Buildings.HuberStarbreaker945mm,
        Buildings.DAE2a1Ruptura,
        Buildings.DAE3b2HadesNet,
      ];
      sasOnly.forEach((building) => {
        const recipe = RecipiesByStuff.get(building)![0];
        expect(recipe.productionSite).toBe(
          ProductionBuildings.SmallAssemblyStation
        );
        expect(recipe.powerMw).toBe(2);
      });
    });

    test("all facility upgrades have recipes defined", () => {
      expect(FACILITY_UPGRADES).toHaveLength(40);

      FACILITY_UPGRADES.forEach((upgrade) => {
        expect(RecipiesByStuff.has(upgrade)).toBe(true);
        const recipes = RecipiesByStuff.get(upgrade);
        expect(recipes).toBeDefined();
        expect(recipes!.length).toBe(1);
        expect(facilityUpgradeRecipes.has(upgrade)).toBe(true);
        expect(buildingRecipes.has(upgrade)).toBe(true);
      });
    });

    test("facility upgrade names use wiki Parent [Upgrade] form", () => {
      expect(FacilityUpgrades.MaterialsFactoryForge).toBe(
        "Materials Factory [Forge]"
      );
      expect(FacilityUpgrades.StationaryHarvesterCoalExcavator).toBe(
        "Stationary Harvester (Coal) [Excavator]"
      );
    });
  });

  describe.each(PLAYER_PRODUCTION_BUILDINGS)(
    "%s (Production)",
    (buildingName) => {
      let recipes: IRecipe[];
      let recipeTree: RecipeTree;
      const cost = PRODUCTION_COSTS[buildingName];

      beforeEach(() => {
        recipes = RecipiesByStuff.get(buildingName)!;
        recipeTree = {
          stuff: buildingName,
          selectedRecipe: recipes[0],
          recipes,
          required: [],
        };
      });

      test("has correct construction recipe requirements", () => {
        expect(cost).toBeDefined();
        expect(recipes[0].required).toEqual([
          { stuff: cost.material, count: cost.count },
        ]);
        expect(recipes[0].produced).toEqual([
          { stuff: buildingName, count: 1 },
        ]);
      });

      test("calculates components for count 1 and 3", () => {
        expect(calculateComponents(recipeTree, 1).initial).toEqual([
          { stuff: cost.material, count: cost.count },
        ]);
        expect(calculateComponents(recipeTree, 3).initial).toEqual([
          { stuff: cost.material, count: cost.count * 3 },
        ]);
      });
    }
  );

  describe.each(DEFENCE_BUILDINGS)("%s (Defence)", (buildingName) => {
    let recipes: IRecipe[];
    let recipeTree: RecipeTree;
    const cost = DEFENCE_COSTS[buildingName];

    beforeEach(() => {
      recipes = RecipiesByStuff.get(buildingName)!;
      recipeTree = {
        stuff: buildingName,
        selectedRecipe: recipes[0],
        recipes,
        required: [],
      };
    });

    test("has correct construction recipe requirements", () => {
      expect(cost).toBeDefined();
      expect(recipes[0].required).toEqual([
        { stuff: cost.material, count: cost.count },
      ]);
      expect(recipes[0].produced).toEqual([{ stuff: buildingName, count: 1 }]);
    });

    test("calculates components for count 1 and 3", () => {
      expect(calculateComponents(recipeTree, 1).initial).toEqual([
        { stuff: cost.material, count: cost.count },
      ]);
      expect(calculateComponents(recipeTree, 3).initial).toEqual([
        { stuff: cost.material, count: cost.count * 3 },
      ]);
    });
  });

  describe.each(HARD_DEFENCE_BUILDINGS)("%s (Hard Defence)", (buildingName) => {
    let recipes: IRecipe[];
    let recipeTree: RecipeTree;
    const cost = HARD_DEFENCE_COSTS[buildingName];

    beforeEach(() => {
      recipes = RecipiesByStuff.get(buildingName)!;
      recipeTree = {
        stuff: buildingName,
        selectedRecipe: recipes[0],
        recipes,
        required: [],
      };
    });

    test("has correct construction recipe requirements", () => {
      expect(cost !== undefined).toBe(true);
      expect(recipes[0].produced).toEqual([{ stuff: buildingName, count: 1 }]);
      if (cost === null) {
        expect(recipes[0].required).toEqual([]);
      } else {
        expect(recipes[0].required).toEqual([
          { stuff: cost.material, count: cost.count },
        ]);
      }
    });

    test("calculates components for count 1 and 3", () => {
      if (cost === null) {
        expect(calculateComponents(recipeTree, 1).initial).toEqual([]);
        expect(calculateComponents(recipeTree, 3).initial).toEqual([]);
      } else {
        expect(calculateComponents(recipeTree, 1).initial).toEqual([
          { stuff: cost.material, count: cost.count },
        ]);
        expect(calculateComponents(recipeTree, 3).initial).toEqual([
          { stuff: cost.material, count: cost.count * 3 },
        ]);
      }
    });
  });

  describe.each(RESOURCE_HARVESTER_BUILDINGS)(
    "%s (Resource Harvester)",
    (buildingName) => {
      let recipes: IRecipe[];
      let recipeTree: RecipeTree;
      const cost = HARVESTER_COSTS[buildingName];

      beforeEach(() => {
        recipes = RecipiesByStuff.get(buildingName)!;
        recipeTree = {
          stuff: buildingName,
          selectedRecipe: recipes[0],
          recipes,
          required: [],
        };
      });

      test("has correct construction recipe requirements", () => {
        expect(cost).toBeDefined();
        expect(recipes[0].required).toEqual([
          { stuff: cost.material, count: cost.count },
        ]);
        expect(recipes[0].produced).toEqual([
          { stuff: buildingName, count: 1 },
        ]);
      });

      test("calculates components for count 1 and 3", () => {
        expect(calculateComponents(recipeTree, 1).initial).toEqual([
          { stuff: cost.material, count: cost.count },
        ]);
        expect(calculateComponents(recipeTree, 3).initial).toEqual([
          { stuff: cost.material, count: cost.count * 3 },
        ]);
      });
    }
  );

  describe.each(SHIPPABLE_BUILDINGS)("%s (Shippable)", (buildingName) => {
    let recipes: IRecipe[];
    let recipeTree: RecipeTree;
    const cost = SHIPPABLE_PRIMARY_COSTS[buildingName];

    beforeEach(() => {
      recipes = RecipiesByStuff.get(buildingName)!;
      recipeTree = {
        stuff: buildingName,
        selectedRecipe: recipes[0],
        recipes,
        required: [],
      };
    });

    test("has correct primary craft recipe requirements", () => {
      expect(cost).toBeDefined();
      expect(recipes[0].required).toEqual([...cost]);
      expect(recipes[0].produced).toEqual([{ stuff: buildingName, count: 1 }]);
    });

    test("calculates components for count 1 and 3", () => {
      expect(calculateComponents(recipeTree, 1).initial).toEqual([...cost]);
      expect(calculateComponents(recipeTree, 3).initial).toEqual(
        cost.map((req) => ({ stuff: req.stuff, count: req.count * 3 }))
      );
    });
  });

  describe.each(FACILITY_UPGRADES)("%s (Facility Upgrade)", (upgradeName) => {
    let recipes: IRecipe[];
    let recipeTree: RecipeTree;
    const cost = FACILITY_UPGRADE_COSTS[upgradeName];

    beforeEach(() => {
      recipes = RecipiesByStuff.get(upgradeName)!;
      recipeTree = {
        stuff: upgradeName,
        selectedRecipe: recipes[0],
        recipes,
        required: [],
      };
    });

    test("has correct upgrade recipe requirements", () => {
      expect(cost).toBeDefined();
      expect(recipes[0].required).toEqual([
        { stuff: cost.material, count: cost.count },
      ]);
      expect(recipes[0].produced).toEqual([{ stuff: upgradeName, count: 1 }]);
    });

    test("calculates components for count 1 and 3", () => {
      expect(calculateComponents(recipeTree, 1).initial).toEqual([
        { stuff: cost.material, count: cost.count },
      ]);
      expect(calculateComponents(recipeTree, 3).initial).toEqual([
        { stuff: cost.material, count: cost.count * 3 },
      ]);
    });
  });

  describe("facility upgrade report smoke", () => {
    test("Materials Factory [Forge] count folds through adjustReport", () => {
      const recipes = RecipiesByStuff.get(
        FacilityUpgrades.MaterialsFactoryForge
      )!;
      const recipeTree: RecipeTree = {
        stuff: FacilityUpgrades.MaterialsFactoryForge,
        selectedRecipe: recipes[0],
        recipes,
        required: [],
      };

      const unadjusted = adjustReport([{ count: 2, recipeTree }], []);
      expect(unadjusted.initial).toEqual([
        { stuff: Materials.ConstructionMaterials, count: 400 },
      ]);

      const adjusted = adjustReport(
        [{ count: 2, recipeTree }],
        [{ stuffName: Materials.ConstructionMaterials, count: 50 }]
      );
      expect(adjusted.initial).toEqual([
        { stuff: Materials.ConstructionMaterials, count: 350 },
      ]);
    });
  });
});
