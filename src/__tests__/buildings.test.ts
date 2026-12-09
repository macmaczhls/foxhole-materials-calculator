/**
 * Tests for building packs (production + defence vertical slice).
 */
import { Materials, RecipeTree, IRecipe, Buildings } from "../lib/models";
import { calculateComponents } from "../lib/services/calculateComponents";
import { RecipiesByStuff } from "../lib/recipes";
import {
  buildingRecipes,
  productionBuildingRecipes,
  defenceBuildingRecipes,
} from "../lib/buildings";

describe("Buildings", () => {
  describe("Recipe availability", () => {
    test("slice buildings have recipes defined", () => {
      const buildings = [
        Buildings.MaterialsFactory,
        Buildings.DieselPowerPlant,
        Buildings.WatchTower,
      ];

      buildings.forEach((building) => {
        expect(RecipiesByStuff.has(building)).toBe(true);
        const recipes = RecipiesByStuff.get(building);
        expect(recipes).toBeDefined();
        expect(recipes!.length).toBeGreaterThan(0);
      });
    });

    test("buildings are in the building recipes map", () => {
      expect(buildingRecipes.has(Buildings.MaterialsFactory)).toBe(true);
      expect(buildingRecipes.has(Buildings.DieselPowerPlant)).toBe(true);
      expect(buildingRecipes.has(Buildings.WatchTower)).toBe(true);
      expect(productionBuildingRecipes.has(Buildings.MaterialsFactory)).toBe(
        true
      );
      expect(defenceBuildingRecipes.has(Buildings.WatchTower)).toBe(true);
    });
  });

  describe("Materials Factory (Production)", () => {
    let recipes: IRecipe[];
    let recipeTree: RecipeTree;

    beforeEach(() => {
      recipes = RecipiesByStuff.get(Buildings.MaterialsFactory)!;
      recipeTree = {
        stuff: Buildings.MaterialsFactory,
        selectedRecipe: recipes[0],
        recipes,
        required: [],
      };
    });

    test("has correct construction recipe requirements", () => {
      expect(recipes[0].required).toEqual([
        { stuff: Materials.BasicMaterials, count: 200 },
      ]);
      expect(recipes[0].produced).toEqual([
        { stuff: Buildings.MaterialsFactory, count: 1 },
      ]);
    });

    test("has only construction recipe", () => {
      expect(recipes.length).toBe(1);
    });

    test("calculates components correctly for single and multiple units", () => {
      expect(calculateComponents(recipeTree, 1).initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 200 },
      ]);
      expect(calculateComponents(recipeTree, 3).initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 600 },
      ]);
    });
  });

  describe("Diesel Power Plant (Production)", () => {
    let recipes: IRecipe[];
    let recipeTree: RecipeTree;

    beforeEach(() => {
      recipes = RecipiesByStuff.get(Buildings.DieselPowerPlant)!;
      recipeTree = {
        stuff: Buildings.DieselPowerPlant,
        selectedRecipe: recipes[0],
        recipes,
        required: [],
      };
    });

    test("has correct construction recipe requirements", () => {
      expect(recipes[0].required).toEqual([
        { stuff: Materials.BasicMaterials, count: 150 },
      ]);
      expect(recipes[0].produced).toEqual([
        { stuff: Buildings.DieselPowerPlant, count: 1 },
      ]);
    });

    test("calculates components correctly for single and multiple units", () => {
      expect(calculateComponents(recipeTree, 1).initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 150 },
      ]);
      expect(calculateComponents(recipeTree, 2).initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 300 },
      ]);
    });
  });

  describe("Watch Tower (Automated Defense)", () => {
    let recipes: IRecipe[];
    let recipeTree: RecipeTree;

    beforeEach(() => {
      recipes = RecipiesByStuff.get(Buildings.WatchTower)!;
      recipeTree = {
        stuff: Buildings.WatchTower,
        selectedRecipe: recipes[0],
        recipes,
        required: [],
      };
    });

    test("has correct construction recipe requirements", () => {
      expect(recipes[0].required).toEqual([
        { stuff: Materials.BasicMaterials, count: 60 },
      ]);
      expect(recipes[0].produced).toEqual([
        { stuff: Buildings.WatchTower, count: 1 },
      ]);
    });

    test("calculates components correctly for single and multiple units", () => {
      expect(calculateComponents(recipeTree, 1).initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 60 },
      ]);
      expect(calculateComponents(recipeTree, 5).initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 300 },
      ]);
    });
  });
});
