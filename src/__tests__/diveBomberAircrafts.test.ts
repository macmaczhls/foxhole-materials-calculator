/**
 * Tests for Dive Bomber Aircraft
 */
import { Materials, RecipeTree, IRecipe, Vehicles } from "../lib/models";
import { calculateComponents } from "../lib/services/calculateComponents";
import { RecipiesByStuff } from "../lib/recipes";
import { diveBomberAircraftRecipes } from "../lib/vehicles/aircrafts/diveBomberAircrafts";

describe("Dive Bomber Aircraft", () => {
  describe("Recipe availability", () => {
    test("all dive bomber aircraft have recipes defined", () => {
      const aircraftVehicles = [Vehicles.Mergo4Myrmidon];

      aircraftVehicles.forEach((vehicle) => {
        expect(RecipiesByStuff.has(vehicle)).toBe(true);
        const recipes = RecipiesByStuff.get(vehicle);
        expect(recipes).toBeDefined();
        expect(recipes!.length).toBeGreaterThan(0);
      });
    });

    test("all dive bomber aircraft recipes have valid requirements", () => {
      const aircraftVehicles = [Vehicles.Mergo4Myrmidon];

      aircraftVehicles.forEach((vehicle) => {
        const recipes = RecipiesByStuff.get(vehicle)!;
        recipes.forEach((recipe) => {
          expect(recipe.required.length).toBeGreaterThan(0);
          expect(recipe.required[0].count).toBeGreaterThan(0);
          expect(recipe.required[0].stuff).toBeDefined();
        });
      });
    });

    test("dive bomber aircraft are in the recipe map", () => {
      expect(diveBomberAircraftRecipes.has(Vehicles.Mergo4Myrmidon)).toBe(true);
      expect(diveBomberAircraftRecipes.size).toBe(1);
    });
  });

  describe('Mergo-4 "Myrmidon" (Colonial Dive Bomber Aircraft)', () => {
    let myrmidonRecipes: IRecipe[];
    let myrmidonRecipeTree: RecipeTree;

    beforeEach(() => {
      myrmidonRecipes = RecipiesByStuff.get(Vehicles.Mergo4Myrmidon)!;
      myrmidonRecipeTree = {
        stuff: Vehicles.Mergo4Myrmidon,
        selectedRecipe: myrmidonRecipes[0],
        recipes: myrmidonRecipes,
        required: [],
      };
    });

    test("has correct large assembly station recipe requirements", () => {
      const recipe = myrmidonRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.ProcessedConstructionMaterials, count: 40 },
        { stuff: Materials.AssemblyMaterialsI, count: 85 },
        { stuff: Materials.AssemblyMaterialsII, count: 175 },
        { stuff: Materials.AssemblyMaterialsIII, count: 50 },
        { stuff: Materials.RareAlloys, count: 4 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.Mergo4Myrmidon, count: 1 },
      ]);
    });

    test("has only one recipe (no mass production)", () => {
      expect(myrmidonRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(myrmidonRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.ProcessedConstructionMaterials, count: 40 },
        { stuff: Materials.AssemblyMaterialsI, count: 85 },
        { stuff: Materials.AssemblyMaterialsII, count: 175 },
        { stuff: Materials.AssemblyMaterialsIII, count: 50 },
        { stuff: Materials.RareAlloys, count: 4 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(myrmidonRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.ProcessedConstructionMaterials, count: 120 },
        { stuff: Materials.AssemblyMaterialsI, count: 255 },
        { stuff: Materials.AssemblyMaterialsII, count: 525 },
        { stuff: Materials.AssemblyMaterialsIII, count: 150 },
        { stuff: Materials.RareAlloys, count: 12 },
      ]);
    });
  });

  describe("Recipe calculation integration", () => {
    test("all dive bomber aircraft can be calculated without errors", () => {
      const aircraftVehicles = [Vehicles.Mergo4Myrmidon];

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
