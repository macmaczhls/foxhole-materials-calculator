import { CreateRecipeOptions, IRecipe, RecipeEntity } from "../domain";

let recipeId = 1;

export function createRecipe(
  required: RecipeEntity[],
  produced: RecipeEntity[],
  options?: CreateRecipeOptions
): IRecipe {
  return {
    id: recipeId++,
    required,
    produced,
    ...(options?.productionSite !== undefined
      ? { productionSite: options.productionSite }
      : {}),
    ...(options?.powerMw !== undefined ? { powerMw: options.powerMw } : {}),
    ...(options?.outputPowerMw !== undefined
      ? { outputPowerMw: options.outputPowerMw }
      : {}),
  };
}

export function createEmptyRecipe(stuff: string): IRecipe {
  return {
    id: recipeId++,
    required: [],
    produced: [{ stuff, count: 1 }],
  };
}

export function emptyRecipePair(stuff: string): [string, IRecipe[]] {
  return [stuff, [createEmptyRecipe(stuff)]];
}
