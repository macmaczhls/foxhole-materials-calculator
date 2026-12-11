import { ProductionBuildings } from "./buildings/production";
import { ResourceHarvesterBuildings } from "./buildings/resourceHarvesters";

/**
 * Named production sites for recipe `productionSite` metadata.
 * Prefer these over string literals so labels stay aligned with building Stuff.
 */
export const ProductionSites = {
  Garage: ProductionBuildings.Garage,
  MassProductionFactory: ProductionBuildings.MassProductionFactory,
  SmallAssemblyStation: ProductionBuildings.SmallAssemblyStation,
  LargeAssemblyStation: ProductionBuildings.LargeAssemblyStation,
  DryDock: ProductionBuildings.DryDock,
  Shipyard: ProductionBuildings.Shipyard,
  AircraftHangar: ProductionBuildings.AircraftHangar,
  MaterialsFactory: ProductionBuildings.MaterialsFactory,
  MetalworksFactory: ProductionBuildings.MetalworksFactory,
  CoalRefinery: ProductionBuildings.CoalRefinery,
  OilRefinery: ProductionBuildings.OilRefinery,
  AmmunitionFactory: ProductionBuildings.AmmunitionFactory,
  Refinery: ProductionBuildings.Refinery,
  OilWell: ResourceHarvesterBuildings.OilWell,
  /**
   * Craft site for some field weapons; not yet registered as building Stuff
   * (bunker / hard-defence catalog slices).
   */
  FieldBunker: "Field Bunker",
} as const;

export type ProductionSite =
  (typeof ProductionSites)[keyof typeof ProductionSites];
