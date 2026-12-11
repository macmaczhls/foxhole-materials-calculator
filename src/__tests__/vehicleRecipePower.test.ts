/**
 * Vehicle / naval / train craft powerMw by production site (wiki Cargo InputPower).
 * Garage / MPF / Shipyard / Aircraft Hangar: omit power (usually 0 on wiki).
 */
import { Vehicles } from "../lib/models";
import { vehicleRecipes } from "../lib/recipes/vehicles";
import { ProductionSites } from "../lib/productionSites";

/** Wiki-aligned facility draw for powered vehicle craft sites. */
const POWER_BY_SITE: Record<string, number> = {
  [ProductionSites.LargeAssemblyStation]: 8,
  [ProductionSites.DryDock]: 10,
  [ProductionSites.SmallAssemblyStation]: 2,
};

const UNPOWERED_SITES = new Set<string>([
  ProductionSites.Garage,
  ProductionSites.MassProductionFactory,
  ProductionSites.Shipyard,
  ProductionSites.AircraftHangar,
]);

describe("vehicle recipe facility power", () => {
  test("every vehicle recipe with a powered site has the wiki MW draw", () => {
    let powered = 0;
    for (const recipes of vehicleRecipes.values()) {
      for (const recipe of recipes) {
        const site = recipe.productionSite;
        if (!site || !(site in POWER_BY_SITE)) continue;
        expect(recipe.powerMw).toBe(POWER_BY_SITE[site]);
        powered += 1;
      }
    }
    expect(powered).toBeGreaterThan(0);
  });

  test("Garage / MPF / Shipyard / Hangar crafts omit powerMw", () => {
    for (const recipes of vehicleRecipes.values()) {
      for (const recipe of recipes) {
        const site = recipe.productionSite;
        if (!site || !UNPOWERED_SITES.has(site)) continue;
        expect(recipe.powerMw).toBeUndefined();
      }
    }
  });

  test("spot-checks: LAS / Dry Dock / Small Assembly / Garage", () => {
    const las = vehicleRecipes.get(Vehicles.FloodMkI)![0];
    expect(las.productionSite).toBe(ProductionSites.LargeAssemblyStation);
    expect(las.powerMw).toBe(8);

    const dryDock = vehicleRecipes.get(Vehicles.BMSBluefin)![0];
    expect(dryDock.productionSite).toBe(ProductionSites.DryDock);
    expect(dryDock.powerMw).toBe(10);

    const small = vehicleRecipes.get(Vehicles.H8Kranesca)![0];
    expect(small.productionSite).toBe(ProductionSites.SmallAssemblyStation);
    expect(small.powerMw).toBe(2);

    const garage = vehicleRecipes.get(Vehicles.R1Hauler)!.find(
      (r) => r.productionSite === ProductionSites.Garage
    )!;
    expect(garage.powerMw).toBeUndefined();
  });

  test("transport aircraft LAS crafts draw 8 MW", () => {
    for (const name of [Vehicles.RinnspeirMkIZealot, Vehicles.V5bPegasus]) {
      const recipe = vehicleRecipes.get(name)![0];
      expect(recipe.productionSite).toBe(ProductionSites.LargeAssemblyStation);
      expect(recipe.powerMw).toBe(8);
    }
  });
});
