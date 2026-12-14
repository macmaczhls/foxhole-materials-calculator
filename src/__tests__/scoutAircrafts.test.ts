/**
 * Tests for Scout Aircraft
 */
import { Materials, RecipeTree, IRecipe, Vehicles } from "../lib/models";
import { calculateComponents } from "../lib/services/calculateComponents";
import { RecipiesByStuff } from "../lib/recipes";
import { scoutAircraftRecipes } from "../lib/vehicles/aircrafts/scoutAircrafts";
import { ProductionSites } from "../lib/productionSites";

describe("Scout Aircraft", () => {
  describe("Recipe availability", () => {
    test("all scout aircraft have recipes defined", () => {
      const aircraftVehicles = [
        Vehicles.A59VentiPerdix,
        Vehicles.LuminaryMkVIEmissary,
      ];

      aircraftVehicles.forEach((vehicle) => {
        expect(RecipiesByStuff.has(vehicle)).toBe(true);
        const recipes = RecipiesByStuff.get(vehicle);
        expect(recipes).toBeDefined();
        expect(recipes!.length).toBeGreaterThan(0);
      });
    });

    test("all scout aircraft recipes have valid requirements", () => {
      const aircraftVehicles = [
        Vehicles.A59VentiPerdix,
        Vehicles.LuminaryMkVIEmissary,
      ];

      aircraftVehicles.forEach((vehicle) => {
        const recipes = RecipiesByStuff.get(vehicle)!;
        recipes.forEach((recipe) => {
          expect(recipe.required.length).toBeGreaterThan(0);
          expect(recipe.required[0].count).toBeGreaterThan(0);
          expect(recipe.required[0].stuff).toBeDefined();
        });
      });
    });

    test("scout aircraft are in the recipe map", () => {
      expect(scoutAircraftRecipes.has(Vehicles.A59VentiPerdix)).toBe(true);
      expect(scoutAircraftRecipes.has(Vehicles.LuminaryMkVIEmissary)).toBe(
        true
      );
      expect(scoutAircraftRecipes.size).toBe(2);
    });
  });

  describe('A59 Venti "Perdix" (Colonial Scout Aircraft)', () => {
    let perdixRecipes: IRecipe[];
    let perdixRecipeTree: RecipeTree;

    beforeEach(() => {
      perdixRecipes = RecipiesByStuff.get(Vehicles.A59VentiPerdix)!;
      perdixRecipeTree = {
        stuff: Vehicles.A59VentiPerdix,
        selectedRecipe: perdixRecipes[0],
        recipes: perdixRecipes,
        required: [],
      };
    });

    test("has correct aircraft hangar recipe requirements", () => {
      const recipe = perdixRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.RefinedMaterials, count: 100 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.A59VentiPerdix, count: 1 },
      ]);
      expect(recipe.productionSite).toBe(ProductionSites.AircraftHangar);
      expect(recipe.powerMw).toBeUndefined();
    });

    test("has only one recipe (no mass production)", () => {
      expect(perdixRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(perdixRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 100 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(perdixRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 300 },
      ]);
    });
  });

  describe("Luminary Mk. VI Emissary (Warden Scout Aircraft)", () => {
    let emissaryRecipes: IRecipe[];
    let emissaryRecipeTree: RecipeTree;

    beforeEach(() => {
      emissaryRecipes = RecipiesByStuff.get(Vehicles.LuminaryMkVIEmissary)!;
      emissaryRecipeTree = {
        stuff: Vehicles.LuminaryMkVIEmissary,
        selectedRecipe: emissaryRecipes[0],
        recipes: emissaryRecipes,
        required: [],
      };
    });

    test("has correct aircraft hangar recipe requirements", () => {
      const recipe = emissaryRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.RefinedMaterials, count: 100 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.LuminaryMkVIEmissary, count: 1 },
      ]);
      expect(recipe.productionSite).toBe(ProductionSites.AircraftHangar);
      expect(recipe.powerMw).toBeUndefined();
    });

    test("has only one recipe (no mass production)", () => {
      expect(emissaryRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(emissaryRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 100 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(emissaryRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 300 },
      ]);
    });
  });

  describe("Recipe calculation integration", () => {
    test("all scout aircraft can be calculated without errors", () => {
      const aircraftVehicles = [
        Vehicles.A59VentiPerdix,
        Vehicles.LuminaryMkVIEmissary,
      ];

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
