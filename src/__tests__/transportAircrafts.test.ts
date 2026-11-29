/**
 * Tests for Transport Aircraft
 */
import { Materials, RecipeTree, IRecipe, Vehicles } from "../lib/models";
import { calculateComponents } from "../lib/services/calculateComponents";
import { RecipiesByStuff } from "../lib/recipes";
import { transportAircraftRecipes } from "../lib/vehicles/aircrafts/transportAircrafts";

const transportAircraftVehicles = [
  Vehicles.RinnspeirMkIZealot,
  Vehicles.V5bPegasus,
] as const;

const expectedLasRequirements = [
  { stuff: Materials.SteelConstructionMaterials, count: 5 },
  { stuff: Materials.AssemblyMaterialsIII, count: 20 },
  { stuff: Materials.AssemblyMaterialsIV, count: 20 },
  { stuff: Materials.RareAlloys, count: 6 },
  { stuff: Materials.ThermalShielding, count: 10 },
];

describe("Transport Aircraft", () => {
  describe("Recipe availability", () => {
    test("all transport aircraft have recipes defined", () => {
      transportAircraftVehicles.forEach((vehicle) => {
        expect(RecipiesByStuff.has(vehicle)).toBe(true);
        const recipes = RecipiesByStuff.get(vehicle);
        expect(recipes).toBeDefined();
        expect(recipes!.length).toBeGreaterThan(0);
      });
    });

    test("all transport aircraft recipes have valid requirements", () => {
      transportAircraftVehicles.forEach((vehicle) => {
        const recipes = RecipiesByStuff.get(vehicle)!;
        recipes.forEach((recipe) => {
          expect(recipe.required.length).toBeGreaterThan(0);
          expect(recipe.required[0].count).toBeGreaterThan(0);
          expect(recipe.required[0].stuff).toBeDefined();
        });
      });
    });

    test("transport aircraft are in the recipe map", () => {
      expect(
        transportAircraftRecipes.has(Vehicles.RinnspeirMkIZealot)
      ).toBe(true);
      expect(transportAircraftRecipes.has(Vehicles.V5bPegasus)).toBe(true);
      expect(transportAircraftRecipes.size).toBe(2);
    });
  });

  describe("Rinnspeir Mk. I Zealot (Warden Transport Aircraft)", () => {
    let zealotRecipes: IRecipe[];
    let zealotRecipeTree: RecipeTree;

    beforeEach(() => {
      zealotRecipes = RecipiesByStuff.get(Vehicles.RinnspeirMkIZealot)!;
      zealotRecipeTree = {
        stuff: Vehicles.RinnspeirMkIZealot,
        selectedRecipe: zealotRecipes[0],
        recipes: zealotRecipes,
        required: [],
      };
    });

    test("has correct large assembly station recipe requirements", () => {
      const recipe = zealotRecipes[0];
      expect(recipe.required).toEqual(expectedLasRequirements);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.RinnspeirMkIZealot, count: 1 },
      ]);
    });

    test("has only one recipe (no mass production)", () => {
      expect(zealotRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(zealotRecipeTree, 1);

      expect(result.initial).toEqual(expectedLasRequirements);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(zealotRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 15 },
        { stuff: Materials.AssemblyMaterialsIII, count: 60 },
        { stuff: Materials.AssemblyMaterialsIV, count: 60 },
        { stuff: Materials.RareAlloys, count: 18 },
        { stuff: Materials.ThermalShielding, count: 30 },
      ]);
    });
  });

  describe("V-5b Pegasus (Colonial Transport Aircraft)", () => {
    let pegasusRecipes: IRecipe[];
    let pegasusRecipeTree: RecipeTree;

    beforeEach(() => {
      pegasusRecipes = RecipiesByStuff.get(Vehicles.V5bPegasus)!;
      pegasusRecipeTree = {
        stuff: Vehicles.V5bPegasus,
        selectedRecipe: pegasusRecipes[0],
        recipes: pegasusRecipes,
        required: [],
      };
    });

    test("has correct large assembly station recipe requirements", () => {
      const recipe = pegasusRecipes[0];
      expect(recipe.required).toEqual(expectedLasRequirements);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.V5bPegasus, count: 1 },
      ]);
    });

    test("has only one recipe (no mass production)", () => {
      expect(pegasusRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(pegasusRecipeTree, 1);

      expect(result.initial).toEqual(expectedLasRequirements);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(pegasusRecipeTree, 2);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 10 },
        { stuff: Materials.AssemblyMaterialsIII, count: 40 },
        { stuff: Materials.AssemblyMaterialsIV, count: 40 },
        { stuff: Materials.RareAlloys, count: 12 },
        { stuff: Materials.ThermalShielding, count: 20 },
      ]);
    });
  });

  describe("Recipe calculation integration", () => {
    test("all transport aircraft can be calculated without errors", () => {
      transportAircraftVehicles.forEach((vehicle) => {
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
