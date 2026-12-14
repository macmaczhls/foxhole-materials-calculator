import { Materials, type IRecipe, type RecipeTree } from "../lib/models";
import { ProductionBuildings } from "../lib/buildings/production";
import {
  GENERATOR_DEFAULT_OUTPUT_MW,
  collectPowerSupply,
} from "../lib/services/collectPowerSupply";
import { createRecipe } from "../lib/recipes/base";
import { Liquids } from "../lib/domain";

function tree(
  stuff: string,
  selectedRecipe: IRecipe,
  recipes: IRecipe[] = [selectedRecipe]
): RecipeTree {
  return { stuff, selectedRecipe, recipes, required: [] };
}

describe("GENERATOR_DEFAULT_OUTPUT_MW", () => {
  test("rates base wiki outputs for Diesel Power Plant and Power Station", () => {
    expect(
      GENERATOR_DEFAULT_OUTPUT_MW[ProductionBuildings.DieselPowerPlant]
    ).toBe(5);
    expect(GENERATOR_DEFAULT_OUTPUT_MW[ProductionBuildings.PowerStation]).toBe(
      10
    );
  });
});

describe("collectPowerSupply", () => {
  test("returns 0 when there are no generator rows", () => {
    expect(collectPowerSupply([])).toBe(0);

    const materials = createRecipe(
      [{ stuff: "Salvage", count: 10 }],
      [{ stuff: Materials.ConstructionMaterials, count: 1 }]
    );
    expect(
      collectPowerSupply([
        {
          count: 5,
          recipeTree: tree(Materials.ConstructionMaterials, materials),
        },
      ])
    ).toBe(0);
  });

  test("uses rated MW for desired generator construction rows", () => {
    const construction = createRecipe(
      [{ stuff: Materials.BasicMaterials, count: 150 }],
      [{ stuff: ProductionBuildings.DieselPowerPlant, count: 1 }]
    );
    expect(
      collectPowerSupply([
        {
          count: 2,
          recipeTree: tree(ProductionBuildings.DieselPowerPlant, construction),
        },
      ])
    ).toBe(10);
  });

  test("ignores outputPowerMw on a mis-tagged recipe for a generator building", () => {
    const fakeFuelCraft = createRecipe(
      [{ stuff: Liquids.Petrol, count: 50 }],
      [{ stuff: ProductionBuildings.DieselPowerPlant, count: 1 }],
      { outputPowerMw: 12 }
    );
    expect(
      collectPowerSupply([
        {
          count: 1,
          recipeTree: tree(ProductionBuildings.DieselPowerPlant, fakeFuelCraft),
        },
      ])
    ).toBe(5);
  });

  test("sums multiple generator types by rated output", () => {
    const diesel = createRecipe(
      [{ stuff: Materials.BasicMaterials, count: 150 }],
      [{ stuff: ProductionBuildings.DieselPowerPlant, count: 1 }]
    );
    const station = createRecipe(
      [{ stuff: Materials.ProcessedConstructionMaterials, count: 25 }],
      [{ stuff: ProductionBuildings.PowerStation, count: 1 }]
    );

    expect(
      collectPowerSupply([
        {
          count: 1,
          recipeTree: tree(ProductionBuildings.DieselPowerPlant, diesel),
        },
        {
          count: 2,
          recipeTree: tree(ProductionBuildings.PowerStation, station),
        },
      ])
    ).toBe(25);
  });

  test("ignores zero-count and missing trees", () => {
    const construction = createRecipe(
      [{ stuff: Materials.BasicMaterials, count: 150 }],
      [{ stuff: ProductionBuildings.DieselPowerPlant, count: 1 }]
    );
    expect(
      collectPowerSupply([
        {
          count: 0,
          recipeTree: tree(ProductionBuildings.DieselPowerPlant, construction),
        },
        { count: 3 },
      ])
    ).toBe(0);
  });
});
