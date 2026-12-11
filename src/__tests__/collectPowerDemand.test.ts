import { Materials, type IRecipe, type RecipeTree } from "../lib/models";
import {
  collectPowerDemand,
  sumSitePeakMw,
} from "../lib/services/collectPowerDemand";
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

describe("collectPowerDemand", () => {
  test("returns empty for missing trees and recipes without sites", () => {
    expect(collectPowerDemand([])).toEqual([]);
    expect(collectPowerDemand([undefined, null])).toEqual([]);

    const untitled = createRecipe(
      [{ stuff: Materials.BasicMaterials, count: 1 }],
      [{ stuff: Materials.ConstructionMaterials, count: 1 }],
      { powerMw: 2 }
    );
    expect(
      collectPowerDemand([tree(Materials.ConstructionMaterials, untitled)])
    ).toEqual([]);
  });

  test("lists sites with peak MW and takes max for the same site", () => {
    const garage = createRecipe(
      [{ stuff: Materials.BasicMaterials, count: 100 }],
      [{ stuff: "R-1 Hauler", count: 1 }],
      { productionSite: ProductionSites.Garage }
    );
    const materialsLow = createRecipe(
      [{ stuff: "Salvage", count: 10 }],
      [{ stuff: Materials.ConstructionMaterials, count: 1 }],
      { productionSite: ProductionSites.MaterialsFactory, powerMw: 2 }
    );
    const materialsHigh = createRecipe(
      [{ stuff: "Salvage", count: 15 }],
      [{ stuff: Materials.ConstructionMaterials, count: 3 }],
      { productionSite: ProductionSites.MaterialsFactory, powerMw: 4 }
    );

    const nested = tree("R-1 Hauler", garage, [
      tree(Materials.ConstructionMaterials, materialsLow),
    ]);
    const second = tree(Materials.ConstructionMaterials, materialsHigh);

    expect(collectPowerDemand([nested, second])).toEqual([
      { site: ProductionSites.Garage, peakMw: 0 },
      { site: ProductionSites.MaterialsFactory, peakMw: 4 },
    ]);
  });

  test("ignores powerMw when productionSite is missing", () => {
    const powered = createRecipe(
      [{ stuff: "Salvage", count: 10 }],
      [{ stuff: Materials.ConstructionMaterials, count: 1 }],
      { powerMw: 2 }
    );
    expect(
      collectPowerDemand([tree(Materials.ConstructionMaterials, powered)])
    ).toEqual([]);
  });
});

describe("sumSitePeakMw", () => {
  test("sums per-site peaks for the planned headline", () => {
    expect(sumSitePeakMw([])).toBe(0);
    expect(
      sumSitePeakMw([
        { peakMw: 0 },
        { peakMw: 2 },
        { peakMw: 8 },
      ])
    ).toBe(10);
  });
});

