/**
 * Tests for Naval Vehicles
 */
import { Materials, RecipeTree, IRecipe, Vehicles } from "../lib/models";
import { calculateComponents } from "../lib/services/calculateComponents";
import { RecipiesByStuff } from "../lib/recipes";
import { navalVehicleRecipes } from "../lib/vehicles/navalVehicles";

describe("Naval Vehicles", () => {
  describe("Recipe availability", () => {
    test("all naval vehicles have recipes defined", () => {
      const navalVehicles = [
        Vehicles.BMSLonghook,
        Vehicles.BMSAquatipper,
        Vehicles.BMSIronship,
        Vehicles.InterceptorPA12,
        Vehicles.MacConmaraShorerunner,
        Vehicles.RonanGunship74b1,
        Vehicles.TypeCCharon,
        Vehicles.BMSWhiteWhale,
        Vehicles.DasKrokodilByVAC,
        Vehicles.Titan,
        Vehicles.TypeBLucian,
        Vehicles.Callahan,
        Vehicles.Strider,
        Vehicles.K81eSombre,
        Vehicles.BMSGrouper,
        Vehicles.RonanBlackguard81ff,
        Vehicles.Blacksteele,
        Vehicles.BMSBowhead,
        Vehicles.BMSBluefin,
        Vehicles.Nakki,
        Vehicles.TummlerByVAC,
        Vehicles.Conqueror,
        Vehicles.ACbTrident,
        Vehicles.Mercy,
        Vehicles.Poseidon,
        Vehicles.RonanFathomer68A4,
        Vehicles.TypeFAbyssTrawler,
        Vehicles.AFePalaemon,
        Vehicles.Hodari,
        Vehicles.RinnspeirReefwardPatrolBoat,
      ];

      navalVehicles.forEach((vehicle) => {
        expect(RecipiesByStuff.has(vehicle)).toBe(true);
        const recipes = RecipiesByStuff.get(vehicle);
        expect(recipes).toBeDefined();
        expect(recipes!.length).toBeGreaterThan(0);
      });
    });

    test("all naval vehicle recipes have valid requirements", () => {
      const navalVehicles = [
        Vehicles.BMSLonghook,
        Vehicles.BMSAquatipper,
        Vehicles.BMSIronship,
        Vehicles.InterceptorPA12,
        Vehicles.MacConmaraShorerunner,
        Vehicles.RonanGunship74b1,
        Vehicles.TypeCCharon,
        Vehicles.BMSWhiteWhale,
        Vehicles.DasKrokodilByVAC,
        Vehicles.Titan,
        Vehicles.TypeBLucian,
        Vehicles.Callahan,
        Vehicles.Strider,
        Vehicles.K81eSombre,
        Vehicles.BMSGrouper,
        Vehicles.RonanBlackguard81ff,
        Vehicles.Blacksteele,
        Vehicles.BMSBowhead,
        Vehicles.BMSBluefin,
        Vehicles.Nakki,
        Vehicles.TummlerByVAC,
        Vehicles.Conqueror,
        Vehicles.ACbTrident,
        Vehicles.Mercy,
        Vehicles.Poseidon,
        Vehicles.RonanFathomer68A4,
        Vehicles.TypeFAbyssTrawler,
        Vehicles.AFePalaemon,
        Vehicles.Hodari,
        Vehicles.RinnspeirReefwardPatrolBoat,
      ];

      navalVehicles.forEach((vehicle) => {
        const recipes = RecipiesByStuff.get(vehicle)!;
        recipes.forEach((recipe) => {
          expect(recipe.required.length).toBeGreaterThan(0);
          expect(recipe.required[0].count).toBeGreaterThan(0);
          expect(recipe.required[0].stuff).toBeDefined();
        });
      });
    });

    test("naval vehicles are in the naval vehicle recipes map", () => {
      expect(navalVehicleRecipes.has(Vehicles.BMSLonghook)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.BMSAquatipper)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.BMSIronship)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.InterceptorPA12)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.MacConmaraShorerunner)).toBe(
        true
      );
      expect(navalVehicleRecipes.has(Vehicles.RonanGunship74b1)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.TypeCCharon)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.BMSLonghook)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.BMSWhiteWhale)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.DasKrokodilByVAC)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.BellweatherByVAC)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.Titan)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.TypeBLucian)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.Callahan)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.Strider)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.K81eSombre)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.BMSGrouper)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.RonanBlackguard81ff)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.Blacksteele)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.BMSBowhead)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.BMSBluefin)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.Nakki)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.TummlerByVAC)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.Conqueror)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.ACbTrident)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.Mercy)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.Poseidon)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.RonanFathomer68A4)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.TypeFAbyssTrawler)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.AFePalaemon)).toBe(true);
      expect(navalVehicleRecipes.has(Vehicles.Hodari)).toBe(true);
      expect(
        navalVehicleRecipes.has(Vehicles.RinnspeirReefwardPatrolBoat)
      ).toBe(true);
    });
  });

  describe("BMS - Longhook (Base Ship)", () => {
    let bmsLonghookRecipes: IRecipe[];
    let bmsLonghookRecipeTree: RecipeTree;

    beforeEach(() => {
      bmsLonghookRecipes = RecipiesByStuff.get(Vehicles.BMSLonghook)!;
      bmsLonghookRecipeTree = {
        stuff: Vehicles.BMSLonghook,
        selectedRecipe: bmsLonghookRecipes[0],
        recipes: bmsLonghookRecipes,
        required: [],
      };
    });

    test("has correct dry dock recipe requirements", () => {
      const recipe = bmsLonghookRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.NavalHullSegments, count: 8 },
        { stuff: Materials.NavalShellPlating, count: 15 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.BMSLonghook, count: 1 },
      ]);
    });

    test("has only dry dock recipe (no mass production)", () => {
      expect(bmsLonghookRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(bmsLonghookRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 8 },
        { stuff: Materials.NavalShellPlating, count: 15 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(bmsLonghookRecipeTree, 2);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 16 },
        { stuff: Materials.NavalShellPlating, count: 30 },
      ]);
    });
  });

  describe("BMS - Aquatipper (Barge)", () => {
    let bmsAquatipperRecipes: IRecipe[];
    let bmsAquatipperRecipeTree: RecipeTree;

    beforeEach(() => {
      bmsAquatipperRecipes = RecipiesByStuff.get(Vehicles.BMSAquatipper)!;
      bmsAquatipperRecipeTree = {
        stuff: Vehicles.BMSAquatipper,
        selectedRecipe: bmsAquatipperRecipes[0],
        recipes: bmsAquatipperRecipes,
        required: [],
      };
    });

    test("has correct shipyard recipe requirements", () => {
      const recipe = bmsAquatipperRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 150 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.BMSAquatipper, count: 1 },
      ]);
    });

    test("has mass production recipes", () => {
      expect(bmsAquatipperRecipes.length).toBeGreaterThan(1);
      // Check for 9-vehicle batch
      const massProductionRecipe = bmsAquatipperRecipes.find(
        (r) => r.produced[0].count === 9
      );
      expect(massProductionRecipe).toBeDefined();
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(bmsAquatipperRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 150 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(bmsAquatipperRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 450 },
      ]);
    });
  });

  describe("Recipe calculation integration", () => {
    test("all naval vehicles can be calculated without errors", () => {
      const navalVehicles = [
        Vehicles.BMSLonghook,
        Vehicles.BMSAquatipper,
        Vehicles.BMSIronship,
        Vehicles.InterceptorPA12,
        Vehicles.MacConmaraShorerunner,
        Vehicles.RonanGunship74b1,
        Vehicles.TypeCCharon,
        Vehicles.BMSWhiteWhale,
        Vehicles.DasKrokodilByVAC,
        Vehicles.Titan,
        Vehicles.TypeBLucian,
        Vehicles.Callahan,
        Vehicles.Strider,
        Vehicles.BMSGrouper,
        Vehicles.RonanBlackguard81ff,
        Vehicles.Blacksteele,
        Vehicles.BMSBowhead,
        Vehicles.BMSBluefin,
        Vehicles.Nakki,
        Vehicles.TummlerByVAC,
        Vehicles.Conqueror,
        Vehicles.ACbTrident,
        Vehicles.Mercy,
        Vehicles.Poseidon,
        Vehicles.RonanFathomer68A4,
        Vehicles.TypeFAbyssTrawler,
        Vehicles.AFePalaemon,
        Vehicles.Hodari,
        Vehicles.RinnspeirReefwardPatrolBoat,
      ];

      navalVehicles.forEach((vehicle) => {
        const recipes = RecipiesByStuff.get(vehicle)!;
        const recipeTree: RecipeTree = {
          stuff: vehicle,
          selectedRecipe: recipes[0],
          recipes: recipes,
          required: [],
        };

        // Should not throw any errors
        expect(() => calculateComponents(recipeTree, 1)).not.toThrow();
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
      });
    });
  });

  describe("BMS - Ironship (Freighter)", () => {
    let bmsIronshipRecipes: IRecipe[];
    let bmsIronshipRecipeTree: RecipeTree;

    beforeEach(() => {
      bmsIronshipRecipes = RecipiesByStuff.get(Vehicles.BMSIronship)!;
      bmsIronshipRecipeTree = {
        stuff: Vehicles.BMSIronship,
        selectedRecipe: bmsIronshipRecipes[0],
        recipes: bmsIronshipRecipes,
        required: [],
      };
    });

    test("has correct shipyard recipe requirements", () => {
      const recipe = bmsIronshipRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 500 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.BMSIronship, count: 1 },
      ]);
    });

    test("has mass production recipes", () => {
      expect(bmsIronshipRecipes.length).toBeGreaterThan(1);
      // Check for 9-vehicle batch
      const massProductionRecipe = bmsIronshipRecipes.find(
        (r) => r.produced[0].count === 9
      );
      expect(massProductionRecipe).toBeDefined();
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(bmsIronshipRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 500 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(bmsIronshipRecipeTree, 2);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 1000 },
      ]);
    });
  });

  describe("Interceptor PA-12 (Landing Ship)", () => {
    let interceptorPA12Recipes: IRecipe[];
    let interceptorPA12RecipeTree: RecipeTree;

    beforeEach(() => {
      interceptorPA12Recipes = RecipiesByStuff.get(Vehicles.InterceptorPA12)!;
      interceptorPA12RecipeTree = {
        stuff: Vehicles.InterceptorPA12,
        selectedRecipe: interceptorPA12Recipes[0],
        recipes: interceptorPA12Recipes,
        required: [],
      };
    });

    test("has correct BMS - Longhook recipe requirements", () => {
      const recipe = interceptorPA12Recipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 10 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.InterceptorPA12, count: 1 },
      ]);
    });

    test("has only base ship recipe (no mass production)", () => {
      expect(interceptorPA12Recipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(interceptorPA12RecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 10 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(interceptorPA12RecipeTree, 5);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 50 },
      ]);
    });
  });

  describe("MacConmara Shorerunner (Landing Ship)", () => {
    let macConmaraShorerunnerRecipes: IRecipe[];
    let macConmaraShorerunnerRecipeTree: RecipeTree;

    beforeEach(() => {
      macConmaraShorerunnerRecipes = RecipiesByStuff.get(
        Vehicles.MacConmaraShorerunner
      )!;
      macConmaraShorerunnerRecipeTree = {
        stuff: Vehicles.MacConmaraShorerunner,
        selectedRecipe: macConmaraShorerunnerRecipes[0],
        recipes: macConmaraShorerunnerRecipes,
        required: [],
      };
    });

    test("has correct base ship recipe requirements", () => {
      const recipe = macConmaraShorerunnerRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 10 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.MacConmaraShorerunner, count: 1 },
      ]);
    });

    test("has single recipe (no mass production)", () => {
      expect(macConmaraShorerunnerRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(macConmaraShorerunnerRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 10 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(macConmaraShorerunnerRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 30 },
      ]);
    });
  });

  describe('Type C - "Charon" (Gunboat)', () => {
    let typeCCharonRecipes: IRecipe[];
    let typeCCharonRecipeTree: RecipeTree;

    beforeEach(() => {
      typeCCharonRecipes = RecipiesByStuff.get(Vehicles.TypeCCharon)!;
      typeCCharonRecipeTree = {
        stuff: Vehicles.TypeCCharon,
        selectedRecipe: typeCCharonRecipes[0],
        recipes: typeCCharonRecipes,
        required: [],
      };
    });

    test("has correct shipyard recipe requirements", () => {
      const recipe = typeCCharonRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.RefinedMaterials, count: 140 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.TypeCCharon, count: 1 },
      ]);
    });

    test("has mass production recipes", () => {
      expect(typeCCharonRecipes.length).toBeGreaterThan(1);
      // Check for 9-vehicle batch
      const massProductionRecipe = typeCCharonRecipes.find(
        (r) => r.produced[0].count === 9
      );
      expect(massProductionRecipe).toBeDefined();
      expect(massProductionRecipe!.required).toEqual([
        { stuff: Materials.RefinedMaterials, count: 1008 },
      ]);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(typeCCharonRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 140 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(typeCCharonRecipeTree, 2);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 280 },
      ]);
    });

    test("has all mass production batch recipes", () => {
      expect(typeCCharonRecipes.length).toBe(4);
      // Check 9-vehicle batch
      expect(
        typeCCharonRecipes.some(
          (r) =>
            r.produced[0].count === 9 &&
            r.required[0].count === 1008 &&
            r.required[0].stuff === Materials.RefinedMaterials
        )
      ).toBe(true);
      // Check 12-vehicle batch
      expect(
        typeCCharonRecipes.some(
          (r) =>
            r.produced[0].count === 12 &&
            r.required[0].count === 1260 &&
            r.required[0].stuff === Materials.RefinedMaterials
        )
      ).toBe(true);
      // Check 15-vehicle batch
      expect(
        typeCCharonRecipes.some(
          (r) =>
            r.produced[0].count === 15 &&
            r.required[0].count === 1470 &&
            r.required[0].stuff === Materials.RefinedMaterials
        )
      ).toBe(true);
    });
  });

  describe("BMS - White Whale (Landing Ship)", () => {
    let bmsWhiteWhaleRecipes: IRecipe[];
    let bmsWhiteWhaleRecipeTree: RecipeTree;

    beforeEach(() => {
      bmsWhiteWhaleRecipes = RecipiesByStuff.get(Vehicles.BMSWhiteWhale)!;
      bmsWhiteWhaleRecipeTree = {
        stuff: Vehicles.BMSWhiteWhale,
        selectedRecipe: bmsWhiteWhaleRecipes[0],
        recipes: bmsWhiteWhaleRecipes,
        required: [],
      };
    });

    test("has correct shipyard recipe requirements", () => {
      const recipe = bmsWhiteWhaleRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.RefinedMaterials, count: 100 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.BMSWhiteWhale, count: 1 },
      ]);
    });

    test("has only shipyard recipe (no mass production)", () => {
      expect(bmsWhiteWhaleRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(bmsWhiteWhaleRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 100 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(bmsWhiteWhaleRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 300 },
      ]);
    });
  });

  describe("Das Krokodil by VAC (Light Freighter)", () => {
    let dasKrokodilRecipes: IRecipe[];
    let dasKrokodilRecipeTree: RecipeTree;

    beforeEach(() => {
      dasKrokodilRecipes = RecipiesByStuff.get(Vehicles.DasKrokodilByVAC)!;
      dasKrokodilRecipeTree = {
        stuff: Vehicles.DasKrokodilByVAC,
        selectedRecipe: dasKrokodilRecipes[0],
        recipes: dasKrokodilRecipes,
        required: [],
      };
    });

    test("has correct shipyard recipe requirements", () => {
      const recipe = dasKrokodilRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 100 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.DasKrokodilByVAC, count: 1 },
      ]);
    });

    test("has mass production recipes", () => {
      expect(dasKrokodilRecipes.length).toBe(4);
      // Check for 9-vehicle batch
      const batch9 = dasKrokodilRecipes.find((r) => r.produced[0].count === 9);
      expect(batch9).toBeDefined();
      expect(batch9!.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 720 },
      ]);
    });

    test("has all mass production batch recipes", () => {
      // Check 12-vehicle batch
      expect(
        dasKrokodilRecipes.some(
          (r) =>
            r.produced[0].count === 12 &&
            r.required[0].count === 900 &&
            r.required[0].stuff === Materials.BasicMaterials
        )
      ).toBe(true);
      // Check 15-vehicle batch
      expect(
        dasKrokodilRecipes.some(
          (r) =>
            r.produced[0].count === 15 &&
            r.required[0].count === 1050 &&
            r.required[0].stuff === Materials.BasicMaterials
        )
      ).toBe(true);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(dasKrokodilRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 100 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(dasKrokodilRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 300 },
      ]);
    });
  });

  describe("Callahan (Battleship)", () => {
    let callahanRecipes: IRecipe[];
    let callahanRecipeTree: RecipeTree;

    beforeEach(() => {
      callahanRecipes = RecipiesByStuff.get(Vehicles.Callahan)!;
      callahanRecipeTree = {
        stuff: Vehicles.Callahan,
        selectedRecipe: callahanRecipes[0],
        recipes: callahanRecipes,
        required: [],
      };
    });

    test("has correct dry dock recipe requirements", () => {
      const recipe = callahanRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.NavalHullSegments, count: 20 },
        { stuff: Materials.NavalShellPlating, count: 20 },
        { stuff: Materials.NavalTurbineComponents, count: 4 },
      ]);
      expect(recipe.produced).toEqual([{ stuff: Vehicles.Callahan, count: 1 }]);
    });

    test("has only dry dock recipe (no mass production)", () => {
      expect(callahanRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(callahanRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 20 },
        { stuff: Materials.NavalShellPlating, count: 20 },
        { stuff: Materials.NavalTurbineComponents, count: 4 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(callahanRecipeTree, 2);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 40 },
        { stuff: Materials.NavalShellPlating, count: 40 },
        { stuff: Materials.NavalTurbineComponents, count: 8 },
      ]);
    });
  });

  describe("Titan (Battleship)", () => {
    let titanRecipes: IRecipe[];
    let titanRecipeTree: RecipeTree;

    beforeEach(() => {
      titanRecipes = RecipiesByStuff.get(Vehicles.Titan)!;
      titanRecipeTree = {
        stuff: Vehicles.Titan,
        selectedRecipe: titanRecipes[0],
        recipes: titanRecipes,
        required: [],
      };
    });

    test("has correct dry dock recipe requirements", () => {
      const recipe = titanRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.NavalHullSegments, count: 20 },
        { stuff: Materials.NavalShellPlating, count: 20 },
        { stuff: Materials.NavalTurbineComponents, count: 4 },
      ]);
      expect(recipe.produced).toEqual([{ stuff: Vehicles.Titan, count: 1 }]);
    });

    test("has only dry dock recipe (no mass production)", () => {
      expect(titanRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(titanRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 20 },
        { stuff: Materials.NavalShellPlating, count: 20 },
        { stuff: Materials.NavalTurbineComponents, count: 4 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(titanRecipeTree, 2);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 40 },
        { stuff: Materials.NavalShellPlating, count: 40 },
        { stuff: Materials.NavalTurbineComponents, count: 8 },
      ]);
    });
  });

  describe('Type B - "Lucian" (Siege Boat)', () => {
    let typeBLucianRecipes: IRecipe[];
    let typeBLucianRecipeTree: RecipeTree;

    beforeEach(() => {
      typeBLucianRecipes = RecipiesByStuff.get(Vehicles.TypeBLucian)!;
      typeBLucianRecipeTree = {
        stuff: Vehicles.TypeBLucian,
        selectedRecipe: typeBLucianRecipes[0],
        recipes: typeBLucianRecipes,
        required: [],
      };
    });

    test("has correct shipyard recipe requirements", () => {
      const recipe = typeBLucianRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.RefinedMaterials, count: 100 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.TypeBLucian, count: 1 },
      ]);
    });

    test("has mass production recipes", () => {
      expect(typeBLucianRecipes.length).toBe(4);
      const batch9 = typeBLucianRecipes.find((r) => r.produced[0].count === 9);
      expect(batch9).toBeDefined();
      expect(batch9!.required).toEqual([
        { stuff: Materials.RefinedMaterials, count: 720 },
      ]);
    });

    test("has all mass production batch recipes", () => {
      // Check 12-vehicle batch
      expect(
        typeBLucianRecipes.some(
          (r) =>
            r.produced[0].count === 12 &&
            r.required[0].count === 900 &&
            r.required[0].stuff === Materials.RefinedMaterials
        )
      ).toBe(true);
      // Check 15-vehicle batch
      expect(
        typeBLucianRecipes.some(
          (r) =>
            r.produced[0].count === 15 &&
            r.required[0].count === 1050 &&
            r.required[0].stuff === Materials.RefinedMaterials
        )
      ).toBe(true);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(typeBLucianRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 100 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(typeBLucianRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 300 },
      ]);
    });
  });

  describe("Strider (Colonial Gunship)", () => {
    let striderRecipes: IRecipe[];
    let striderRecipeTree: RecipeTree;

    beforeEach(() => {
      striderRecipes = RecipiesByStuff.get(Vehicles.Strider)!;
      striderRecipeTree = {
        stuff: Vehicles.Strider,
        selectedRecipe: striderRecipes[0],
        recipes: striderRecipes,
        required: [],
      };
    });

    test("has correct shipyard recipe requirements", () => {
      const recipe = striderRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 500 },
      ]);
      expect(recipe.produced).toEqual([{ stuff: Vehicles.Strider, count: 1 }]);
    });

    test("has mass production recipes", () => {
      expect(striderRecipes.length).toBe(4);
      const batch9 = striderRecipes.find((r) => r.produced[0].count === 9);
      expect(batch9).toBeDefined();
      expect(batch9!.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 3600 },
      ]);
    });

    test("has all mass production batch recipes", () => {
      // Check 12-vehicle batch
      expect(
        striderRecipes.some(
          (r) =>
            r.produced[0].count === 12 &&
            r.required[0].count === 4500 &&
            r.required[0].stuff === Materials.BasicMaterials
        )
      ).toBe(true);
      // Check 15-vehicle batch
      expect(
        striderRecipes.some(
          (r) =>
            r.produced[0].count === 15 &&
            r.required[0].count === 5250 &&
            r.required[0].stuff === Materials.BasicMaterials
        )
      ).toBe(true);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(striderRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 500 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(striderRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 1500 },
      ]);
    });
  });

  describe('K-81e "Sombre" (Colonial Infantry Boat)', () => {
    let sombreRecipes: IRecipe[];
    let sombreRecipeTree: RecipeTree;

    beforeEach(() => {
      sombreRecipes = RecipiesByStuff.get(Vehicles.K81eSombre)!;
      sombreRecipeTree = {
        stuff: Vehicles.K81eSombre,
        selectedRecipe: sombreRecipes[0],
        recipes: sombreRecipes,
        required: [],
      };
    });

    test("has correct shipyard recipe requirements", () => {
      const recipe = sombreRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 200 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.K81eSombre, count: 1 },
      ]);
    });

    test("has mass production recipes", () => {
      expect(sombreRecipes.length).toBe(4);
      const batch9 = sombreRecipes.find((r) => r.produced[0].count === 9);
      expect(batch9).toBeDefined();
      expect(batch9!.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 1440 },
      ]);
    });

    test("has all mass production batch recipes", () => {
      // Check 12-vehicle batch
      expect(
        sombreRecipes.some(
          (r) =>
            r.produced[0].count === 12 &&
            r.required[0].count === 1800 &&
            r.required[0].stuff === Materials.BasicMaterials
        )
      ).toBe(true);
      // Check 15-vehicle batch
      expect(
        sombreRecipes.some(
          (r) =>
            r.produced[0].count === 15 &&
            r.required[0].count === 2100 &&
            r.required[0].stuff === Materials.BasicMaterials
        )
      ).toBe(true);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(sombreRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 200 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(sombreRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 600 },
      ]);
    });
  });

  describe("68A-4 Ronan Fathomer (Warden Infantry Boat)", () => {
    let fathomerRecipes: IRecipe[];
    let fathomerRecipeTree: RecipeTree;

    beforeEach(() => {
      fathomerRecipes = RecipiesByStuff.get(Vehicles.RonanFathomer68A4)!;
      fathomerRecipeTree = {
        stuff: Vehicles.RonanFathomer68A4,
        selectedRecipe: fathomerRecipes[0],
        recipes: fathomerRecipes,
        required: [],
      };
    });

    test("has correct shipyard recipe requirements", () => {
      const recipe = fathomerRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 250 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.RonanFathomer68A4, count: 1 },
      ]);
    });

    test("has mass production recipes", () => {
      expect(fathomerRecipes.length).toBe(4);
      const batch9 = fathomerRecipes.find((r) => r.produced[0].count === 9);
      expect(batch9).toBeDefined();
      expect(batch9!.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 1800 },
      ]);
    });

    test("has all mass production batch recipes", () => {
      // Check 12-vehicle batch
      expect(
        fathomerRecipes.some(
          (r) =>
            r.produced[0].count === 12 &&
            r.required[0].count === 2250 &&
            r.required[0].stuff === Materials.BasicMaterials
        )
      ).toBe(true);
      // Check 15-vehicle batch
      expect(
        fathomerRecipes.some(
          (r) =>
            r.produced[0].count === 15 &&
            r.required[0].count === 2625 &&
            r.required[0].stuff === Materials.BasicMaterials
        )
      ).toBe(true);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(fathomerRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 250 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(fathomerRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 750 },
      ]);
    });
  });

  describe('Type F - "Abyss Trawler" (Colonial Light Boat)', () => {
    let abyssTrawlerRecipes: IRecipe[];
    let abyssTrawlerRecipeTree: RecipeTree;

    beforeEach(() => {
      abyssTrawlerRecipes = RecipiesByStuff.get(Vehicles.TypeFAbyssTrawler)!;
      abyssTrawlerRecipeTree = {
        stuff: Vehicles.TypeFAbyssTrawler,
        selectedRecipe: abyssTrawlerRecipes[0],
        recipes: abyssTrawlerRecipes,
        required: [],
      };
    });

    test("has correct shipyard recipe requirements", () => {
      const recipe = abyssTrawlerRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 300 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.TypeFAbyssTrawler, count: 1 },
      ]);
    });

    test("has mass production recipes", () => {
      expect(abyssTrawlerRecipes.length).toBe(4);
      const batch9 = abyssTrawlerRecipes.find((r) => r.produced[0].count === 9);
      expect(batch9).toBeDefined();
      expect(batch9!.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 2160 },
      ]);
    });

    test("has all mass production batch recipes", () => {
      // Check 12-vehicle batch
      expect(
        abyssTrawlerRecipes.some(
          (r) =>
            r.produced[0].count === 12 &&
            r.required[0].count === 2700 &&
            r.required[0].stuff === Materials.BasicMaterials
        )
      ).toBe(true);
      // Check 15-vehicle batch
      expect(
        abyssTrawlerRecipes.some(
          (r) =>
            r.produced[0].count === 15 &&
            r.required[0].count === 3150 &&
            r.required[0].stuff === Materials.BasicMaterials
        )
      ).toBe(true);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(abyssTrawlerRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 300 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(abyssTrawlerRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 900 },
      ]);
    });
  });

  describe('AF-e "Palaemon" (Colonial Light Submarine)', () => {
    let palaemonRecipes: IRecipe[];
    let palaemonRecipeTree: RecipeTree;

    beforeEach(() => {
      palaemonRecipes = RecipiesByStuff.get(Vehicles.AFePalaemon)!;
      palaemonRecipeTree = {
        stuff: Vehicles.AFePalaemon,
        selectedRecipe: palaemonRecipes[0],
        recipes: palaemonRecipes,
        required: [],
      };
    });

    test("has correct shipyard recipe requirements", () => {
      const recipe = palaemonRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.RefinedMaterials, count: 125 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.AFePalaemon, count: 1 },
      ]);
    });

    test("has mass production recipes", () => {
      expect(palaemonRecipes.length).toBe(4);

      const shipyardRecipe = palaemonRecipes.find(
        (r) => r.produced[0].count === 1
      );
      expect(shipyardRecipe).toBeDefined();
      expect(shipyardRecipe!.required[0].stuff).toBe(
        Materials.RefinedMaterials
      );
      expect(shipyardRecipe!.required[0].count).toBe(125);

      const massProduction = palaemonRecipes.filter(
        (r) => r.produced[0].count > 1
      );
      expect(massProduction.length).toBe(3);

      const recipe9 = palaemonRecipes.find((r) => r.produced[0].count === 9);
      expect(recipe9).toBeDefined();
      expect(recipe9!.required[0].count).toBe(899);

      const recipe12 = palaemonRecipes.find((r) => r.produced[0].count === 12);
      expect(recipe12).toBeDefined();
      expect(recipe12!.required[0].count).toBe(1124);

      const recipe15 = palaemonRecipes.find((r) => r.produced[0].count === 15);
      expect(recipe15).toBeDefined();
      expect(recipe15!.required[0].count).toBe(1311);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(palaemonRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 125 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(palaemonRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 375 },
      ]);
    });

    test("calculates components correctly for mass production (9 units)", () => {
      const massProductionRecipe = palaemonRecipes.find(
        (r) => r.produced[0].count === 9
      )!;
      const massProductionTree: RecipeTree = {
        stuff: Vehicles.AFePalaemon,
        selectedRecipe: massProductionRecipe,
        recipes: palaemonRecipes,
        required: [],
      };
      const result = calculateComponents(massProductionTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 899 },
      ]);
    });
  });

  describe("Hodari (Warden Light Submarine)", () => {
    let hodariRecipes: IRecipe[];
    let hodariRecipeTree: RecipeTree;

    beforeEach(() => {
      hodariRecipes = RecipiesByStuff.get(Vehicles.Hodari)!;
      hodariRecipeTree = {
        stuff: Vehicles.Hodari,
        selectedRecipe: hodariRecipes[0],
        recipes: hodariRecipes,
        required: [],
      };
    });

    test("has correct shipyard recipe requirements", () => {
      const recipe = hodariRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.RefinedMaterials, count: 125 },
      ]);
      expect(recipe.produced).toEqual([{ stuff: Vehicles.Hodari, count: 1 }]);
    });

    test("has mass production recipes", () => {
      expect(hodariRecipes.length).toBe(4);

      const shipyardRecipe = hodariRecipes.find(
        (r) => r.produced[0].count === 1
      );
      expect(shipyardRecipe).toBeDefined();
      expect(shipyardRecipe!.required[0].stuff).toBe(
        Materials.RefinedMaterials
      );
      expect(shipyardRecipe!.required[0].count).toBe(125);

      const massProduction = hodariRecipes.filter(
        (r) => r.produced[0].count > 1
      );
      expect(massProduction.length).toBe(3);

      const recipe9 = hodariRecipes.find((r) => r.produced[0].count === 9);
      expect(recipe9).toBeDefined();
      expect(recipe9!.required[0].count).toBe(899);

      const recipe12 = hodariRecipes.find((r) => r.produced[0].count === 12);
      expect(recipe12).toBeDefined();
      expect(recipe12!.required[0].count).toBe(1124);

      const recipe15 = hodariRecipes.find((r) => r.produced[0].count === 15);
      expect(recipe15).toBeDefined();
      expect(recipe15!.required[0].count).toBe(1311);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(hodariRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 125 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(hodariRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 375 },
      ]);
    });

    test("calculates components correctly for mass production (9 units)", () => {
      const massProductionRecipe = hodariRecipes.find(
        (r) => r.produced[0].count === 9
      )!;
      const massProductionTree: RecipeTree = {
        stuff: Vehicles.Hodari,
        selectedRecipe: massProductionRecipe,
        recipes: hodariRecipes,
        required: [],
      };
      const result = calculateComponents(massProductionTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 899 },
      ]);
    });
  });

  describe("Rinnspeir Reefward Patrol Boat (Warden Light Boat)", () => {
    let reefwardRecipes: IRecipe[];
    let reefwardRecipeTree: RecipeTree;

    beforeEach(() => {
      reefwardRecipes = RecipiesByStuff.get(
        Vehicles.RinnspeirReefwardPatrolBoat
      )!;
      reefwardRecipeTree = {
        stuff: Vehicles.RinnspeirReefwardPatrolBoat,
        selectedRecipe: reefwardRecipes[0],
        recipes: reefwardRecipes,
        required: [],
      };
    });

    test("has correct shipyard recipe requirements", () => {
      const recipe = reefwardRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 300 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.RinnspeirReefwardPatrolBoat, count: 1 },
      ]);
    });

    test("has mass production recipes", () => {
      expect(reefwardRecipes.length).toBe(4);
      const batch9 = reefwardRecipes.find((r) => r.produced[0].count === 9);
      expect(batch9).toBeDefined();
      expect(batch9!.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 2160 },
      ]);
    });

    test("has all mass production batch recipes", () => {
      // Check 12-vehicle batch
      expect(
        reefwardRecipes.some(
          (r) =>
            r.produced[0].count === 12 &&
            r.required[0].count === 2700 &&
            r.required[0].stuff === Materials.BasicMaterials
        )
      ).toBe(true);
      // Check 15-vehicle batch
      expect(
        reefwardRecipes.some(
          (r) =>
            r.produced[0].count === 15 &&
            r.required[0].count === 3150 &&
            r.required[0].stuff === Materials.BasicMaterials
        )
      ).toBe(true);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(reefwardRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 300 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(reefwardRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 900 },
      ]);
    });
  });

  describe("BMS - Grouper (Motorboat)", () => {
    let bmsGrouperRecipes: IRecipe[];
    let bmsGrouperRecipeTree: RecipeTree;

    beforeEach(() => {
      bmsGrouperRecipes = RecipiesByStuff.get(Vehicles.BMSGrouper)!;
      bmsGrouperRecipeTree = {
        stuff: Vehicles.BMSGrouper,
        selectedRecipe: bmsGrouperRecipes[0],
        recipes: bmsGrouperRecipes,
        required: [],
      };
    });

    test("has correct beach recipe requirements", () => {
      const recipe = bmsGrouperRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.BasicMaterials, count: 60 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.BMSGrouper, count: 1 },
      ]);
    });

    test("has only beach recipe (no mass production)", () => {
      expect(bmsGrouperRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(bmsGrouperRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 60 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(bmsGrouperRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.BasicMaterials, count: 180 },
      ]);
    });
  });

  describe("81f-f Ronan Blackguard (Siege Boat)", () => {
    let blackguardRecipes: IRecipe[];
    let blackguardRecipeTree: RecipeTree;

    beforeEach(() => {
      blackguardRecipes = RecipiesByStuff.get(Vehicles.RonanBlackguard81ff)!;
      blackguardRecipeTree = {
        stuff: Vehicles.RonanBlackguard81ff,
        selectedRecipe: blackguardRecipes[0],
        recipes: blackguardRecipes,
        required: [],
      };
    });

    test("has correct shipyard recipe requirements", () => {
      const recipe = blackguardRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.RefinedMaterials, count: 100 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.RonanBlackguard81ff, count: 1 },
      ]);
    });

    test("has mass production recipes", () => {
      expect(blackguardRecipes.length).toBe(4);

      const shipyardRecipe = blackguardRecipes.find(
        (r) => r.produced[0].count === 1
      );
      expect(shipyardRecipe).toBeDefined();
      expect(shipyardRecipe!.required[0].stuff).toBe(
        Materials.RefinedMaterials
      );
      expect(shipyardRecipe!.required[0].count).toBe(100);

      const massProduction = blackguardRecipes.filter(
        (r) => r.produced[0].count > 1
      );
      expect(massProduction.length).toBe(3);

      const recipe9 = blackguardRecipes.find((r) => r.produced[0].count === 9);
      expect(recipe9).toBeDefined();
      expect(recipe9!.required[0].count).toBe(720);

      const recipe12 = blackguardRecipes.find(
        (r) => r.produced[0].count === 12
      );
      expect(recipe12).toBeDefined();
      expect(recipe12!.required[0].count).toBe(900);

      const recipe15 = blackguardRecipes.find(
        (r) => r.produced[0].count === 15
      );
      expect(recipe15).toBeDefined();
      expect(recipe15!.required[0].count).toBe(1050);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(blackguardRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 100 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(blackguardRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 300 },
      ]);
    });

    test("calculates components correctly for mass production (9 units)", () => {
      const massProductionRecipe = blackguardRecipes.find(
        (r) => r.produced[0].count === 9
      )!;
      const massProductionTree: RecipeTree = {
        stuff: Vehicles.RonanBlackguard81ff,
        selectedRecipe: massProductionRecipe,
        recipes: blackguardRecipes,
        required: [],
      };

      const result = calculateComponents(massProductionTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.RefinedMaterials, count: 720 },
      ]);
    });
  });

  describe("Blacksteele (Light Frigate)", () => {
    let blacksteeleRecipes: IRecipe[];
    let blacksteeleRecipeTree: RecipeTree;

    beforeEach(() => {
      blacksteeleRecipes = RecipiesByStuff.get(Vehicles.Blacksteele)!;
      blacksteeleRecipeTree = {
        stuff: Vehicles.Blacksteele,
        selectedRecipe: blacksteeleRecipes[0],
        recipes: blacksteeleRecipes,
        required: [],
      };
    });

    test("has correct dry dock recipe requirements", () => {
      const recipe = blacksteeleRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.NavalHullSegments, count: 12 },
        { stuff: Materials.NavalShellPlating, count: 12 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.Blacksteele, count: 1 },
      ]);
    });

    test("has only dry dock recipe (no mass production)", () => {
      expect(blacksteeleRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(blacksteeleRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 12 },
        { stuff: Materials.NavalShellPlating, count: 12 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(blacksteeleRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 36 },
        { stuff: Materials.NavalShellPlating, count: 36 },
      ]);
    });
  });

  describe("BMS - Bowhead (Resource Ship)", () => {
    let bmsBowheadRecipes: IRecipe[];
    let bmsBowheadRecipeTree: RecipeTree;

    beforeEach(() => {
      bmsBowheadRecipes = RecipiesByStuff.get(Vehicles.BMSBowhead)!;
      bmsBowheadRecipeTree = {
        stuff: Vehicles.BMSBowhead,
        selectedRecipe: bmsBowheadRecipes[0],
        recipes: bmsBowheadRecipes,
        required: [],
      };
    });

    test("has correct dry dock recipe requirements", () => {
      const recipe = bmsBowheadRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.NavalHullSegments, count: 8 },
        { stuff: Materials.NavalShellPlating, count: 15 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.BMSBowhead, count: 1 },
      ]);
    });

    test("has only dry dock recipe (no mass production)", () => {
      expect(bmsBowheadRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(bmsBowheadRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 8 },
        { stuff: Materials.NavalShellPlating, count: 15 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(bmsBowheadRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 24 },
        { stuff: Materials.NavalShellPlating, count: 45 },
      ]);
    });
  });

  describe("BMS - Bluefin (Storage Ship)", () => {
    let bmsBluefinRecipes: IRecipe[];
    let bmsBluefinRecipeTree: RecipeTree;

    beforeEach(() => {
      bmsBluefinRecipes = RecipiesByStuff.get(Vehicles.BMSBluefin)!;
      bmsBluefinRecipeTree = {
        stuff: Vehicles.BMSBluefin,
        selectedRecipe: bmsBluefinRecipes[0],
        recipes: bmsBluefinRecipes,
        required: [],
      };
    });

    test("has correct dry dock recipe requirements", () => {
      const recipe = bmsBluefinRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.NavalHullSegments, count: 25 },
        { stuff: Materials.NavalShellPlating, count: 25 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.BMSBluefin, count: 1 },
      ]);
    });

    test("has only dry dock recipe (no mass production)", () => {
      expect(bmsBluefinRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(bmsBluefinRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 25 },
        { stuff: Materials.NavalShellPlating, count: 25 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(bmsBluefinRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 75 },
        { stuff: Materials.NavalShellPlating, count: 75 },
      ]);
    });
  });

  describe("Nakki (Submarine)", () => {
    let nakkiRecipes: IRecipe[];
    let nakkiRecipeTree: RecipeTree;

    beforeEach(() => {
      nakkiRecipes = RecipiesByStuff.get(Vehicles.Nakki)!;
      nakkiRecipeTree = {
        stuff: Vehicles.Nakki,
        selectedRecipe: nakkiRecipes[0],
        recipes: nakkiRecipes,
        required: [],
      };
    });

    test("has correct dry dock recipe requirements", () => {
      const recipe = nakkiRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.NavalHullSegments, count: 15 },
        { stuff: Materials.NavalShellPlating, count: 15 },
      ]);
      expect(recipe.produced).toEqual([{ stuff: Vehicles.Nakki, count: 1 }]);
    });

    test("has only dry dock recipe (no mass production)", () => {
      expect(nakkiRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(nakkiRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 15 },
        { stuff: Materials.NavalShellPlating, count: 15 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(nakkiRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 45 },
        { stuff: Materials.NavalShellPlating, count: 45 },
      ]);
    });
  });

  describe("Tümmler by VAC (Liquid Transport Ship)", () => {
    let tummlerByVACRecipes: IRecipe[];
    let tummlerByVACRecipeTree: RecipeTree;

    beforeEach(() => {
      tummlerByVACRecipes = RecipiesByStuff.get(Vehicles.TummlerByVAC)!;
      tummlerByVACRecipeTree = {
        stuff: Vehicles.TummlerByVAC,
        selectedRecipe: tummlerByVACRecipes[0],
        recipes: tummlerByVACRecipes,
        required: [],
      };
    });

    test("has correct dry dock recipe requirements", () => {
      const recipe = tummlerByVACRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.NavalHullSegments, count: 8 },
        { stuff: Materials.NavalShellPlating, count: 15 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.TummlerByVAC, count: 1 },
      ]);
    });

    test("has only dry dock recipe (no mass production)", () => {
      expect(tummlerByVACRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(tummlerByVACRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 8 },
        { stuff: Materials.NavalShellPlating, count: 15 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(tummlerByVACRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 24 },
        { stuff: Materials.NavalShellPlating, count: 45 },
      ]);
    });
  });

  describe("Conqueror (Destroyer)", () => {
    let conquerorRecipes: IRecipe[];
    let conquerorRecipeTree: RecipeTree;

    beforeEach(() => {
      conquerorRecipes = RecipiesByStuff.get(Vehicles.Conqueror)!;
      conquerorRecipeTree = {
        stuff: Vehicles.Conqueror,
        selectedRecipe: conquerorRecipes[0],
        recipes: conquerorRecipes,
        required: [],
      };
    });

    test("has correct dry dock recipe requirements", () => {
      const recipe = conquerorRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.NavalHullSegments, count: 12 },
        { stuff: Materials.NavalShellPlating, count: 12 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.Conqueror, count: 1 },
      ]);
    });

    test("has only dry dock recipe (no mass production)", () => {
      expect(conquerorRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(conquerorRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 12 },
        { stuff: Materials.NavalShellPlating, count: 12 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(conquerorRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 36 },
        { stuff: Materials.NavalShellPlating, count: 36 },
      ]);
    });
  });

  describe('AC-b "Trident" (Submarine)', () => {
    let acbTridentRecipes: IRecipe[];
    let acbTridentRecipeTree: RecipeTree;

    beforeEach(() => {
      acbTridentRecipes = RecipiesByStuff.get(Vehicles.ACbTrident)!;
      acbTridentRecipeTree = {
        stuff: Vehicles.ACbTrident,
        selectedRecipe: acbTridentRecipes[0],
        recipes: acbTridentRecipes,
        required: [],
      };
    });

    test("has correct dry dock recipe requirements", () => {
      const recipe = acbTridentRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.NavalHullSegments, count: 15 },
        { stuff: Materials.NavalShellPlating, count: 15 },
      ]);
      expect(recipe.produced).toEqual([
        { stuff: Vehicles.ACbTrident, count: 1 },
      ]);
    });

    test("has only dry dock recipe (no mass production)", () => {
      expect(acbTridentRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(acbTridentRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 15 },
        { stuff: Materials.NavalShellPlating, count: 15 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(acbTridentRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 45 },
        { stuff: Materials.NavalShellPlating, count: 45 },
      ]);
    });
  });

  describe("Mercy (Aircraft Carrier)", () => {
    let mercyRecipes: IRecipe[];
    let mercyRecipeTree: RecipeTree;

    beforeEach(() => {
      mercyRecipes = RecipiesByStuff.get(Vehicles.Mercy)!;
      mercyRecipeTree = {
        stuff: Vehicles.Mercy,
        selectedRecipe: mercyRecipes[0],
        recipes: mercyRecipes,
        required: [],
      };
    });

    test("has correct dry dock recipe requirements", () => {
      const recipe = mercyRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.NavalHullSegments, count: 16 },
        { stuff: Materials.NavalShellPlating, count: 20 },
      ]);
      expect(recipe.produced).toEqual([{ stuff: Vehicles.Mercy, count: 1 }]);
    });

    test("has only dry dock recipe (no mass production)", () => {
      expect(mercyRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(mercyRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 16 },
        { stuff: Materials.NavalShellPlating, count: 20 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(mercyRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 48 },
        { stuff: Materials.NavalShellPlating, count: 60 },
      ]);
    });
  });

  describe("Poseidon (Aircraft Carrier)", () => {
    let poseidonRecipes: IRecipe[];
    let poseidonRecipeTree: RecipeTree;

    beforeEach(() => {
      poseidonRecipes = RecipiesByStuff.get(Vehicles.Poseidon)!;
      poseidonRecipeTree = {
        stuff: Vehicles.Poseidon,
        selectedRecipe: poseidonRecipes[0],
        recipes: poseidonRecipes,
        required: [],
      };
    });

    test("has correct dry dock recipe requirements", () => {
      const recipe = poseidonRecipes[0];
      expect(recipe.required).toEqual([
        { stuff: Materials.NavalHullSegments, count: 16 },
        { stuff: Materials.NavalShellPlating, count: 20 },
      ]);
      expect(recipe.produced).toEqual([{ stuff: Vehicles.Poseidon, count: 1 }]);
    });

    test("has only dry dock recipe (no mass production)", () => {
      expect(poseidonRecipes.length).toBe(1);
    });

    test("calculates components correctly for single unit", () => {
      const result = calculateComponents(poseidonRecipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 16 },
        { stuff: Materials.NavalShellPlating, count: 20 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const result = calculateComponents(poseidonRecipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.NavalHullSegments, count: 48 },
        { stuff: Materials.NavalShellPlating, count: 60 },
      ]);
    });
  });
});
