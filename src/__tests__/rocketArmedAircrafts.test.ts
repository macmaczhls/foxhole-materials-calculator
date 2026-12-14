/**
 * Tests for Rocket-Armed Aircraft
 */
import { Materials, RecipeTree, IRecipe, Vehicles } from "../lib/models";
import { calculateComponents } from "../lib/services/calculateComponents";
import { RecipiesByStuff } from "../lib/recipes";
import { rocketArmedAircraftRecipes } from "../lib/vehicles/aircrafts/rocketArmedAircrafts";

describe("Rocket-Armed Aircraft", () => {
  describe("Recipe availability", () => {
    test("all rocket-armed aircraft have recipes defined", () => {
      const aircraftVehicles = [Vehicles.TulkaS2Wyvern];

      aircraftVehicles.forEach((vehicle) => {
        expect(RecipiesByStuff.has(vehicle)).toBe(true);
        const recipes = RecipiesByStuff.get(vehicle);
        expect(recipes).toBeDefined();
        expect(recipes!.length).toBeGreaterThan(0);
      });
    });

    test("all rocket-armed aircraft recipes have valid requirements", () => {
      const aircraftVehicles = [Vehicles.TulkaS2Wyvern];

      aircraftVehicles.forEach((vehicle) => {
        const recipes = RecipiesByStuff.get(vehicle)!;
        recipes.forEach((recipe) => {
          expect(recipe.required.length).toBeGreaterThan(0);
          expect(recipe.required[0].count).toBeGreaterThan(0);
          expect(recipe.required[0].stuff).toBeDefined();
        });
      });
    });

    test("rocket-armed aircraft are in the recipe map", () => {
      expect(rocketArmedAircraftRecipes.has(Vehicles.TulkaS2Wyvern)).toBe(true);
      expect(rocketArmedAircraftRecipes.size).toBe(1);
    });
  });

  describe("Tulka S2 Wyvern (Warden Rocket-Armed Aircraft)", () => {
    let wyvernRecipes: IRecipe[];
    let wyvernRecipeTree: RecipeTree;

    beforeEach(() => {
      wyvernRecipes = RecipiesByStuff.get(Vehicles.TulkaS2Wyvern)!;
      wyvernRecipeTree = {
        stuff: Vehicles.TulkaS2Wyvern,
        selectedRecipe: wyvernRecipes[0],
        recipes: wyvernRecipes,
        required: [],
      };
    });

    test("has correct large assembly station recipe requirements", () => {
      const recipe = wyvernRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.ProcessedConstructionMaterials, count: 25 },
        { stuff: Materials.AssemblyMaterialsI, count: 85 },
        { stuff: Materials.AssemblyMaterialsII, count: 135 },
        { stuff: Materials.AssemblyMaterialsIII, count: 30 },
        { stuff: Materials.RareAlloys, count: 4 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.TulkaS2Wyvern, count: 1 },
      ]);
    });

    test("has only one recipe (no mass production)", () => {
      expect(wyvernRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(wyvernRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.ProcessedConstructionMaterials, count: 25 },
        { stuff: Materials.AssemblyMaterialsI, count: 85 },
        { stuff: Materials.AssemblyMaterialsII, count: 135 },
        { stuff: Materials.AssemblyMaterialsIII, count: 30 },
        { stuff: Materials.RareAlloys, count: 4 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(wyvernRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.ProcessedConstructionMaterials, count: 75 },
        { stuff: Materials.AssemblyMaterialsI, count: 255 },
        { stuff: Materials.AssemblyMaterialsII, count: 405 },
        { stuff: Materials.AssemblyMaterialsIII, count: 90 },
        { stuff: Materials.RareAlloys, count: 12 },
      ]);
    });
  });

  describe("Recipe calculation integration", () => {
    test("all rocket-armed aircraft can be calculated without errors", () => {
      const aircraftVehicles = [Vehicles.TulkaS2Wyvern];

      aircraftVehicles.forEach((vehicle) => {
        const recipes = RecipiesByStuff.get(vehicle)!;
        const recipeTree: RecipeTree = {
          stuff: vehicle,
          selectedRecipe: recipes[0],
          recipes: recipes,
          required: [],
        };

        expect(() => calculateComponents(recipeTree, 1)).not.toThrow();
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
      });
    });
  });
});
