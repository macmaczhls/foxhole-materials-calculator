/**
 * Generator fuel recipes and Diesel liquid (wiki Facility Power production).
 */
import { Liquids, RawResources } from "../lib/models";
import { RecipiesByStuff } from "../lib/recipes";
import { ProductionBuildings } from "../lib/buildings/production";
import { ProductionSites } from "../lib/productionSites";

describe("Diesel liquid", () => {
  test("refines Salvage at the Refinery into 100L cans", () => {
    const recipes = RecipiesByStuff.get(Liquids.Diesel);
    expect(recipes).toBeDefined();
    expect(recipes![0].required).toEqual([
      { stuff: RawResources.Salvage, count: 10 },
    ]);
    expect(recipes![0].produced).toEqual([
      { stuff: Liquids.Diesel, count: 100 },
    ]);
    expect(recipes![0].productionSite).toBe(ProductionSites.Refinery);
  });
});

describe("generator fuel recipes", () => {
  test("Diesel Power Plant fuel lines match wiki outputs", () => {
    const recipes = RecipiesByStuff.get(ProductionBuildings.DieselPowerPlant)!;
    const fuel = recipes.filter((r) => r.outputPowerMw != null);

    expect(fuel).toHaveLength(3);
    expect(fuel[0]).toMatchObject({
      required: [{ stuff: Liquids.Diesel, count: 25 }],
      outputPowerMw: 5,
    });
    expect(fuel[1]).toMatchObject({
      required: [{ stuff: Liquids.Petrol, count: 50 }],
      outputPowerMw: 12,
    });
    expect(fuel[2]).toMatchObject({
      required: [{ stuff: RawResources.Coal, count: 60 }],
      outputPowerMw: 5,
    });
  });

  test("Power Station fuel lines match wiki outputs and Sulfur byproducts", () => {
    const recipes = RecipiesByStuff.get(ProductionBuildings.PowerStation)!;
    const fuel = recipes.filter((r) => r.outputPowerMw != null);

    expect(fuel).toHaveLength(4);
    expect(fuel[0].required).toEqual([
      { stuff: RawResources.Coal, count: 30 },
      { stuff: Liquids.Water, count: 1 },
    ]);
    expect(fuel[0].outputPowerMw).toBe(10);

    expect(fuel[1]).toMatchObject({
      required: [{ stuff: Liquids.Oil, count: 50 }],
      outputPowerMw: 10,
    });

    expect(fuel[2].required).toEqual([
      { stuff: RawResources.Coke, count: 30 },
      { stuff: Liquids.Water, count: 1 },
    ]);
    expect(fuel[2].produced).toEqual([
      { stuff: ProductionBuildings.PowerStation, count: 1 },
      { stuff: RawResources.Sulfur, count: 5 },
    ]);
    expect(fuel[2].outputPowerMw).toBe(16);

    expect(fuel[3]).toMatchObject({
      required: [{ stuff: Liquids.HeavyOil, count: 50 }],
      outputPowerMw: 16,
    });
  });
});
