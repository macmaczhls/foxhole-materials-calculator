import { IRecipe, RecipeTree } from "./models";
import { RecipiesByStuff } from "./recipes";

const findRecipes = (stuffName: string): IRecipe[] =>
  RecipiesByStuff.get(stuffName) ?? [];

/**
 * Build a RecipeTree for Stuff from RecipiesByStuff.
 * Uses `recipeIndex` at the root; nested levels always take the first recipe.
 * Returns undefined when Stuff has no recipes.
 */
export function buildRecipeTree(
  targetStuff: string,
  recipeIndex = 0
): RecipeTree | undefined {
  const recipes = findRecipes(targetStuff);
  const selectedRecipe = recipes[recipeIndex] ?? recipes[0];
  if (!selectedRecipe) return undefined;

  return {
    stuff: targetStuff,
    recipes,
    selectedRecipe,
    required: selectedRecipe.required
      .map((e) => buildRecipeTree(e.stuff))
      .filter((tree): tree is RecipeTree => tree !== undefined),
  };
}

/**
 * Depth-first find of a subtree by Stuff name.
 */
export function findSubtree(
  tree: RecipeTree,
  stuffName: string
): RecipeTree | undefined {
  if (tree.stuff === stuffName) return tree;
  for (const required of tree.required) {
    const found = findSubtree(required, stuffName);
    if (found) return found;
  }
  return undefined;
}

/**
 * Select `recipe` at `treePath` and rebuild that node's required children
 * with default first recipes. `treePath[0]` must match the root Stuff;
 * later segments name required children in order.
 * Returns a new tree, or undefined when the path does not resolve.
 */
export function selectRecipeAtPath(
  tree: RecipeTree,
  treePath: string[],
  recipe: IRecipe
): RecipeTree | undefined {
  if (treePath.length === 0 || treePath[0] !== tree.stuff) {
    return undefined;
  }

  if (treePath.length === 1) {
    return {
      stuff: tree.stuff,
      recipes: tree.recipes,
      selectedRecipe: recipe,
      required: recipe.required
        .map((e) => buildRecipeTree(e.stuff))
        .filter((child): child is RecipeTree => child !== undefined),
    };
  }

  const childStuff = treePath[1];
  let matched = false;
  const required: RecipeTree[] = [];

  for (const child of tree.required) {
    if (child.stuff === childStuff && !matched) {
      matched = true;
      const updated = selectRecipeAtPath(child, treePath.slice(1), recipe);
      if (!updated) return undefined;
      required.push(updated);
    } else {
      required.push(child);
    }
  }

  if (!matched) return undefined;

  return {
    stuff: tree.stuff,
    recipes: tree.recipes,
    selectedRecipe: tree.selectedRecipe,
    required,
  };
}
