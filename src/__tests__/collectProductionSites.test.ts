import { Materials, type IRecipe, type RecipeTree } from "../lib/models";
import { collectProductionSites } from "../lib/services/collectProductionSites";
import { createRecipe } from "../lib/recipes/base";
import { ProductionSites } from "../lib/productionSites";

function tree(
  stuff: string,
  selectedRecipe: IRecipe,
  required: RecipeTree[] = [],
  recipes: IRecipe[] = [selectedRecipe]
): RecipeTree {
  return { stuff, selectedRecipe, recipes, required };
}

describe("collectProductionSites", () => {
  test("returns empty for missing trees and recipes without sites", () => {
    expect(collectProductionSites([])).toEqual([]);
    expect(collectProductionSites([undefined, null])).toEqual([]);

    const untitled = createRecipe(
      [{ stuff: Materials.BasicMaterials, count: 1 }],
      [{ stuff: Materials.ConstructionMaterials, count: 1 }]
    );
    expect(
      collectProductionSites([tree(Materials.ConstructionMaterials, untitled)])
    ).toEqual([]);
  });

  test("collects unique sites depth-first in first-seen order", () => {
    const garage = createRecipe(
      [{ stuff: Materials.BasicMaterials, count: 100 }],
      [{ stuff: "R-1 Hauler", count: 1 }],
      { productionSite: ProductionSites.Garage }
    );
    const materialsFactory = createRecipe(
      [{ stuff: "Salvage", count: 10 }],
      [{ stuff: Materials.BasicMaterials, count: 1 }],
      { productionSite: ProductionSites.MaterialsFactory }
    );
    const mpf = createRecipe(
      [{ stuff: Materials.BasicMaterials, count: 720 }],
      [{ stuff: "R-1 Hauler", count: 9 }],
      { productionSite: ProductionSites.MassProductionFactory }
    );

    const nested = tree("R-1 Hauler", garage, [
      tree(Materials.BasicMaterials, materialsFactory),
    ]);
    const second = tree("R-1 Hauler", mpf, [
      tree(Materials.BasicMaterials, materialsFactory),
    ]);

    expect(collectProductionSites([nested, second])).toEqual([
      ProductionSites.Garage,
      ProductionSites.MaterialsFactory,
      ProductionSites.MassProductionFactory,
    ]);
  });
});
