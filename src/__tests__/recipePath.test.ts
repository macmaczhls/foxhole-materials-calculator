import {
  extraOutputCount,
  formatCollapsedRecipeSummary,
  formatMpfCrateLabel,
  isRootTreePath,
  mpfCrateCount,
  producedCountFor,
} from "@/lib/recipePath";
import { Materials, type IRecipe } from "@/lib/models";
import { ProductionSites } from "@/lib/productionSites";
import { Vehicles } from "@/lib/vehicles";
import { RecipiesByStuff } from "@/lib/recipes";

const garage: IRecipe = {
  id: 1,
  required: [{ stuff: Materials.BasicMaterials, count: 100 }],
  produced: [{ stuff: Vehicles.R1Hauler, count: 1 }],
  productionSite: ProductionSites.Garage,
};

const mpfNine: IRecipe = {
  id: 2,
  required: [{ stuff: Materials.BasicMaterials, count: 720 }],
  produced: [{ stuff: Vehicles.R1Hauler, count: 9 }],
  productionSite: ProductionSites.MassProductionFactory,
};

describe("recipePath", () => {
  it("counts produced units of the crafted stuff", () => {
    expect(producedCountFor(mpfNine, Vehicles.R1Hauler)).toBe(9);
    expect(producedCountFor(mpfNine, Materials.BasicMaterials)).toBe(0);
  });

  it("reports leftover batch output against the needed count", () => {
    expect(extraOutputCount(mpfNine, Vehicles.R1Hauler, 1)).toBe(8);
    expect(extraOutputCount(mpfNine, Vehicles.R1Hauler, 9)).toBe(0);
    expect(extraOutputCount(mpfNine, Vehicles.R1Hauler, 10)).toBe(8);
    expect(extraOutputCount(garage, Vehicles.R1Hauler, 1)).toBe(0);
    expect(extraOutputCount(mpfNine, Vehicles.R1Hauler, 0)).toBe(0);
  });

  it("derives MPF crate counts from sibling batch sizes", () => {
    const recipes = RecipiesByStuff.get(Vehicles.R1Hauler)!;
    const mpfRecipes = recipes.filter(
      (recipe) =>
        recipe.productionSite === ProductionSites.MassProductionFactory
    );

    expect(mpfCrateCount(recipes[0], recipes, Vehicles.R1Hauler)).toBeNull();
    expect(mpfCrateCount(mpfRecipes[0], recipes, Vehicles.R1Hauler)).toBe(3);
    expect(mpfCrateCount(mpfRecipes[1], recipes, Vehicles.R1Hauler)).toBe(4);
    expect(mpfCrateCount(mpfRecipes[2], recipes, Vehicles.R1Hauler)).toBe(5);
  });

  it("formats crate labels and collapsed nest summaries", () => {
    expect(formatMpfCrateLabel(1)).toBe("1 crate");
    expect(formatMpfCrateLabel(3)).toBe("3 crates");
    expect(formatCollapsedRecipeSummary(garage)).toBe(
      "100 Basic Materials → 1 R-1 Hauler at Garage"
    );
    expect(
      formatCollapsedRecipeSummary({
        id: 3,
        required: [],
        produced: [{ stuff: "Salvage", count: 1 }],
      })
    ).toBe("Gathering → 1 Salvage");
  });

  it("treats a single-segment tree path as the root craft choice", () => {
    expect(isRootTreePath([Vehicles.R1Hauler])).toBe(true);
    expect(isRootTreePath([Vehicles.R1Hauler, Materials.BasicMaterials])).toBe(
      false
    );
  });
});
