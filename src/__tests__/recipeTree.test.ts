import { Materials, RawResources, Vehicles } from "../lib/models";
import { RecipiesByStuff } from "../lib/recipes";
import {
  buildRecipeTree,
  findSubtree,
  selectRecipeAtPath,
} from "../lib/recipeTree";
import { calculateComponents } from "../lib/services/calculateComponents";

describe("buildRecipeTree", () => {
  test("returns undefined when Stuff has no recipes", () => {
    expect(buildRecipeTree("__no_such_stuff__")).toBeUndefined();
  });

  test("builds nested required trees using first recipes by default", () => {
    const tree = buildRecipeTree(Materials.BasicMaterials);
    expect(tree).toBeDefined();
    expect(tree!.stuff).toBe(Materials.BasicMaterials);
    expect(tree!.selectedRecipe).toBe(tree!.recipes[0]);
    expect(tree!.required).toHaveLength(1);
    expect(tree!.required[0].stuff).toBe(RawResources.Salvage);
    expect(tree!.required[0].required).toHaveLength(0);
  });

  test("selects a non-default root recipe while nesting first recipes", () => {
    const cmRecipes = RecipiesByStuff.get(Materials.ConstructionMaterials)!;
    const tree = buildRecipeTree(Materials.ConstructionMaterials, 1);
    expect(tree).toBeDefined();
    expect(tree!.selectedRecipe).toBe(cmRecipes[1]);
    expect(tree!.required[0].stuff).toBe(RawResources.Salvage);
    expect(tree!.required[0].selectedRecipe).toBe(
      RecipiesByStuff.get(RawResources.Salvage)![0]
    );
  });

  test("falls back to first recipe when recipeIndex is out of range", () => {
    const tree = buildRecipeTree(Materials.BasicMaterials, 99);
    expect(tree!.selectedRecipe).toBe(
      RecipiesByStuff.get(Materials.BasicMaterials)![0]
    );
  });

  test("produces trees that calculateComponents can walk", () => {
    const tree = buildRecipeTree(Vehicles.Javelin)!;
    const result = calculateComponents(tree, 1);
    expect(result.initial).toEqual([
      { stuff: Materials.RefinedMaterials, count: 55 },
    ]);
    expect(
      result.raw.find((e) => e.stuff === RawResources.Salvage)?.count
    ).toBeGreaterThan(0);
  });
});

describe("findSubtree", () => {
  test("returns the root when names match", () => {
    const tree = buildRecipeTree(Materials.BasicMaterials)!;
    expect(findSubtree(tree, Materials.BasicMaterials)).toBe(tree);
  });

  test("finds a nested required node by Stuff name", () => {
    const tree = buildRecipeTree(Materials.ProcessedConstructionMaterials)!;
    const cm = findSubtree(tree, Materials.ConstructionMaterials);
    expect(cm?.stuff).toBe(Materials.ConstructionMaterials);
  });

  test("returns undefined when Stuff is absent", () => {
    const tree = buildRecipeTree(Materials.BasicMaterials)!;
    expect(findSubtree(tree, Materials.RefinedMaterials)).toBeUndefined();
  });
});

describe("selectRecipeAtPath", () => {
  test("returns undefined for an empty or mismatched root path", () => {
    const tree = buildRecipeTree(Materials.BasicMaterials)!;
    const recipe = tree.recipes[0];
    expect(selectRecipeAtPath(tree, [], recipe)).toBeUndefined();
    expect(
      selectRecipeAtPath(tree, [Materials.ConstructionMaterials], recipe)
    ).toBeUndefined();
  });

  test("selects a recipe at the root and rebuilds required children", () => {
    const cmRecipes = RecipiesByStuff.get(Materials.ConstructionMaterials)!;
    const tree = buildRecipeTree(Materials.ConstructionMaterials)!;
    const updated = selectRecipeAtPath(
      tree,
      [Materials.ConstructionMaterials],
      cmRecipes[1]
    );

    expect(updated).toBeDefined();
    expect(updated!.selectedRecipe).toBe(cmRecipes[1]);
    expect(updated!.required[0].stuff).toBe(RawResources.Salvage);
    // Original tree is not mutated
    expect(tree.selectedRecipe).toBe(cmRecipes[0]);
  });

  test("selects a nested recipe via path without mutating siblings", () => {
    const cmRecipes = RecipiesByStuff.get(Materials.ConstructionMaterials)!;
    const costlyCm = cmRecipes[1];
    const tree = buildRecipeTree(Materials.ProcessedConstructionMaterials)!;
    const path = [
      Materials.ProcessedConstructionMaterials,
      Materials.ConstructionMaterials,
    ];

    const updated = selectRecipeAtPath(tree, path, costlyCm);
    expect(updated).toBeDefined();

    const nested = findSubtree(updated!, Materials.ConstructionMaterials)!;
    expect(nested.selectedRecipe).toBe(costlyCm);

    const originalNested = findSubtree(tree, Materials.ConstructionMaterials)!;
    expect(originalNested.selectedRecipe).toBe(cmRecipes[0]);
  });

  test("returns undefined when a path segment is missing", () => {
    const tree = buildRecipeTree(Materials.BasicMaterials)!;
    expect(
      selectRecipeAtPath(
        tree,
        [Materials.BasicMaterials, Materials.RefinedMaterials],
        tree.recipes[0]
      )
    ).toBeUndefined();
  });

  test("inventory credit path matches adjustReport selected-recipe behavior", () => {
    const cmRecipes = RecipiesByStuff.get(Materials.ConstructionMaterials)!;
    const costlyCm = cmRecipes[1];
    const tree = selectRecipeAtPath(
      buildRecipeTree(Materials.ProcessedConstructionMaterials)!,
      [
        Materials.ProcessedConstructionMaterials,
        Materials.ConstructionMaterials,
      ],
      costlyCm
    )!;

    const credit = findSubtree(tree, Materials.ConstructionMaterials)!;
    const saved = calculateComponents(credit, 1);
    expect(saved.raw.find((e) => e.stuff === RawResources.Salvage)?.count).toBe(
      25
    );
  });
});
