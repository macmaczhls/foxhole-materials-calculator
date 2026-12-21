/**
 * Tests for Torpedo Bomber Aircraft
 */
import { Materials, RecipeTree, IRecipe, Vehicles } from "../lib/models";
import { calculateComponents } from "../lib/services/calculateComponents";
import { RecipiesByStuff } from "../lib/recipes";
import { torpedoBomberAircraftRecipes } from "../lib/vehicles/aircrafts/torpedoBomberAircrafts";

describe("Torpedo Bomber Aircraft", () => {
  describe("Recipe availability", () => {
    test("all torpedo bomber aircraft have recipes defined", () => {
      const aircraftVehicles = [
        Vehicles.M925AustringerManOWar,
        Vehicles.DaimonEO1Siren,
      ];

      aircraftVehicles.forEach((vehicle) => {
        expect(RecipiesByStuff.has(vehicle)).toBe(true);
        const recipes = RecipiesByStuff.get(vehicle);
        expect(recipes).toBeDefined();
        expect(recipes!.length).toBeGreaterThan(0);
      });
    });

    test("all torpedo bomber aircraft recipes have valid requirements", () => {
      const aircraftVehicles = [
        Vehicles.M925AustringerManOWar,
        Vehicles.DaimonEO1Siren,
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

    test("torpedo bomber aircraft are in the recipe map", () => {
      expect(
        torpedoBomberAircraftRecipes.has(Vehicles.M925AustringerManOWar)
      ).toBe(true);
      expect(torpedoBomberAircraftRecipes.has(Vehicles.DaimonEO1Siren)).toBe(
        true
      );
      expect(torpedoBomberAircraftRecipes.size).toBe(2);
    });
  });

  describe("M925 Austringer Man-O-War (Warden Torpedo Bomber Aircraft)", () => {
    let manOWarRecipes: IRecipe[];
    let manOWarRecipeTree: RecipeTree;

    beforeEach(() => {
      manOWarRecipes = RecipiesByStuff.get(Vehicles.M925AustringerManOWar)!;
      manOWarRecipeTree = {
        stuff: Vehicles.M925AustringerManOWar,
        selectedRecipe: manOWarRecipes[0],
        recipes: manOWarRecipes,
        required: [],
      };
    });

    test("has correct large assembly station recipe requirements", () => {
      const recipe = manOWarRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.ProcessedConstructionMaterials, count: 25 },
        { stuff: Materials.AssemblyMaterialsI, count: 85 },
        { stuff: Materials.AssemblyMaterialsII, count: 100 },
        { stuff: Materials.AssemblyMaterialsIII, count: 20 },
        { stuff: Materials.RareAlloys, count: 4 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.M925AustringerManOWar, count: 1 },
      ]);
    });

    test("has only one recipe (no mass production)", () => {
      expect(manOWarRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(manOWarRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.ProcessedConstructionMaterials, count: 25 },
        { stuff: Materials.AssemblyMaterialsI, count: 85 },
        { stuff: Materials.AssemblyMaterialsII, count: 100 },
        { stuff: Materials.AssemblyMaterialsIII, count: 20 },
        { stuff: Materials.RareAlloys, count: 4 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(manOWarRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.ProcessedConstructionMaterials, count: 75 },
        { stuff: Materials.AssemblyMaterialsI, count: 255 },
        { stuff: Materials.AssemblyMaterialsII, count: 300 },
        { stuff: Materials.AssemblyMaterialsIII, count: 60 },
        { stuff: Materials.RareAlloys, count: 12 },
      ]);
    });
  });

  describe('Daimon eO-1 "Siren" (Colonial Torpedo Bomber Aircraft)', () => {
    let sirenRecipes: IRecipe[];
    let sirenRecipeTree: RecipeTree;

    beforeEach(() => {
      sirenRecipes = RecipiesByStuff.get(Vehicles.DaimonEO1Siren)!;
      sirenRecipeTree = {
        stuff: Vehicles.DaimonEO1Siren,
        selectedRecipe: sirenRecipes[0],
        recipes: sirenRecipes,
        required: [],
      };
    });

    test("has correct large assembly station recipe requirements", () => {
      const recipe = sirenRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.ProcessedConstructionMaterials, count: 40 },
        { stuff: Materials.AssemblyMaterialsI, count: 85 },
        { stuff: Materials.AssemblyMaterialsII, count: 100 },
        { stuff: Materials.AssemblyMaterialsIII, count: 55 },
        { stuff: Materials.RareAlloys, count: 4 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.DaimonEO1Siren, count: 1 },
      ]);
    });

    test("has only one recipe (no mass production)", () => {
      expect(sirenRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(sirenRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.ProcessedConstructionMaterials, count: 40 },
        { stuff: Materials.AssemblyMaterialsI, count: 85 },
        { stuff: Materials.AssemblyMaterialsII, count: 100 },
        { stuff: Materials.AssemblyMaterialsIII, count: 55 },
        { stuff: Materials.RareAlloys, count: 4 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(sirenRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.ProcessedConstructionMaterials, count: 120 },
        { stuff: Materials.AssemblyMaterialsI, count: 255 },
        { stuff: Materials.AssemblyMaterialsII, count: 300 },
        { stuff: Materials.AssemblyMaterialsIII, count: 165 },
        { stuff: Materials.RareAlloys, count: 12 },
      ]);
    });
  });

  describe("Recipe calculation integration", () => {
    test("all torpedo bomber aircraft can be calculated without errors", () => {
      const aircraftVehicles = [
        Vehicles.M925AustringerManOWar,
        Vehicles.DaimonEO1Siren,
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
