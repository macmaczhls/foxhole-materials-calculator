import {
  ProductionBuildings,
  ResourceHarvesterBuildings,
} from "../lib/buildings";
import { ProductionSites } from "../lib/productionSites";

describe("ProductionSites", () => {
  test("catalogued sites reuse ProductionBuildings display names", () => {
    expect(ProductionSites.Garage).toBe(ProductionBuildings.Garage);
    expect(ProductionSites.MassProductionFactory).toBe(
      ProductionBuildings.MassProductionFactory
    );
    expect(ProductionSites.AircraftHangar).toBe(
      ProductionBuildings.AircraftHangar
    );
    expect(ProductionSites.SmallAssemblyStation).toBe(
      ProductionBuildings.SmallAssemblyStation
    );
    expect(ProductionSites.LargeAssemblyStation).toBe(
      ProductionBuildings.LargeAssemblyStation
    );
    expect(ProductionSites.DryDock).toBe(ProductionBuildings.DryDock);
    expect(ProductionSites.Shipyard).toBe(ProductionBuildings.Shipyard);
    expect(ProductionSites.MaterialsFactory).toBe(
      ProductionBuildings.MaterialsFactory
    );
    expect(ProductionSites.MetalworksFactory).toBe(
      ProductionBuildings.MetalworksFactory
    );
    expect(ProductionSites.CoalRefinery).toBe(ProductionBuildings.CoalRefinery);
    expect(ProductionSites.OilRefinery).toBe(ProductionBuildings.OilRefinery);
    expect(ProductionSites.AmmunitionFactory).toBe(
      ProductionBuildings.AmmunitionFactory
    );
    expect(ProductionSites.Refinery).toBe(ProductionBuildings.Refinery);
    expect(ProductionSites.OilWell).toBe(ResourceHarvesterBuildings.OilWell);
  });

  test("Field Bunker remains a label-only site until catalogued", () => {
    expect(ProductionSites.FieldBunker).toBe("Field Bunker");
  });
});

