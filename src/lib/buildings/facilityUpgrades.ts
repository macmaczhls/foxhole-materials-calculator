/**
 * Optional facility upgrade modules as countable Stuff (buildings plan slice 8).
 * Costs are upgrade-install materials only (base facility counted separately).
 * Display names follow wiki Production/Table style: "Facility [Upgrade]".
 */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { BuildingCategoryPack } from "./pack";

export enum FacilityUpgrades {
  // Materials Factory
  MaterialsFactoryAssemblyBay = "Materials Factory [Assembly Bay]",
  MaterialsFactoryForge = "Materials Factory [Forge]",
  MaterialsFactoryMetalPress = "Materials Factory [Metal Press]",
  MaterialsFactorySmelter = "Materials Factory [Smelter]",
  // Diesel Power Plant
  DieselPowerPlantPetrol = "Diesel Power Plant [Petrol Power Plant]",
  DieselPowerPlantCoal = "Diesel Power Plant [Coal Power Plant]",
  // Metalworks Factory
  MetalworksFactoryRecycler = "Metalworks Factory [Recycler]",
  MetalworksFactoryBlastFurnace = "Metalworks Factory [Blast Furnace]",
  MetalworksFactoryEngineeringStation = "Metalworks Factory [Engineering Station]",
  // Coal Refinery
  CoalRefineryCokeFurnace = "Coal Refinery [Coke Furnace]",
  CoalRefineryCoalLiquefier = "Coal Refinery [Coal Liquefier]",
  CoalRefineryAdvancedCoalLiquefier = "Coal Refinery [Advanced Coal Liquefier]",
  // Oil Refinery
  OilRefineryReformer = "Oil Refinery [Reformer]",
  OilRefineryCrackingUnit = "Oil Refinery [Cracking Unit]",
  OilRefineryPetrochemicalPlant = "Oil Refinery [Petrochemical Plant]",
  // Power Station
  PowerStationSulfuricReactor = "Power Station [Sulfuric Reactor]",
  // Ammunition Factory
  AmmunitionFactoryTripodFactory = "Ammunition Factory [Tripod Factory]",
  AmmunitionFactoryRocketBatteryWorkshop = "Ammunition Factory [Rocket Battery Workshop]",
  AmmunitionFactoryLargeShellFactory = "Ammunition Factory [Large Shell Factory]",
  // Infantry Kit Factory
  InfantryKitFactorySpecialIssueFirearms = "Infantry Kit Factory [Special-Issue Firearms Assembly]",
  InfantryKitFactorySmallArmsWorkshop = "Infantry Kit Factory [Small Arms Workshop]",
  InfantryKitFactoryHeavyMunitionsFoundry = "Infantry Kit Factory [Heavy Munitions Foundry]",
  // Small Assembly Station
  SmallAssemblyStationMotorPool = "Small Assembly Station [Motor Pool]",
  SmallAssemblyStationBatteryLine = "Small Assembly Station [Battery Line]",
  SmallAssemblyStationFieldStation = "Small Assembly Station [Field Station]",
  SmallAssemblyStationTankFactory = "Small Assembly Station [Tank Factory]",
  SmallAssemblyStationWeaponsPlatform = "Small Assembly Station [Weapons Platform]",
  SmallAssemblyStationNavalWorks = "Small Assembly Station [Naval Works]",
  SmallAssemblyStationAdvancedStructureManufactory = "Small Assembly Station [Advanced Structure Manufactory]",
  // Large Assembly Station
  LargeAssemblyStationAircraftAssembly = "Large Assembly Station [Aircraft Assembly]",
  LargeAssemblyStationTrainAssembly = "Large Assembly Station [Train Assembly]",
  LargeAssemblyStationHeavyTankAssembly = "Large Assembly Station [Heavy Tank Assembly]",
  // Aircraft Maintenance Factory
  AircraftMaintenanceFactoryStrategicHangar = "Aircraft Maintenance Factory [Strategic Maintenance Hangar]",
  // Resource harvester upgrades
  OilWellElectric = "Oil Well [Electric Oil Well]",
  OilWellFracker = "Oil Well [Fracker]",
  WaterPumpPiped = "Water Pump [Piped Water Pump]",
  StationaryHarvesterCoalExcavator = "Stationary Harvester (Coal) [Excavator]",
  StationaryHarvesterComponentsExcavator = "Stationary Harvester (Components) [Excavator]",
  StationaryHarvesterSalvageExcavator = "Stationary Harvester (Salvage) [Excavator]",
  StationaryHarvesterSulfurExcavator = "Stationary Harvester (Sulfur) [Excavator]",
}

/** Icon map entries for facility upgrades (wiki File: basenames). */
export const facilityUpgradeIcons: ReadonlyArray<readonly [string, string]> = [
  [FacilityUpgrades.MaterialsFactoryAssemblyBay, "FacilityRecyclerIcon"],
  [FacilityUpgrades.MaterialsFactoryForge, "FacilityForgeIcon"],
  [FacilityUpgrades.MaterialsFactoryMetalPress, "FacilityMetalPressIcon"],
  [FacilityUpgrades.MaterialsFactorySmelter, "FacilitySmelterIcon"],
  [FacilityUpgrades.DieselPowerPlantPetrol, "DiesePowerPlanetPetrolIcon"],
  [FacilityUpgrades.DieselPowerPlantCoal, "FacilityPowerDieselCoalIcon"],
  [FacilityUpgrades.MetalworksFactoryRecycler, "FacilityRefinery2RecyclerIcon"],
  [FacilityUpgrades.MetalworksFactoryBlastFurnace, "FacilityBlastFurnaceIcon"],
  [
    FacilityUpgrades.MetalworksFactoryEngineeringStation,
    "FacilityEngineeringStationIcon",
  ],
  [
    FacilityUpgrades.CoalRefineryCokeFurnace,
    "FacilitiesCoolRefineryCokeFurnaceIcon",
  ],
  [FacilityUpgrades.CoalRefineryCoalLiquefier, "FacilityCoalLiquefierIcon"],
  [
    FacilityUpgrades.CoalRefineryAdvancedCoalLiquefier,
    "FacilityAdvancedCoalLiquefierIcon",
  ],
  [FacilityUpgrades.OilRefineryReformer, "OilRefineryMod3Icon"],
  [FacilityUpgrades.OilRefineryCrackingUnit, "OilRefineryMod2Icon"],
  [
    FacilityUpgrades.OilRefineryPetrochemicalPlant,
    "OilRefineryPetrochemicalPlanetIcon",
  ],
  [FacilityUpgrades.PowerStationSulfuricReactor, "FacilityPowerOilReactorIcon"],
  [
    FacilityUpgrades.AmmunitionFactoryTripodFactory,
    "FacilityFactoryAmmoTripod",
  ],
  [
    FacilityUpgrades.AmmunitionFactoryRocketBatteryWorkshop,
    "AmmoFactoryRocketFacilityModIcon",
  ],
  [
    FacilityUpgrades.AmmunitionFactoryLargeShellFactory,
    "AmmoFactoryLargeShellFactoryModIcon",
  ],
  [
    FacilityUpgrades.InfantryKitFactorySpecialIssueFirearms,
    "FacilitySmallArmsFactoryAssaultWeaponsIcon",
  ],
  [
    FacilityUpgrades.InfantryKitFactorySmallArmsWorkshop,
    "FacilitySmallArmsFactoryAmmunitionIcon",
  ],
  [
    FacilityUpgrades.InfantryKitFactoryHeavyMunitionsFoundry,
    "FacilitySmallArmsFactoryHeavyAmmoIcon",
  ],
  [FacilityUpgrades.SmallAssemblyStationMotorPool, "MotorPoolAssemblyIcon"],
  [FacilityUpgrades.SmallAssemblyStationBatteryLine, "ArtilleryFactoryIcon"],
  [
    FacilityUpgrades.SmallAssemblyStationFieldStation,
    "LightVehicleAssemblyIcon",
  ],
  [FacilityUpgrades.SmallAssemblyStationTankFactory, "TankAssemblyIcon"],
  [
    FacilityUpgrades.SmallAssemblyStationWeaponsPlatform,
    "WeaponPlatfromAssemblyIcon",
  ],
  [
    FacilityUpgrades.SmallAssemblyStationNavalWorks,
    "FacilityVehicleFactory1ShipAssemblyIcon",
  ],
  [
    FacilityUpgrades.SmallAssemblyStationAdvancedStructureManufactory,
    "FacilityVehicleFactory1RocketAssemblyIcon",
  ],
  [
    FacilityUpgrades.LargeAssemblyStationAircraftAssembly,
    "VehicleAssemblyStation02AircraftIcon",
  ],
  [FacilityUpgrades.LargeAssemblyStationTrainAssembly, "TrainAssemblyStation"],
  [
    FacilityUpgrades.LargeAssemblyStationHeavyTankAssembly,
    "HeavyTankAssemblyStation",
  ],
  [
    FacilityUpgrades.AircraftMaintenanceFactoryStrategicHangar,
    "FacilityFactoryAircraftStrategicIcon",
  ],
  [FacilityUpgrades.OilWellElectric, "FacilityElectricOilWellIcon"],
  [FacilityUpgrades.OilWellFracker, "FacilityFrackerIcon"],
  [FacilityUpgrades.WaterPumpPiped, "FacilityElectricWaterPumpIcon"],
  [FacilityUpgrades.StationaryHarvesterCoalExcavator, "FacilityExcavatorIcon"],
  [
    FacilityUpgrades.StationaryHarvesterComponentsExcavator,
    "FacilityExcavatorIcon",
  ],
  [
    FacilityUpgrades.StationaryHarvesterSalvageExcavator,
    "FacilityExcavatorIcon",
  ],
  [
    FacilityUpgrades.StationaryHarvesterSulfurExcavator,
    "FacilityExcavatorIcon",
  ],
];

function upgradeRecipe(
  upgrade: FacilityUpgrades,
  material: Materials,
  count: number
): IRecipe[] {
  return [
    createRecipe([{ stuff: material, count }], [{ stuff: upgrade, count: 1 }]),
  ];
}

export const facilityUpgradeRecipes = new Map<string, IRecipe[]>([
  // Materials Factory — wiki Materials_Factory upgrades table
  [
    FacilityUpgrades.MaterialsFactoryAssemblyBay,
    upgradeRecipe(
      FacilityUpgrades.MaterialsFactoryAssemblyBay,
      Materials.BasicMaterials,
      50
    ),
  ],
  [
    FacilityUpgrades.MaterialsFactoryForge,
    upgradeRecipe(
      FacilityUpgrades.MaterialsFactoryForge,
      Materials.ConstructionMaterials,
      200
    ),
  ],
  [
    FacilityUpgrades.MaterialsFactoryMetalPress,
    upgradeRecipe(
      FacilityUpgrades.MaterialsFactoryMetalPress,
      Materials.ConstructionMaterials,
      25
    ),
  ],
  [
    FacilityUpgrades.MaterialsFactorySmelter,
    upgradeRecipe(
      FacilityUpgrades.MaterialsFactorySmelter,
      Materials.ConstructionMaterials,
      25
    ),
  ],
  // Diesel Power Plant
  [
    FacilityUpgrades.DieselPowerPlantPetrol,
    upgradeRecipe(
      FacilityUpgrades.DieselPowerPlantPetrol,
      Materials.ConstructionMaterials,
      100
    ),
  ],
  [
    FacilityUpgrades.DieselPowerPlantCoal,
    upgradeRecipe(
      FacilityUpgrades.DieselPowerPlantCoal,
      Materials.ConstructionMaterials,
      100
    ),
  ],
  // Metalworks Factory
  [
    FacilityUpgrades.MetalworksFactoryRecycler,
    upgradeRecipe(
      FacilityUpgrades.MetalworksFactoryRecycler,
      Materials.ConstructionMaterials,
      150
    ),
  ],
  [
    FacilityUpgrades.MetalworksFactoryBlastFurnace,
    upgradeRecipe(
      FacilityUpgrades.MetalworksFactoryBlastFurnace,
      Materials.ProcessedConstructionMaterials,
      200
    ),
  ],
  [
    FacilityUpgrades.MetalworksFactoryEngineeringStation,
    upgradeRecipe(
      FacilityUpgrades.MetalworksFactoryEngineeringStation,
      Materials.ProcessedConstructionMaterials,
      150
    ),
  ],
  // Coal Refinery
  [
    FacilityUpgrades.CoalRefineryCokeFurnace,
    upgradeRecipe(
      FacilityUpgrades.CoalRefineryCokeFurnace,
      Materials.ConstructionMaterials,
      200
    ),
  ],
  [
    FacilityUpgrades.CoalRefineryCoalLiquefier,
    upgradeRecipe(
      FacilityUpgrades.CoalRefineryCoalLiquefier,
      Materials.ProcessedConstructionMaterials,
      20
    ),
  ],
  [
    FacilityUpgrades.CoalRefineryAdvancedCoalLiquefier,
    upgradeRecipe(
      FacilityUpgrades.CoalRefineryAdvancedCoalLiquefier,
      Materials.SteelConstructionMaterials,
      40
    ),
  ],
  // Oil Refinery
  [
    FacilityUpgrades.OilRefineryReformer,
    upgradeRecipe(
      FacilityUpgrades.OilRefineryReformer,
      Materials.ConstructionMaterials,
      200
    ),
  ],
  [
    FacilityUpgrades.OilRefineryCrackingUnit,
    upgradeRecipe(
      FacilityUpgrades.OilRefineryCrackingUnit,
      Materials.ProcessedConstructionMaterials,
      20
    ),
  ],
  [
    FacilityUpgrades.OilRefineryPetrochemicalPlant,
    upgradeRecipe(
      FacilityUpgrades.OilRefineryPetrochemicalPlant,
      Materials.SteelConstructionMaterials,
      25
    ),
  ],
  // Power Station
  [
    FacilityUpgrades.PowerStationSulfuricReactor,
    upgradeRecipe(
      FacilityUpgrades.PowerStationSulfuricReactor,
      Materials.SteelConstructionMaterials,
      25
    ),
  ],
  // Ammunition Factory
  [
    FacilityUpgrades.AmmunitionFactoryTripodFactory,
    upgradeRecipe(
      FacilityUpgrades.AmmunitionFactoryTripodFactory,
      Materials.ConstructionMaterials,
      50
    ),
  ],
  [
    FacilityUpgrades.AmmunitionFactoryRocketBatteryWorkshop,
    upgradeRecipe(
      FacilityUpgrades.AmmunitionFactoryRocketBatteryWorkshop,
      Materials.ProcessedConstructionMaterials,
      35
    ),
  ],
  [
    FacilityUpgrades.AmmunitionFactoryLargeShellFactory,
    upgradeRecipe(
      FacilityUpgrades.AmmunitionFactoryLargeShellFactory,
      Materials.ProcessedConstructionMaterials,
      175
    ),
  ],
  // Infantry Kit Factory
  [
    FacilityUpgrades.InfantryKitFactorySpecialIssueFirearms,
    upgradeRecipe(
      FacilityUpgrades.InfantryKitFactorySpecialIssueFirearms,
      Materials.ProcessedConstructionMaterials,
      35
    ),
  ],
  [
    FacilityUpgrades.InfantryKitFactorySmallArmsWorkshop,
    upgradeRecipe(
      FacilityUpgrades.InfantryKitFactorySmallArmsWorkshop,
      Materials.ProcessedConstructionMaterials,
      175
    ),
  ],
  [
    FacilityUpgrades.InfantryKitFactoryHeavyMunitionsFoundry,
    upgradeRecipe(
      FacilityUpgrades.InfantryKitFactoryHeavyMunitionsFoundry,
      Materials.ProcessedConstructionMaterials,
      250
    ),
  ],
  // Small Assembly Station
  [
    FacilityUpgrades.SmallAssemblyStationMotorPool,
    upgradeRecipe(
      FacilityUpgrades.SmallAssemblyStationMotorPool,
      Materials.ConstructionMaterials,
      200
    ),
  ],
  [
    FacilityUpgrades.SmallAssemblyStationBatteryLine,
    upgradeRecipe(
      FacilityUpgrades.SmallAssemblyStationBatteryLine,
      Materials.ProcessedConstructionMaterials,
      65
    ),
  ],
  [
    FacilityUpgrades.SmallAssemblyStationFieldStation,
    upgradeRecipe(
      FacilityUpgrades.SmallAssemblyStationFieldStation,
      Materials.ProcessedConstructionMaterials,
      25
    ),
  ],
  [
    FacilityUpgrades.SmallAssemblyStationTankFactory,
    upgradeRecipe(
      FacilityUpgrades.SmallAssemblyStationTankFactory,
      Materials.ProcessedConstructionMaterials,
      200
    ),
  ],
  [
    FacilityUpgrades.SmallAssemblyStationWeaponsPlatform,
    upgradeRecipe(
      FacilityUpgrades.SmallAssemblyStationWeaponsPlatform,
      Materials.SteelConstructionMaterials,
      20
    ),
  ],
  [
    FacilityUpgrades.SmallAssemblyStationNavalWorks,
    upgradeRecipe(
      FacilityUpgrades.SmallAssemblyStationNavalWorks,
      Materials.RareAlloys,
      10
    ),
  ],
  [
    FacilityUpgrades.SmallAssemblyStationAdvancedStructureManufactory,
    upgradeRecipe(
      FacilityUpgrades.SmallAssemblyStationAdvancedStructureManufactory,
      Materials.RareAlloys,
      35
    ),
  ],
  // Large Assembly Station — Aircraft Assembly uses FacilityMaterials9 (Thermal Shielding)
  [
    FacilityUpgrades.LargeAssemblyStationAircraftAssembly,
    upgradeRecipe(
      FacilityUpgrades.LargeAssemblyStationAircraftAssembly,
      Materials.ThermalShielding,
      5
    ),
  ],
  [
    FacilityUpgrades.LargeAssemblyStationTrainAssembly,
    upgradeRecipe(
      FacilityUpgrades.LargeAssemblyStationTrainAssembly,
      Materials.SteelConstructionMaterials,
      150
    ),
  ],
  [
    FacilityUpgrades.LargeAssemblyStationHeavyTankAssembly,
    upgradeRecipe(
      FacilityUpgrades.LargeAssemblyStationHeavyTankAssembly,
      Materials.SteelConstructionMaterials,
      150
    ),
  ],
  // Aircraft Maintenance Factory
  [
    FacilityUpgrades.AircraftMaintenanceFactoryStrategicHangar,
    upgradeRecipe(
      FacilityUpgrades.AircraftMaintenanceFactoryStrategicHangar,
      Materials.RareAlloys,
      15
    ),
  ],
  // Oil Well / Water Pump / Stationary Harvesters
  [
    FacilityUpgrades.OilWellElectric,
    upgradeRecipe(
      FacilityUpgrades.OilWellElectric,
      Materials.ProcessedConstructionMaterials,
      25
    ),
  ],
  [
    FacilityUpgrades.OilWellFracker,
    upgradeRecipe(
      FacilityUpgrades.OilWellFracker,
      Materials.SteelConstructionMaterials,
      25
    ),
  ],
  [
    FacilityUpgrades.WaterPumpPiped,
    upgradeRecipe(
      FacilityUpgrades.WaterPumpPiped,
      Materials.ConstructionMaterials,
      150
    ),
  ],
  [
    FacilityUpgrades.StationaryHarvesterCoalExcavator,
    upgradeRecipe(
      FacilityUpgrades.StationaryHarvesterCoalExcavator,
      Materials.SteelConstructionMaterials,
      10
    ),
  ],
  [
    FacilityUpgrades.StationaryHarvesterComponentsExcavator,
    upgradeRecipe(
      FacilityUpgrades.StationaryHarvesterComponentsExcavator,
      Materials.ProcessedConstructionMaterials,
      75
    ),
  ],
  [
    FacilityUpgrades.StationaryHarvesterSalvageExcavator,
    upgradeRecipe(
      FacilityUpgrades.StationaryHarvesterSalvageExcavator,
      Materials.SteelConstructionMaterials,
      10
    ),
  ],
  [
    FacilityUpgrades.StationaryHarvesterSulfurExcavator,
    upgradeRecipe(
      FacilityUpgrades.StationaryHarvesterSulfurExcavator,
      Materials.SteelConstructionMaterials,
      20
    ),
  ],
]);

/** Wiki types owned by this category pack. */
export const facilityUpgradesWikiTypes = ["Facility Upgrade"] as const;

export const facilityUpgradesPack: BuildingCategoryPack = {
  id: "facilityUpgrades",
  names: FacilityUpgrades,
  icons: facilityUpgradeIcons,
  recipes: facilityUpgradeRecipes,
  wikiTypes: facilityUpgradesWikiTypes,
};
