import { Materials, RecipeTree, IRecipe, Vehicles } from "../lib/models";
import { calculateComponents } from "../lib/services/calculateComponents";
import { RecipiesByStuff } from "../lib/recipes";
import { ProductionSites } from "../lib/productionSites";

describe("Battle Tanks", () => {
  describe("Recipe availability", () => {
    test("Flood Mk. I has recipes defined", () => {
      expect(RecipiesByStuff.has(Vehicles.FloodMkI)).toBe(true);
      const recipes = RecipiesByStuff.get(Vehicles.FloodMkI);
      expect(recipes).toBeDefined();
      expect(recipes!.length).toBe(1); // Only Large Assembly Station recipe
    });

    test("Flood Juggernaut Mk. VII has recipes defined", () => {
      expect(RecipiesByStuff.has(Vehicles.FloodJuggernautMkVII)).toBe(true);
      const recipes = RecipiesByStuff.get(Vehicles.FloodJuggernautMkVII);
      expect(recipes).toBeDefined();
      expect(recipes!.length).toBe(1); // Only Large Assembly Station recipe
    });

    test("Flood Mk. IX Stain has recipes defined", () => {
      expect(RecipiesByStuff.has(Vehicles.FloodMkIXStain)).toBe(true);
      const recipes = RecipiesByStuff.get(Vehicles.FloodMkIXStain);
      expect(recipes).toBeDefined();
      expect(recipes!.length).toBe(1); // Only Large Assembly Station recipe
    });

    test("Flood Veilcleave Mk. X has recipes defined", () => {
      expect(RecipiesByStuff.has(Vehicles.FloodVeilcleaveMkX)).toBe(true);
      const recipes = RecipiesByStuff.get(Vehicles.FloodVeilcleaveMkX);
      expect(recipes).toBeDefined();
      expect(recipes!.length).toBe(1); // Only Large Assembly Station recipe
    });

    test('Lance-50 "Lampades" has recipes defined', () => {
      expect(RecipiesByStuff.has(Vehicles.Lance50Lampades)).toBe(true);
      const recipes = RecipiesByStuff.get(Vehicles.Lance50Lampades);
      expect(recipes).toBeDefined();
      expect(recipes!.length).toBe(1); // Only Large Assembly Station recipe
    });

    test("Cullen Predator Mk. III has recipes defined", () => {
      expect(RecipiesByStuff.has(Vehicles.CullenPredatorMkIII)).toBe(true);
      const recipes = RecipiesByStuff.get(Vehicles.CullenPredatorMkIII);
      expect(recipes).toBeDefined();
      expect(recipes!.length).toBe(1); // Only Large Assembly Station recipe
    });

    test("Lance-36 has recipes defined", () => {
      expect(RecipiesByStuff.has(Vehicles.Lance36)).toBe(true);
      const recipes = RecipiesByStuff.get(Vehicles.Lance36);
      expect(recipes).toBeDefined();
      expect(recipes!.length).toBe(1); // Only Large Assembly Station recipe
    });
  });

  describe("Flood Mk. I", () => {
    let recipes: IRecipe[];

    beforeEach(() => {
      recipes = RecipiesByStuff.get(Vehicles.FloodMkI)!;
    });

    test("Large Assembly Station recipe requires correct materials", () => {
      const assemblyRecipe = recipes[0];
      expect(assemblyRecipe).toBeDefined();
      expect(assemblyRecipe.required).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 50 },
        { stuff: Materials.AssemblyMaterialsIII, count: 30 },
        { stuff: Materials.AssemblyMaterialsIV, count: 60 },
        { stuff: Materials.AssemblyMaterialsV, count: 35 },
      ]);
      expect(assemblyRecipe.produced).toEqual([
        { stuff: Vehicles.FloodMkI, count: 1 },
      ]);
    });

    test("does not require another vehicle as prerequisite", () => {
      recipes.forEach((recipe) => {
        const hasVehicleRequirement = recipe.required.some((req) =>
          Object.values(Vehicles).includes(req.stuff as Vehicles)
        );
        expect(hasVehicleRequirement).toBe(false);
      });
    });

    test("calculates components correctly for single unit", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodMkI,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 50 },
        { stuff: Materials.AssemblyMaterialsIII, count: 30 },
        { stuff: Materials.AssemblyMaterialsIV, count: 60 },
        { stuff: Materials.AssemblyMaterialsV, count: 35 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodMkI,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 150 },
        { stuff: Materials.AssemblyMaterialsIII, count: 90 },
        { stuff: Materials.AssemblyMaterialsIV, count: 180 },
        { stuff: Materials.AssemblyMaterialsV, count: 105 },
      ]);
    });

    test("all recipes produce Flood Mk. I", () => {
      recipes.forEach((recipe) => {
        expect(recipe.produced.length).toBe(1);
        expect(recipe.produced[0].stuff).toBe(Vehicles.FloodMkI);
      });
    });

    test("requires high-tier assembly materials", () => {
      const assemblyRecipe = recipes[0];
      const hasSteelConstruction = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );
      const hasAssemblyMaterialsIII = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsIII
      );
      const hasAssemblyMaterialsIV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsIV
      );
      const hasAssemblyMaterialsV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );

      expect(hasSteelConstruction).toBe(true);
      expect(hasAssemblyMaterialsIII).toBe(true);
      expect(hasAssemblyMaterialsIV).toBe(true);
      expect(hasAssemblyMaterialsV).toBe(true);
    });

    test("is a heavy battle tank requiring only advanced materials", () => {
      const assemblyRecipe = recipes[0];

      // Battle tanks should require only high-tier materials, no basic refined materials
      const hasRefinedMaterials = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.RefinedMaterials
      );
      expect(hasRefinedMaterials).toBe(false);

      // Should require steel construction materials (advanced armor)
      const hasSteel = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );
      expect(hasSteel).toBe(true);

      // Should require highest tier assembly materials
      const hasAssemblyV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );
      expect(hasAssemblyV).toBe(true);
    });

    test("Flood Mk. I can be calculated without errors", () => {
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodMkI,
        selectedRecipe: recipes[0],
        recipes: recipes,
        required: [],
      };

      expect(() => {
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
      }).not.toThrow();
    });

    test("requires most Assembly Materials IV among all tiers", () => {
      const assemblyRecipe = recipes[0];
      const am3Requirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.AssemblyMaterialsIII
      );
      const am4Requirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.AssemblyMaterialsIV
      );
      const am5Requirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );

      expect(am3Requirement).toBeDefined();
      expect(am4Requirement).toBeDefined();
      expect(am5Requirement).toBeDefined();

      // Assembly Materials IV should be the highest count (60)
      expect(am4Requirement!.count).toBe(60);
      expect(am4Requirement!.count).toBeGreaterThan(am3Requirement!.count);
      expect(am4Requirement!.count).toBeGreaterThan(am5Requirement!.count);
    });
  });

  describe("Flood Juggernaut Mk. VII", () => {
    let recipes: IRecipe[];

    beforeEach(() => {
      recipes = RecipiesByStuff.get(Vehicles.FloodJuggernautMkVII)!;
    });

    test("Large Assembly Station recipe requires correct materials", () => {
      const assemblyRecipe = recipes[0];
      expect(assemblyRecipe).toBeDefined();
      expect(assemblyRecipe.required).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 40 },
        { stuff: Materials.AssemblyMaterialsIII, count: 65 },
        { stuff: Materials.AssemblyMaterialsIV, count: 30 },
        { stuff: Materials.AssemblyMaterialsV, count: 45 },
      ]);
      expect(assemblyRecipe.produced).toEqual([
        { stuff: Vehicles.FloodJuggernautMkVII, count: 1 },
      ]);
    });

    test("does not require another vehicle as prerequisite", () => {
      recipes.forEach((recipe) => {
        const hasVehicleRequirement = recipe.required.some((req) =>
          Object.values(Vehicles).includes(req.stuff as Vehicles)
        );
        expect(hasVehicleRequirement).toBe(false);
      });
    });

    test("calculates components correctly for single unit", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodJuggernautMkVII,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 40 },
        { stuff: Materials.AssemblyMaterialsIII, count: 65 },
        { stuff: Materials.AssemblyMaterialsIV, count: 30 },
        { stuff: Materials.AssemblyMaterialsV, count: 45 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodJuggernautMkVII,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 120 },
        { stuff: Materials.AssemblyMaterialsIII, count: 195 },
        { stuff: Materials.AssemblyMaterialsIV, count: 90 },
        { stuff: Materials.AssemblyMaterialsV, count: 135 },
      ]);
    });

    test("all recipes produce Flood Juggernaut Mk. VII", () => {
      recipes.forEach((recipe) => {
        expect(recipe.produced.length).toBe(1);
        expect(recipe.produced[0].stuff).toBe(Vehicles.FloodJuggernautMkVII);
      });
    });

    test("requires high-tier assembly materials", () => {
      const assemblyRecipe = recipes[0];
      const hasSteelConstruction = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );
      const hasAssemblyMaterialsIII = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsIII
      );
      const hasAssemblyMaterialsIV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsIV
      );
      const hasAssemblyMaterialsV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );

      expect(hasSteelConstruction).toBe(true);
      expect(hasAssemblyMaterialsIII).toBe(true);
      expect(hasAssemblyMaterialsIV).toBe(true);
      expect(hasAssemblyMaterialsV).toBe(true);
    });

    test("is a heavy battle tank requiring only advanced materials", () => {
      const assemblyRecipe = recipes[0];

      // Battle tanks should require only high-tier materials, no basic refined materials
      const hasRefinedMaterials = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.RefinedMaterials
      );
      expect(hasRefinedMaterials).toBe(false);

      // Should require steel construction materials (advanced armor)
      const hasSteel = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );
      expect(hasSteel).toBe(true);

      // Should require highest tier assembly materials
      const hasAssemblyV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );
      expect(hasAssemblyV).toBe(true);
    });

    test("Flood Juggernaut Mk. VII can be calculated without errors", () => {
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodJuggernautMkVII,
        selectedRecipe: recipes[0],
        recipes: recipes,
        required: [],
      };

      expect(() => {
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
      }).not.toThrow();
    });

    test("requires significant steel construction materials for heavy armor", () => {
      const assemblyRecipe = recipes[0];
      const steelRequirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );

      expect(steelRequirement).toBeDefined();
      expect(steelRequirement!.count).toBe(40);
    });

    test("requires most Assembly Materials III among all tiers", () => {
      const assemblyRecipe = recipes[0];
      const am3Requirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.AssemblyMaterialsIII
      );
      const am4Requirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.AssemblyMaterialsIV
      );
      const am5Requirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );

      expect(am3Requirement).toBeDefined();
      expect(am4Requirement).toBeDefined();
      expect(am5Requirement).toBeDefined();

      // Assembly Materials III should be the highest count (65)
      expect(am3Requirement!.count).toBe(65);
      expect(am3Requirement!.count).toBeGreaterThan(am4Requirement!.count);
      expect(am3Requirement!.count).toBeGreaterThan(am5Requirement!.count);
    });
  });

  describe("Flood Mk. IX Stain", () => {
    let recipes: IRecipe[];

    beforeEach(() => {
      recipes = RecipiesByStuff.get(Vehicles.FloodMkIXStain)!;
    });

    test("Large Assembly Station recipe requires correct materials", () => {
      const assemblyRecipe = recipes[0];
      expect(assemblyRecipe).toBeDefined();
      expect(assemblyRecipe.required).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 150 },
        { stuff: Materials.AssemblyMaterialsIII, count: 65 },
        { stuff: Materials.AssemblyMaterialsIV, count: 40 },
        { stuff: Materials.AssemblyMaterialsV, count: 85 },
      ]);
      expect(assemblyRecipe.produced).toEqual([
        { stuff: Vehicles.FloodMkIXStain, count: 1 },
      ]);
    });

    test("does not require another vehicle as prerequisite", () => {
      recipes.forEach((recipe) => {
        const hasVehicleRequirement = recipe.required.some((req) =>
          Object.values(Vehicles).includes(req.stuff as Vehicles)
        );
        expect(hasVehicleRequirement).toBe(false);
      });
    });

    test("calculates components correctly for single unit", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodMkIXStain,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 150 },
        { stuff: Materials.AssemblyMaterialsIII, count: 65 },
        { stuff: Materials.AssemblyMaterialsIV, count: 40 },
        { stuff: Materials.AssemblyMaterialsV, count: 85 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodMkIXStain,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 2);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 300 },
        { stuff: Materials.AssemblyMaterialsIII, count: 130 },
        { stuff: Materials.AssemblyMaterialsIV, count: 80 },
        { stuff: Materials.AssemblyMaterialsV, count: 170 },
      ]);
    });

    test("all recipes produce Flood Mk. IX Stain", () => {
      recipes.forEach((recipe) => {
        expect(recipe.produced.length).toBe(1);
        expect(recipe.produced[0].stuff).toBe(Vehicles.FloodMkIXStain);
      });
    });

    test("requires high-tier assembly materials", () => {
      const assemblyRecipe = recipes[0];
      const hasSteelConstruction = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );
      const hasAssemblyMaterialsIII = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsIII
      );
      const hasAssemblyMaterialsIV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsIV
      );
      const hasAssemblyMaterialsV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );

      expect(hasSteelConstruction).toBe(true);
      expect(hasAssemblyMaterialsIII).toBe(true);
      expect(hasAssemblyMaterialsIV).toBe(true);
      expect(hasAssemblyMaterialsV).toBe(true);
    });

    test("is a heavy battle tank requiring only advanced materials", () => {
      const assemblyRecipe = recipes[0];

      // Battle tanks should require only high-tier materials, no basic refined materials
      const hasRefinedMaterials = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.RefinedMaterials
      );
      expect(hasRefinedMaterials).toBe(false);

      // Should require steel construction materials (advanced armor)
      const hasSteel = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );
      expect(hasSteel).toBe(true);

      // Should require highest tier assembly materials
      const hasAssemblyV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );
      expect(hasAssemblyV).toBe(true);
    });

    test("Flood Mk. IX Stain can be calculated without errors", () => {
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodMkIXStain,
        selectedRecipe: recipes[0],
        recipes: recipes,
        required: [],
      };

      expect(() => {
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
      }).not.toThrow();
    });

    test("requires significant steel construction materials for heavy armor", () => {
      const assemblyRecipe = recipes[0];
      const steelRequirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );

      expect(steelRequirement).toBeDefined();
      expect(steelRequirement!.count).toBe(150);
    });

    test("requires most Assembly Materials V among all tiers", () => {
      const assemblyRecipe = recipes[0];
      const am3Requirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.AssemblyMaterialsIII
      );
      const am4Requirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.AssemblyMaterialsIV
      );
      const am5Requirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );

      expect(am3Requirement).toBeDefined();
      expect(am4Requirement).toBeDefined();
      expect(am5Requirement).toBeDefined();

      // Assembly Materials V should be the highest count among assembly materials (85)
      expect(am5Requirement!.count).toBe(85);
      expect(am5Requirement!.count).toBeGreaterThan(am3Requirement!.count);
      expect(am5Requirement!.count).toBeGreaterThan(am4Requirement!.count);
    });
  });

  describe("Flood Veilcleave Mk. X", () => {
    let recipes: IRecipe[];

    beforeEach(() => {
      recipes = RecipiesByStuff.get(Vehicles.FloodVeilcleaveMkX)!;
    });

    test("Large Assembly Station recipe requires correct materials", () => {
      const assemblyRecipe = recipes[0];
      expect(assemblyRecipe).toBeDefined();
      expect(assemblyRecipe.required).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 75 },
        { stuff: Materials.AssemblyMaterialsIII, count: 80 },
        { stuff: Materials.AssemblyMaterialsIV, count: 65 },
        { stuff: Materials.AssemblyMaterialsV, count: 70 },
      ]);
      expect(assemblyRecipe.produced).toEqual([
        { stuff: Vehicles.FloodVeilcleaveMkX, count: 1 },
      ]);
      expect(assemblyRecipe.productionSite).toBe(
        ProductionSites.LargeAssemblyStation
      );
      expect(assemblyRecipe.powerMw).toBe(8);
    });

    test("does not require another vehicle as prerequisite", () => {
      recipes.forEach((recipe) => {
        const hasVehicleRequirement = recipe.required.some((req) =>
          Object.values(Vehicles).includes(req.stuff as Vehicles)
        );
        expect(hasVehicleRequirement).toBe(false);
      });
    });

    test("calculates components correctly for single unit", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodVeilcleaveMkX,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 75 },
        { stuff: Materials.AssemblyMaterialsIII, count: 80 },
        { stuff: Materials.AssemblyMaterialsIV, count: 65 },
        { stuff: Materials.AssemblyMaterialsV, count: 70 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodVeilcleaveMkX,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 2);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 150 },
        { stuff: Materials.AssemblyMaterialsIII, count: 160 },
        { stuff: Materials.AssemblyMaterialsIV, count: 130 },
        { stuff: Materials.AssemblyMaterialsV, count: 140 },
      ]);
    });

    test("all recipes produce Flood Veilcleave Mk. X", () => {
      recipes.forEach((recipe) => {
        expect(recipe.produced.length).toBe(1);
        expect(recipe.produced[0].stuff).toBe(Vehicles.FloodVeilcleaveMkX);
      });
    });

    test("Flood Veilcleave Mk. X can be calculated without errors", () => {
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodVeilcleaveMkX,
        selectedRecipe: recipes[0],
        recipes: recipes,
        required: [],
      };

      expect(() => {
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
      }).not.toThrow();
    });

    test("Large Assembly Station is the only production method", () => {
      expect(recipes.length).toBe(1);
      expect(recipes[0].produced[0].count).toBe(1);
    });
  });

  describe('Lance-50 "Lampades"', () => {
    let recipes: IRecipe[];

    beforeEach(() => {
      recipes = RecipiesByStuff.get(Vehicles.Lance50Lampades)!;
    });

    test("Large Assembly Station recipe requires correct materials", () => {
      const assemblyRecipe = recipes[0];
      expect(assemblyRecipe).toBeDefined();
      expect(assemblyRecipe.required).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 75 },
        { stuff: Materials.AssemblyMaterialsIII, count: 80 },
        { stuff: Materials.AssemblyMaterialsIV, count: 65 },
        { stuff: Materials.AssemblyMaterialsV, count: 70 },
      ]);
      expect(assemblyRecipe.produced).toEqual([
        { stuff: Vehicles.Lance50Lampades, count: 1 },
      ]);
      expect(assemblyRecipe.productionSite).toBe(
        ProductionSites.LargeAssemblyStation
      );
      expect(assemblyRecipe.powerMw).toBe(8);
    });

    test("does not require another vehicle as prerequisite", () => {
      recipes.forEach((recipe) => {
        const hasVehicleRequirement = recipe.required.some((req) =>
          Object.values(Vehicles).includes(req.stuff as Vehicles)
        );
        expect(hasVehicleRequirement).toBe(false);
      });
    });

    test("calculates components correctly for single unit", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.Lance50Lampades,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 75 },
        { stuff: Materials.AssemblyMaterialsIII, count: 80 },
        { stuff: Materials.AssemblyMaterialsIV, count: 65 },
        { stuff: Materials.AssemblyMaterialsV, count: 70 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.Lance50Lampades,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 2);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 150 },
        { stuff: Materials.AssemblyMaterialsIII, count: 160 },
        { stuff: Materials.AssemblyMaterialsIV, count: 130 },
        { stuff: Materials.AssemblyMaterialsV, count: 140 },
      ]);
    });

    test('all recipes produce Lance-50 "Lampades"', () => {
      recipes.forEach((recipe) => {
        expect(recipe.produced.length).toBe(1);
        expect(recipe.produced[0].stuff).toBe(Vehicles.Lance50Lampades);
      });
    });

    test('Lance-50 "Lampades" can be calculated without errors', () => {
      const recipeTree: RecipeTree = {
        stuff: Vehicles.Lance50Lampades,
        selectedRecipe: recipes[0],
        recipes: recipes,
        required: [],
      };

      expect(() => {
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
      }).not.toThrow();
    });

    test("Large Assembly Station is the only production method", () => {
      expect(recipes.length).toBe(1);
      expect(recipes[0].produced[0].count).toBe(1);
    });
  });

  describe("Recipe integration", () => {
    test("Flood Mk. I is correctly integrated into recipe system", () => {
      const recipes = RecipiesByStuff.get(Vehicles.FloodMkI)!;
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodMkI,
        selectedRecipe: recipes[0],
        recipes: recipes,
        required: [],
      };

      expect(() => {
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
        expect(result.initial.length).toBe(4); // Should have exactly 4 material types
      }).not.toThrow();
    });

    test("Flood Juggernaut Mk. VII is correctly integrated into recipe system", () => {
      const recipes = RecipiesByStuff.get(Vehicles.FloodJuggernautMkVII)!;
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodJuggernautMkVII,
        selectedRecipe: recipes[0],
        recipes: recipes,
        required: [],
      };

      expect(() => {
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
        expect(result.initial.length).toBe(4); // Should have exactly 4 material types
      }).not.toThrow();
    });

    test("Flood Mk. IX Stain is correctly integrated into recipe system", () => {
      const recipes = RecipiesByStuff.get(Vehicles.FloodMkIXStain)!;
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodMkIXStain,
        selectedRecipe: recipes[0],
        recipes: recipes,
        required: [],
      };

      expect(() => {
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
        expect(result.initial.length).toBe(4); // Should have exactly 4 material types
      }).not.toThrow();
    });

    test("Flood Veilcleave Mk. X is correctly integrated into recipe system", () => {
      const recipes = RecipiesByStuff.get(Vehicles.FloodVeilcleaveMkX)!;
      const recipeTree: RecipeTree = {
        stuff: Vehicles.FloodVeilcleaveMkX,
        selectedRecipe: recipes[0],
        recipes: recipes,
        required: [],
      };

      expect(() => {
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
        expect(result.initial.length).toBe(4); // Should have exactly 4 material types
      }).not.toThrow();
    });

    test('Lance-50 "Lampades" is correctly integrated into recipe system', () => {
      const recipes = RecipiesByStuff.get(Vehicles.Lance50Lampades)!;
      const recipeTree: RecipeTree = {
        stuff: Vehicles.Lance50Lampades,
        selectedRecipe: recipes[0],
        recipes: recipes,
        required: [],
      };

      expect(() => {
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
        expect(result.initial.length).toBe(4); // Should have exactly 4 material types
      }).not.toThrow();
    });

    test("Large Assembly Station is the only production method for Flood Mk. I", () => {
      const recipes = RecipiesByStuff.get(Vehicles.FloodMkI)!;

      // Battle tanks can only be produced at Large Assembly Station
      // No garage or mass production factory recipes
      expect(recipes.length).toBe(1);
      expect(recipes[0].produced[0].count).toBe(1);
    });

    test("Large Assembly Station is the only production method for Flood Juggernaut Mk. VII", () => {
      const recipes = RecipiesByStuff.get(Vehicles.FloodJuggernautMkVII)!;

      // Battle tanks can only be produced at Large Assembly Station
      // No garage or mass production factory recipes
      expect(recipes.length).toBe(1);
      expect(recipes[0].produced[0].count).toBe(1);
    });

    test("Large Assembly Station is the only production method for Flood Mk. IX Stain", () => {
      const recipes = RecipiesByStuff.get(Vehicles.FloodMkIXStain)!;

      // Battle tanks can only be produced at Large Assembly Station
      // No garage or mass production factory recipes
      expect(recipes.length).toBe(1);
      expect(recipes[0].produced[0].count).toBe(1);
    });

    test("Large Assembly Station is the only production method for Flood Veilcleave Mk. X", () => {
      const recipes = RecipiesByStuff.get(Vehicles.FloodVeilcleaveMkX)!;

      // Battle tanks can only be produced at Large Assembly Station
      // No garage or mass production factory recipes
      expect(recipes.length).toBe(1);
      expect(recipes[0].produced[0].count).toBe(1);
    });

    test('Large Assembly Station is the only production method for Lance-50 "Lampades"', () => {
      const recipes = RecipiesByStuff.get(Vehicles.Lance50Lampades)!;

      // Battle tanks can only be produced at Large Assembly Station
      // No garage or mass production factory recipes
      expect(recipes.length).toBe(1);
      expect(recipes[0].produced[0].count).toBe(1);
    });
  });

  describe("Cullen Predator Mk. III", () => {
    let recipes: IRecipe[];

    beforeEach(() => {
      recipes = RecipiesByStuff.get(Vehicles.CullenPredatorMkIII)!;
    });

    test("Large Assembly Station recipe requires correct materials", () => {
      const assemblyRecipe = recipes[0];
      expect(assemblyRecipe).toBeDefined();
      expect(assemblyRecipe.required).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 275 },
        { stuff: Materials.AssemblyMaterialsIII, count: 105 },
        { stuff: Materials.AssemblyMaterialsIV, count: 95 },
        { stuff: Materials.AssemblyMaterialsV, count: 105 },
        { stuff: Materials.RareAlloys, count: 3 },
      ]);
      expect(assemblyRecipe.produced).toEqual([
        { stuff: Vehicles.CullenPredatorMkIII, count: 1 },
      ]);
    });

    test("does not require another vehicle as prerequisite", () => {
      recipes.forEach((recipe) => {
        const hasVehicleRequirement = recipe.required.some((req) =>
          Object.values(Vehicles).includes(req.stuff as Vehicles)
        );
        expect(hasVehicleRequirement).toBe(false);
      });
    });

    test("calculates components correctly for single unit", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.CullenPredatorMkIII,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 275 },
        { stuff: Materials.AssemblyMaterialsIII, count: 105 },
        { stuff: Materials.AssemblyMaterialsIV, count: 95 },
        { stuff: Materials.AssemblyMaterialsV, count: 105 },
        { stuff: Materials.RareAlloys, count: 3 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.CullenPredatorMkIII,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 2);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 550 },
        { stuff: Materials.AssemblyMaterialsIII, count: 210 },
        { stuff: Materials.AssemblyMaterialsIV, count: 190 },
        { stuff: Materials.AssemblyMaterialsV, count: 210 },
        { stuff: Materials.RareAlloys, count: 6 },
      ]);
    });

    test("all recipes produce Cullen Predator Mk. III", () => {
      recipes.forEach((recipe) => {
        expect(recipe.produced.length).toBe(1);
        expect(recipe.produced[0].stuff).toBe(Vehicles.CullenPredatorMkIII);
      });
    });

    test("requires high-tier assembly materials and rare alloys", () => {
      const assemblyRecipe = recipes[0];
      const hasSteelConstruction = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );
      const hasAssemblyMaterialsIII = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsIII
      );
      const hasAssemblyMaterialsIV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsIV
      );
      const hasAssemblyMaterialsV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );
      const hasRareAlloys = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.RareAlloys
      );

      expect(hasSteelConstruction).toBe(true);
      expect(hasAssemblyMaterialsIII).toBe(true);
      expect(hasAssemblyMaterialsIV).toBe(true);
      expect(hasAssemblyMaterialsV).toBe(true);
      expect(hasRareAlloys).toBe(true);
    });

    test("is a super tank requiring rare alloys", () => {
      const assemblyRecipe = recipes[0];

      // Super tanks should require rare alloys (unlike regular battle tanks)
      const rareAlloysRequirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.RareAlloys
      );
      expect(rareAlloysRequirement).toBeDefined();
      expect(rareAlloysRequirement!.count).toBe(3);
    });

    test("Cullen Predator Mk. III can be calculated without errors", () => {
      const recipeTree: RecipeTree = {
        stuff: Vehicles.CullenPredatorMkIII,
        selectedRecipe: recipes[0],
        recipes: recipes,
        required: [],
      };

      expect(() => {
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
      }).not.toThrow();
    });

    test("requires very high steel construction materials for super heavy armor", () => {
      const assemblyRecipe = recipes[0];
      const steelRequirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );

      expect(steelRequirement).toBeDefined();
      expect(steelRequirement!.count).toBe(275);
    });

    test("has 5 different material requirements", () => {
      const assemblyRecipe = recipes[0];
      expect(assemblyRecipe.required.length).toBe(5);
    });

    test("Large Assembly Station is the only production method", () => {
      // Super tanks can only be produced at Large Assembly Station
      // No garage or mass production factory recipes
      expect(recipes.length).toBe(1);
      expect(recipes[0].produced[0].count).toBe(1);
    });
  });

  describe("Lance-25 Hasta", () => {
    let recipes: IRecipe[];

    beforeEach(() => {
      recipes = RecipiesByStuff.get(Vehicles.Lance25Hasta)!;
    });

    test("has recipes defined", () => {
      expect(RecipiesByStuff.has(Vehicles.Lance25Hasta)).toBe(true);
      expect(recipes).toBeDefined();
      expect(recipes!.length).toBe(1); // Only Large Assembly Station recipe
    });

    test("Large Assembly Station recipe requires correct materials", () => {
      const assemblyRecipe = recipes[0];
      expect(assemblyRecipe).toBeDefined();
      expect(assemblyRecipe.required).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 60 },
        { stuff: Materials.AssemblyMaterialsIII, count: 65 },
        { stuff: Materials.AssemblyMaterialsIV, count: 45 },
        { stuff: Materials.AssemblyMaterialsV, count: 65 },
      ]);
      expect(assemblyRecipe.produced).toEqual([
        { stuff: Vehicles.Lance25Hasta, count: 1 },
      ]);
    });

    test("does not require another vehicle as prerequisite", () => {
      recipes.forEach((recipe) => {
        const hasVehicleRequirement = recipe.required.some((req) =>
          Object.values(Vehicles).includes(req.stuff as Vehicles)
        );
        expect(hasVehicleRequirement).toBe(false);
      });
    });

    test("calculates components correctly for single unit", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.Lance25Hasta,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 60 },
        { stuff: Materials.AssemblyMaterialsIII, count: 65 },
        { stuff: Materials.AssemblyMaterialsIV, count: 45 },
        { stuff: Materials.AssemblyMaterialsV, count: 65 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.Lance25Hasta,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 180 },
        { stuff: Materials.AssemblyMaterialsIII, count: 195 },
        { stuff: Materials.AssemblyMaterialsIV, count: 135 },
        { stuff: Materials.AssemblyMaterialsV, count: 195 },
      ]);
    });

    test("all recipes produce Lance-25 Hasta", () => {
      recipes.forEach((recipe) => {
        expect(recipe.produced.length).toBe(1);
        expect(recipe.produced[0].stuff).toBe(Vehicles.Lance25Hasta);
      });
    });

    test("requires high-tier assembly materials", () => {
      const assemblyRecipe = recipes[0];
      const hasSteelConstruction = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );
      const hasAssemblyMaterialsIII = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsIII
      );
      const hasAssemblyMaterialsIV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsIV
      );
      const hasAssemblyMaterialsV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );

      expect(hasSteelConstruction).toBe(true);
      expect(hasAssemblyMaterialsIII).toBe(true);
      expect(hasAssemblyMaterialsIV).toBe(true);
      expect(hasAssemblyMaterialsV).toBe(true);
    });

    test("is a battle tank destroyer requiring only advanced materials", () => {
      const assemblyRecipe = recipes[0];

      // Battle tank destroyers should require only high-tier materials, no basic refined materials
      const hasRefinedMaterials = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.RefinedMaterials
      );
      expect(hasRefinedMaterials).toBe(false);

      // Should require steel construction materials (advanced armor)
      const hasSteel = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );
      expect(hasSteel).toBe(true);

      // Should require highest tier assembly materials
      const hasAssemblyV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );
      expect(hasAssemblyV).toBe(true);
    });

    test("Lance-25 Hasta can be calculated without errors", () => {
      const recipeTree: RecipeTree = {
        stuff: Vehicles.Lance25Hasta,
        selectedRecipe: recipes[0],
        recipes: recipes,
        required: [],
      };

      expect(() => {
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
      }).not.toThrow();
    });

    test("requires 60 steel construction materials for heavy armor", () => {
      const assemblyRecipe = recipes[0];
      const steelRequirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );

      expect(steelRequirement).toBeDefined();
      expect(steelRequirement!.count).toBe(60);
    });

    test("has 4 different material requirements", () => {
      const assemblyRecipe = recipes[0];
      expect(assemblyRecipe.required.length).toBe(4);
    });

    test("Large Assembly Station is the only production method", () => {
      // Battle tank destroyers can only be produced at Large Assembly Station
      // No garage or mass production factory recipes
      expect(recipes.length).toBe(1);
      expect(recipes[0].produced[0].count).toBe(1);
    });
  });

  describe("Lance-36", () => {
    let recipes: IRecipe[];

    beforeEach(() => {
      recipes = RecipiesByStuff.get(Vehicles.Lance36)!;
    });

    test("has recipes defined", () => {
      expect(RecipiesByStuff.has(Vehicles.Lance36)).toBe(true);
      expect(recipes).toBeDefined();
      expect(recipes!.length).toBe(1); // Only Large Assembly Station recipe
    });

    test("Large Assembly Station recipe requires correct materials", () => {
      const assemblyRecipe = recipes[0];
      expect(assemblyRecipe).toBeDefined();
      expect(assemblyRecipe.required).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 50 },
        { stuff: Materials.AssemblyMaterialsIII, count: 30 },
        { stuff: Materials.AssemblyMaterialsIV, count: 60 },
        { stuff: Materials.AssemblyMaterialsV, count: 35 },
      ]);
      expect(assemblyRecipe.produced).toEqual([
        { stuff: Vehicles.Lance36, count: 1 },
      ]);
    });

    test("does not require another vehicle as prerequisite", () => {
      recipes.forEach((recipe) => {
        const hasVehicleRequirement = recipe.required.some((req) =>
          Object.values(Vehicles).includes(req.stuff as Vehicles)
        );
        expect(hasVehicleRequirement).toBe(false);
      });
    });

    test("calculates components correctly for single unit", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.Lance36,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 50 },
        { stuff: Materials.AssemblyMaterialsIII, count: 30 },
        { stuff: Materials.AssemblyMaterialsIV, count: 60 },
        { stuff: Materials.AssemblyMaterialsV, count: 35 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.Lance36,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 150 },
        { stuff: Materials.AssemblyMaterialsIII, count: 90 },
        { stuff: Materials.AssemblyMaterialsIV, count: 180 },
        { stuff: Materials.AssemblyMaterialsV, count: 105 },
      ]);
    });

    test("all recipes produce Lance-36", () => {
      recipes.forEach((recipe) => {
        expect(recipe.produced.length).toBe(1);
        expect(recipe.produced[0].stuff).toBe(Vehicles.Lance36);
      });
    });

    test("requires high-tier assembly materials", () => {
      const assemblyRecipe = recipes[0];
      const hasSteelConstruction = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );
      const hasAssemblyMaterialsIII = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsIII
      );
      const hasAssemblyMaterialsIV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsIV
      );
      const hasAssemblyMaterialsV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );

      expect(hasSteelConstruction).toBe(true);
      expect(hasAssemblyMaterialsIII).toBe(true);
      expect(hasAssemblyMaterialsIV).toBe(true);
      expect(hasAssemblyMaterialsV).toBe(true);
    });

    test("is a battle tank requiring only advanced materials", () => {
      const assemblyRecipe = recipes[0];

      // Battle tanks should require only high-tier materials, no basic refined materials
      const hasRefinedMaterials = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.RefinedMaterials
      );
      expect(hasRefinedMaterials).toBe(false);

      // Should require steel construction materials (advanced armor)
      const hasSteel = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );
      expect(hasSteel).toBe(true);

      // Should require highest tier assembly materials
      const hasAssemblyV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );
      expect(hasAssemblyV).toBe(true);
    });

    test("Lance-36 can be calculated without errors", () => {
      const recipeTree: RecipeTree = {
        stuff: Vehicles.Lance36,
        selectedRecipe: recipes[0],
        recipes: recipes,
        required: [],
      };

      expect(() => {
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
      }).not.toThrow();
    });

    test("requires 50 steel construction materials for heavy armor", () => {
      const assemblyRecipe = recipes[0];
      const steelRequirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );

      expect(steelRequirement).toBeDefined();
      expect(steelRequirement!.count).toBe(50);
    });

    test("has 4 different material requirements", () => {
      const assemblyRecipe = recipes[0];
      expect(assemblyRecipe.required.length).toBe(4);
    });

    test("Large Assembly Station is the only production method", () => {
      // Battle tanks can only be produced at Large Assembly Station
      // No garage or mass production factory recipes
      expect(recipes.length).toBe(1);
      expect(recipes[0].produced[0].count).toBe(1);
    });

    test("requires most Assembly Materials IV among all tiers", () => {
      const assemblyRecipe = recipes[0];
      const am3Requirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.AssemblyMaterialsIII
      );
      const am4Requirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.AssemblyMaterialsIV
      );
      const am5Requirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );

      expect(am3Requirement).toBeDefined();
      expect(am4Requirement).toBeDefined();
      expect(am5Requirement).toBeDefined();

      // Assembly Materials IV should be the highest count (60)
      expect(am4Requirement!.count).toBe(60);
      expect(am4Requirement!.count).toBeGreaterThan(am3Requirement!.count);
      expect(am4Requirement!.count).toBeGreaterThan(am5Requirement!.count);
    });
  });

  describe("Lance-46 Sarissa", () => {
    let recipes: IRecipe[];

    beforeEach(() => {
      recipes = RecipiesByStuff.get(Vehicles.Lance46Sarissa)!;
    });

    test("has recipes defined", () => {
      expect(RecipiesByStuff.has(Vehicles.Lance46Sarissa)).toBe(true);
      expect(recipes).toBeDefined();
      expect(recipes!.length).toBe(1); // Only Large Assembly Station recipe
    });

    test("Large Assembly Station recipe requires correct materials", () => {
      const assemblyRecipe = recipes[0];
      expect(assemblyRecipe).toBeDefined();
      expect(assemblyRecipe.required).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 150 },
        { stuff: Materials.AssemblyMaterialsIII, count: 65 },
        { stuff: Materials.AssemblyMaterialsIV, count: 40 },
        { stuff: Materials.AssemblyMaterialsV, count: 85 },
      ]);
      expect(assemblyRecipe.produced).toEqual([
        { stuff: Vehicles.Lance46Sarissa, count: 1 },
      ]);
    });

    test("does not require another vehicle as prerequisite", () => {
      recipes.forEach((recipe) => {
        const hasVehicleRequirement = recipe.required.some((req) =>
          Object.values(Vehicles).includes(req.stuff as Vehicles)
        );
        expect(hasVehicleRequirement).toBe(false);
      });
    });

    test("calculates components correctly for single unit", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.Lance46Sarissa,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 1);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 150 },
        { stuff: Materials.AssemblyMaterialsIII, count: 65 },
        { stuff: Materials.AssemblyMaterialsIV, count: 40 },
        { stuff: Materials.AssemblyMaterialsV, count: 85 },
      ]);
    });

    test("calculates components correctly for multiple units", () => {
      const assemblyRecipe = recipes[0];
      const recipeTree: RecipeTree = {
        stuff: Vehicles.Lance46Sarissa,
        selectedRecipe: assemblyRecipe,
        recipes: recipes,
        required: [],
      };

      const result = calculateComponents(recipeTree, 3);

      expect(result.initial).toEqual([
        { stuff: Materials.SteelConstructionMaterials, count: 450 },
        { stuff: Materials.AssemblyMaterialsIII, count: 195 },
        { stuff: Materials.AssemblyMaterialsIV, count: 120 },
        { stuff: Materials.AssemblyMaterialsV, count: 255 },
      ]);
    });

    test("all recipes produce Lance-46 Sarissa", () => {
      recipes.forEach((recipe) => {
        expect(recipe.produced.length).toBe(1);
        expect(recipe.produced[0].stuff).toBe(Vehicles.Lance46Sarissa);
      });
    });

    test("requires high-tier assembly materials", () => {
      const assemblyRecipe = recipes[0];
      const hasSteelConstruction = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );
      const hasAssemblyMaterialsIII = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsIII
      );
      const hasAssemblyMaterialsIV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsIV
      );
      const hasAssemblyMaterialsV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );

      expect(hasSteelConstruction).toBe(true);
      expect(hasAssemblyMaterialsIII).toBe(true);
      expect(hasAssemblyMaterialsIV).toBe(true);
      expect(hasAssemblyMaterialsV).toBe(true);
    });

    test("is a battle tank SPG requiring only advanced materials", () => {
      const assemblyRecipe = recipes[0];

      // Battle tank SPGs should require only high-tier materials, no basic refined materials
      const hasRefinedMaterials = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.RefinedMaterials
      );
      expect(hasRefinedMaterials).toBe(false);

      // Should require steel construction materials (advanced armor)
      const hasSteel = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );
      expect(hasSteel).toBe(true);

      // Should require highest tier assembly materials
      const hasAssemblyV = assemblyRecipe.required.some(
        (req) => req.stuff === Materials.AssemblyMaterialsV
      );
      expect(hasAssemblyV).toBe(true);
    });

    test("Lance-46 Sarissa can be calculated without errors", () => {
      const recipeTree: RecipeTree = {
        stuff: Vehicles.Lance46Sarissa,
        selectedRecipe: recipes[0],
        recipes: recipes,
        required: [],
      };

      expect(() => {
        const result = calculateComponents(recipeTree, 1);
        expect(result.initial.length).toBeGreaterThan(0);
      }).not.toThrow();
    });

    test("requires 150 steel construction materials for heavy armor", () => {
      const assemblyRecipe = recipes[0];
      const steelRequirement = assemblyRecipe.required.find(
        (req) => req.stuff === Materials.SteelConstructionMaterials
      );

      expect(steelRequirement).toBeDefined();
      expect(steelRequirement!.count).toBe(150);
    });

    test("has 4 different material requirements", () => {
      const assemblyRecipe = recipes[0];
      expect(assemblyRecipe.required.length).toBe(4);
    });

    test("Large Assembly Station is the only production method", () => {
      // Battle tank SPGs can only be produced at Large Assembly Station
      // No garage or mass production factory recipes
      expect(recipes.length).toBe(1);
      expect(recipes[0].produced[0].count).toBe(1);
    });
  });
});
