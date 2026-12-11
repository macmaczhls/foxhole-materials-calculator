import { Materials } from "../lib/domain";
import { createRecipe } from "../lib/recipes/base";
import { ProductionSites } from "../lib/productionSites";

describe("createRecipe", () => {
  test("omits productionSite when options are absent", () => {
    const recipe = createRecipe(
      [{ stuff: Materials.BasicMaterials, count: 1 }],
      [{ stuff: Materials.ConstructionMaterials, count: 1 }]
    );
    expect(recipe.productionSite).toBeUndefined();
  });

  test("attaches productionSite from options", () => {
    const recipe = createRecipe(
      [{ stuff: Materials.BasicMaterials, count: 100 }],
      [{ stuff: "R-1 Hauler", count: 1 }],
      { productionSite: ProductionSites.Garage }
    );
    expect(recipe.productionSite).toBe(ProductionSites.Garage);
  });

  test("omits powerMw when options are absent", () => {
    const recipe = createRecipe(
      [{ stuff: Materials.BasicMaterials, count: 1 }],
      [{ stuff: Materials.ConstructionMaterials, count: 1 }]
    );
    expect(recipe.powerMw).toBeUndefined();
  });

  test("attaches powerMw from options", () => {
    const recipe = createRecipe(
      [{ stuff: "Salvage", count: 10 }],
      [{ stuff: Materials.ConstructionMaterials, count: 1 }],
      { productionSite: ProductionSites.MaterialsFactory, powerMw: 2 }
    );
    expect(recipe.productionSite).toBe(ProductionSites.MaterialsFactory);
    expect(recipe.powerMw).toBe(2);
  });
});

