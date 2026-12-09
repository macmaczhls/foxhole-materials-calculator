/**
 * Tests for building packs (production + defence).
 */
import { Materials, RecipeTree, IRecipe, Buildings } from "../lib/models";
import { calculateComponents } from "../lib/services/calculateComponents";
import { RecipiesByStuff } from "../lib/recipes";
import {
  buildingRecipes,
  productionBuildingRecipes,
  defenceBuildingRecipes,
  ProductionBuildings,
} from "../lib/buildings";

const PLAYER_PRODUCTION_BUILDINGS = Object.values(ProductionBuildings);

const PRODUCTION_COSTS: Record<
  string,
  { material: Materials; count: number }
> = {
  [Buildings.MaterialsFactory]: {
    material: Materials.BasicMaterials,
    count: 200,
  },
  [Buildings.DieselPowerPlant]: {
    material: Materials.BasicMaterials,
    count: 150,
  },
  [Buildings.MetalworksFactory]: {
    material: Materials.ConstructionMaterials,
    count: 125,
  },
  [Buildings.SmallAssemblyStation]: {
    material: Materials.ConstructionMaterials,
    count: 75,
  },
  [Buildings.CoalRefinery]: {
    material: Materials.ConstructionMaterials,
    count: 50,
  },
  [Buildings.OilRefinery]: {
    material: Materials.ConstructionMaterials,
    count: 50,
  },
  [Buildings.InfantryKitFactory]: {
    material: Materials.ConstructionMaterials,
    count: 250,
  },
  [Buildings.AmmunitionFactory]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 25,
  },
  [Buildings.PowerStation]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 25,
  },
  [Buildings.AircraftMaintenanceFactory]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 250,
  },
  [Buildings.FieldModificationCenter]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 150,
  },
  [Buildings.LargeAssemblyStation]: {
    material: Materials.ProcessedConstructionMaterials,
    count: 250,
  },
  [Buildings.DryDock]: { material: Materials.RareAlloys, count: 35 },
  [Buildings.A0E9RocketPlatform]: {
    material: Materials.RareAlloys,
    count: 100,
  },
};

describe("Buildings", () => {
  describe("Recipe availability", () => {
    test("all player production buildings have recipes defined", () => {
      expect(PLAYER_PRODUCTION_BUILDINGS).toHaveLength(14);

      PLAYER_PRODUCTION_BUILDINGS.forEach((building) => {
        expect(RecipiesByStuff.has(building)).toBe(true);
        const recipes = RecipiesByStuff.get(building);
        expect(recipes).toBeDefined();
        expect(recipes!.length).toBe(1);
        expect(productionBuildingRecipes.has(building)).toBe(true);
        expect(buildingRecipes.has(building)).toBe(true);
      });
    });

    test("defence buildings remain registered", () => {
      expect(RecipiesByStuff.has(Buildings.WatchTower)).toBe(true);
      expect(defenceBuildingRecipes.has(Buildings.WatchTower)).toBe(true);
      expect(buildingRecipes.has(Buildings.WatchTower)).toBe(true);
    });
  });

  describe.each(PLAYER_PRODUCTION_BUILDINGS)(
    "%s (Production)",
    (buildingName) => {
      let recipes: IRecipe[];
      let recipeTree: RecipeTree;
      const cost = PRODUCTION_COSTS[buildingName];

      beforeEach(() => {
        recipes = RecipiesByStuff.get(buildingName)!;
        recipeTree = {
          stuff: buildingName,
          selectedRecipe: recipes[0],
          recipes,
          required: [],
        };
      });

      test("has correct construction recipe requirements", () => {
        expect(cost).toBeDefined();
        expect(recipes[0].required).toEqual([
          { stuff: cost.material, count: cost.count },
        ]);
        expect(recipes[0].produced).toEqual([
          { stuff: buildingName, count: 1 },
        ]);
      });

      test("calculates components for count 1 and 3", () => {
        expect(calculateComponents(recipeTree, 1).initial).toEqual([
          { stuff: cost.material, count: cost.count },
        ]);
        expect(calculateComponents(recipeTree, 3).initial).toEqual([
          { stuff: cost.material, count: cost.count * 3 },
        ]);
      });
    }
  );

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
