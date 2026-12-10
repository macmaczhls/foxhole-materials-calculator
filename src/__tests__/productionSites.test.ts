import { ProductionBuildings } from "../lib/buildings";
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
  });

  test("Field Bunker remains a label-only site until catalogued", () => {
    expect(ProductionSites.FieldBunker).toBe("Field Bunker");
  });
});
