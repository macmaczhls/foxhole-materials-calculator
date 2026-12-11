/**
 * Building registry entries for production facilities.
 * Includes player-built facilities and fixed-map world sites (rebuild cost).
 */
import { IRecipe, Liquids, Materials, RawResources } from "../domain";
import { createRecipe } from "../recipes/base";
import { BuildingCategoryPack } from "./pack";

export enum ProductionBuildings {
  // Player-built facilities
  MaterialsFactory = "Materials Factory",
  DieselPowerPlant = "Diesel Power Plant",
  MetalworksFactory = "Metalworks Factory",
  SmallAssemblyStation = "Small Assembly Station",
  CoalRefinery = "Coal Refinery",
  OilRefinery = "Oil Refinery",
  InfantryKitFactory = "Infantry Kit Factory",
  AmmunitionFactory = "Ammunition Factory",
  PowerStation = "Power Station",
  AircraftMaintenanceFactory = "Aircraft Maintenance Factory",
  FieldModificationCenter = "Field Modification Center",
  LargeAssemblyStation = "Large Assembly Station",
  DryDock = "Dry Dock",
  A0E9RocketPlatform = "A0E-9 Rocket Platform",
  // World structures — fixed map sites; recipes are rebuild costs
  Garage = "Garage",
  Factory = "Factory",
  Refinery = "Refinery",
  MassProductionFactory = "Mass Production Factory",
  ConstructionYard = "Construction Yard",
  Shipyard = "Shipyard",
  EngineeringCenter = "Engineering Center",
  AircraftHangar = "Aircraft Hangar",
}

/** Icon map entries for production buildings. */
export const productionBuildingsIcons: ReadonlyArray<
  readonly [string, string]
> = [
  [ProductionBuildings.MaterialsFactory, "MetalworksFactoryBase"],
  [ProductionBuildings.DieselPowerPlant, "DiesePowerPlanetBaseIcon"],
  [ProductionBuildings.MetalworksFactory, "FacilityRefinery2Icon"],
  [ProductionBuildings.SmallAssemblyStation, "AssemblyStationIcon"],
  [ProductionBuildings.CoalRefinery, "FacilitiesCoolRefineryBaseIcon"],
  [ProductionBuildings.OilRefinery, "OilRefineryBaseIcon"],
  [ProductionBuildings.InfantryKitFactory, "FacilitySmallArmsFactoryIcon"],
  [ProductionBuildings.AmmunitionFactory, "AmmoFactoryBaseIcon"],
  [ProductionBuildings.PowerStation, "FacilityPowerOilIcon"],
  [ProductionBuildings.AircraftMaintenanceFactory, "FacilityFactoryAircraftIcon"],
  [ProductionBuildings.FieldModificationCenter, "FacilityModificationCenterIcon"],
  [ProductionBuildings.LargeAssemblyStation, "LargeAssemblyStationIcon"],
  [ProductionBuildings.DryDock, "DryDockItemIcon"],
  [ProductionBuildings.A0E9RocketPlatform, "RocketSiteIcon"],
  [ProductionBuildings.Garage, "Garage2022"],
  [ProductionBuildings.Factory, "FactorySquared"],
  [ProductionBuildings.Refinery, "RefinerySquared"],
  // Cargo image is .jpg; use map icon PNG that IconService can load
  [ProductionBuildings.MassProductionFactory, "MapIconMassProductionFactory"],
  [ProductionBuildings.ConstructionYard, "MapIconConstructionYard"],
  [ProductionBuildings.Shipyard, "Img_Shipyard_Squared"],
  [ProductionBuildings.EngineeringCenter, "Engineering_Center_Screenshot_Squared"],
  [ProductionBuildings.AircraftHangar, "AircraftFactoryIcon"],
];

function constructionRecipe(
  building: ProductionBuildings,
  material: Materials,
  count: number
): IRecipe[] {
  return [
    createRecipe(
      [{ stuff: material, count }],
      [{ stuff: building, count: 1 }]
    ),
  ];
}

export const productionBuildingRecipes = new Map<string, IRecipe[]>([
  // Construction Vehicle: 200 x Basic Materials → 1 x Materials Factory
  [
    ProductionBuildings.MaterialsFactory,
    constructionRecipe(
      ProductionBuildings.MaterialsFactory,
      Materials.BasicMaterials,
      200
    ),
  ],
  // Construction + generator fuel lines (wiki Facility Power production)
  [
    ProductionBuildings.DieselPowerPlant,
    [
      ...constructionRecipe(
        ProductionBuildings.DieselPowerPlant,
        Materials.BasicMaterials,
        150
      ),
      // Diesel Power Plant: 25L Diesel → 5 MW
      createRecipe(
        [{ stuff: Liquids.Diesel, count: 25 }],
        [{ stuff: ProductionBuildings.DieselPowerPlant, count: 1 }],
        { outputPowerMw: 5 }
      ),
      // Diesel Power Plant [Petrol Power Plant]: 50L Petrol → 12 MW
      createRecipe(
        [{ stuff: Liquids.Petrol, count: 50 }],
        [{ stuff: ProductionBuildings.DieselPowerPlant, count: 1 }],
        { outputPowerMw: 12 }
      ),
      // Diesel Power Plant [Coal Power Plant]: 60 x Coal → 5 MW
      createRecipe(
        [{ stuff: RawResources.Coal, count: 60 }],
        [{ stuff: ProductionBuildings.DieselPowerPlant, count: 1 }],
        { outputPowerMw: 5 }
      ),
    ],
  ],
  // Construction Vehicle: 125 x Construction Materials → 1 x Metalworks Factory
  [
    ProductionBuildings.MetalworksFactory,
    constructionRecipe(
      ProductionBuildings.MetalworksFactory,
      Materials.ConstructionMaterials,
      125
    ),
  ],
  // Construction Vehicle: 75 x Construction Materials → 1 x Small Assembly Station
  [
    ProductionBuildings.SmallAssemblyStation,
    constructionRecipe(
      ProductionBuildings.SmallAssemblyStation,
      Materials.ConstructionMaterials,
      75
    ),
  ],
  // Construction Vehicle: 50 x Construction Materials → 1 x Coal Refinery
  [
    ProductionBuildings.CoalRefinery,
    constructionRecipe(
      ProductionBuildings.CoalRefinery,
      Materials.ConstructionMaterials,
      50
    ),
  ],
  // Construction Vehicle: 50 x Construction Materials → 1 x Oil Refinery
  [
    ProductionBuildings.OilRefinery,
    constructionRecipe(
      ProductionBuildings.OilRefinery,
      Materials.ConstructionMaterials,
      50
    ),
  ],
  // Construction Vehicle: 250 x Construction Materials → 1 x Infantry Kit Factory
  [
    ProductionBuildings.InfantryKitFactory,
    constructionRecipe(
      ProductionBuildings.InfantryKitFactory,
      Materials.ConstructionMaterials,
      250
    ),
  ],
  // Construction Vehicle: 25 x Processed Construction Materials → 1 x Ammunition Factory
  [
    ProductionBuildings.AmmunitionFactory,
    constructionRecipe(
      ProductionBuildings.AmmunitionFactory,
      Materials.ProcessedConstructionMaterials,
      25
    ),
  ],
  // Construction + generator fuel lines (wiki Facility Power production)
  [
    ProductionBuildings.PowerStation,
    [
      ...constructionRecipe(
        ProductionBuildings.PowerStation,
        Materials.ProcessedConstructionMaterials,
        25
      ),
      // Power Station: 30 x Coal + 1L Water → 10 MW
      createRecipe(
        [
          { stuff: RawResources.Coal, count: 30 },
          { stuff: Liquids.Water, count: 1 },
        ],
        [{ stuff: ProductionBuildings.PowerStation, count: 1 }],
        { outputPowerMw: 10 }
      ),
      // Power Station: 50L Oil → 10 MW
      createRecipe(
        [{ stuff: Liquids.Oil, count: 50 }],
        [{ stuff: ProductionBuildings.PowerStation, count: 1 }],
        { outputPowerMw: 10 }
      ),
      // Power Station [Sulfuric Reactor]: 30 x Coke + 1L Water → 16 MW + 5 Sulfur
      createRecipe(
        [
          { stuff: RawResources.Coke, count: 30 },
          { stuff: Liquids.Water, count: 1 },
        ],
        [
          { stuff: ProductionBuildings.PowerStation, count: 1 },
          { stuff: RawResources.Sulfur, count: 5 },
        ],
        { outputPowerMw: 16 }
      ),
      // Power Station [Sulfuric Reactor]: 50L Heavy Oil → 16 MW + 5 Sulfur
      createRecipe(
        [{ stuff: Liquids.HeavyOil, count: 50 }],
        [
          { stuff: ProductionBuildings.PowerStation, count: 1 },
          { stuff: RawResources.Sulfur, count: 5 },
        ],
        { outputPowerMw: 16 }
      ),
    ],
  ],
  // Construction Vehicle: 250 x Processed Construction Materials → 1 x Aircraft Maintenance Factory
  [
    ProductionBuildings.AircraftMaintenanceFactory,
    constructionRecipe(
      ProductionBuildings.AircraftMaintenanceFactory,
      Materials.ProcessedConstructionMaterials,
      250
    ),
  ],
  // Construction Vehicle: 150 x Processed Construction Materials → 1 x Field Modification Center
  [
    ProductionBuildings.FieldModificationCenter,
    constructionRecipe(
      ProductionBuildings.FieldModificationCenter,
      Materials.ProcessedConstructionMaterials,
      150
    ),
  ],
  // Construction Vehicle: 250 x Processed Construction Materials → 1 x Large Assembly Station
  [
    ProductionBuildings.LargeAssemblyStation,
    constructionRecipe(
      ProductionBuildings.LargeAssemblyStation,
      Materials.ProcessedConstructionMaterials,
      250
    ),
  ],
  // Construction Vehicle: 35 x Rare Alloys → 1 x Dry Dock
  [
    ProductionBuildings.DryDock,
    constructionRecipe(
      ProductionBuildings.DryDock,
      Materials.RareAlloys,
      35
    ),
  ],
  // Construction Vehicle: 100 x Rare Alloys → 1 x A0E-9 Rocket Platform
  [
    ProductionBuildings.A0E9RocketPlatform,
    constructionRecipe(
      ProductionBuildings.A0E9RocketPlatform,
      Materials.RareAlloys,
      100
    ),
  ],
  // World structure rebuild: Construction Vehicle: 400 x Basic Materials → 1 x Garage
  [
    ProductionBuildings.Garage,
    constructionRecipe(
      ProductionBuildings.Garage,
      Materials.BasicMaterials,
      400
    ),
  ],
  // World structure rebuild: Construction Vehicle: 400 x Basic Materials → 1 x Factory
  [
    ProductionBuildings.Factory,
    constructionRecipe(
      ProductionBuildings.Factory,
      Materials.BasicMaterials,
      400
    ),
  ],
  // World structure rebuild: Construction Vehicle: 400 x Basic Materials → 1 x Refinery
  [
    ProductionBuildings.Refinery,
    constructionRecipe(
      ProductionBuildings.Refinery,
      Materials.BasicMaterials,
      400
    ),
  ],
  // World structure rebuild: Construction Vehicle: 400 x Basic Materials → 1 x Mass Production Factory
  [
    ProductionBuildings.MassProductionFactory,
    constructionRecipe(
      ProductionBuildings.MassProductionFactory,
      Materials.BasicMaterials,
      400
    ),
  ],
  // World structure rebuild: Construction Vehicle: 400 x Basic Materials → 1 x Construction Yard
  [
    ProductionBuildings.ConstructionYard,
    constructionRecipe(
      ProductionBuildings.ConstructionYard,
      Materials.BasicMaterials,
      400
    ),
  ],
  // World structure rebuild: Hammer: 400 x Basic Materials → 1 x Shipyard
  [
    ProductionBuildings.Shipyard,
    constructionRecipe(
      ProductionBuildings.Shipyard,
      Materials.BasicMaterials,
      400
    ),
  ],
  // World structure rebuild: Construction Vehicle: 400 x Basic Materials → 1 x Engineering Center
  [
    ProductionBuildings.EngineeringCenter,
    constructionRecipe(
      ProductionBuildings.EngineeringCenter,
      Materials.BasicMaterials,
      400
    ),
  ],
  // World structure rebuild: Construction Vehicle: 400 x Basic Materials → 1 x Aircraft Hangar
  [
    ProductionBuildings.AircraftHangar,
    constructionRecipe(
      ProductionBuildings.AircraftHangar,
      Materials.BasicMaterials,
      400
    ),
  ],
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
