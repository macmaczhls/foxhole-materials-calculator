import { IRecipe, RecipeEntity, RecipeTree } from "../models";
import { RecipiesByStuff } from "../recipes";
import { calculateComponents } from "./calculateComponents";

export type ComponentsReport = {
  initial: RecipeEntity[];
  raw: RecipeEntity[];
  excess: RecipeEntity[];
  excessResult: RecipeEntity[];
};

/** Minimal desired-row shape needed to build an inventory-adjusted report. */
export type ReportDesiredRow = {
  count: number;
  recipeTree?: RecipeTree;
};

/** Minimal existing-inventory shape needed to credit owned Stuff. */
export type ReportExistingItem = {
  stuffName: string;
  count: number;
};

const addToMap = (map: Map<string, number>, key: string, value: number) => {
  const old = map.get(key) ?? 0;
  map.set(key, old + value);
};

const subtractFromMap = (
  map: Map<string, number>,
  key: string,
  value: number
) => {
  const old = map.get(key) ?? 0;
  const newValue = Math.max(0, old - value);
  if (newValue > 0) {
    map.set(key, newValue);
  } else {
    map.delete(key);
  }
};

const mapToEntities = (map: Map<string, number>): RecipeEntity[] =>
  Array.from(map.entries()).map(([stuff, count]) => ({ stuff, count }));

const findRecipes = (stuffName: string): IRecipe[] =>
  RecipiesByStuff.get(stuffName) ?? [];

/**
 * Build a default RecipeTree for Stuff using the first recipe at each level.
 * Used when owned inventory is not already present in a desired row's tree.
 */
const buildDefaultRecipeTree = (
  targetStuff: string
): RecipeTree | undefined => {
  const recipes = findRecipes(targetStuff);
  const selectedRecipe = recipes[0];
  if (!selectedRecipe) return undefined;

  return {
    stuff: targetStuff,
    recipes,
    selectedRecipe,
    required: selectedRecipe.required
      .map((e) => buildDefaultRecipeTree(e.stuff))
      .filter((tree): tree is RecipeTree => tree !== undefined),
  };
};

const findSubtree = (
  tree: RecipeTree,
  stuffName: string
): RecipeTree | undefined => {
  if (tree.stuff === stuffName) return tree;
  for (const required of tree.required) {
    const found = findSubtree(required, stuffName);
    if (found) return found;
  }
  return undefined;
};

/**
 * Prefer the RecipeTree already selected on a desired row (so inventory credit
 * matches the player's chosen recipes). Fall back to default first recipes.
 */
const resolveCreditTree = (
  rows: ReportDesiredRow[],
  stuffName: string
): RecipeTree | undefined => {
  for (const row of rows) {
    if (!row.recipeTree) continue;
    const found = findSubtree(row.recipeTree, stuffName);
    if (found) return found;
  }
  return buildDefaultRecipeTree(stuffName);
};

const aggregateRequirements = (
  rows: ReportDesiredRow[]
): {
  initial: Map<string, number>;
  raw: Map<string, number>;
  excess: Map<string, number>;
  excessResult: Map<string, number>;
} => {
  const initial = new Map<string, number>();
  const raw = new Map<string, number>();
  const excess = new Map<string, number>();
  const excessResult = new Map<string, number>();

  for (const row of rows) {
    if (!row.recipeTree || row.count < 1) continue;
    const comp = calculateComponents(row.recipeTree, row.count);
    for (const e of comp.initial) addToMap(initial, e.stuff, e.count);
    for (const e of comp.raw) addToMap(raw, e.stuff, e.count);
    for (const e of comp.excess) addToMap(excess, e.stuff, e.count);
    for (const e of comp.excessResult) addToMap(excessResult, e.stuff, e.count);
  }

  return { initial, raw, excess, excessResult };
};

/**
 * Inventory-adjusted material report: aggregates desired RecipeTrees via
 * calculateComponents, then credits Existing inventory against initial and raw
 * requirements. Intermediate Stuff is credited by walking its recipe graph
 * (from desired trees when present, otherwise default RecipiesByStuff recipes)
 * instead of a hardcoded salvage conversion table.
 */
export function adjustReport(
  rows: ReportDesiredRow[],
  existingItems: ReportExistingItem[]
): ComponentsReport {
  const { initial, raw, excess, excessResult } = aggregateRequirements(rows);

  if (existingItems.length === 0) {
    return {
      initial: mapToEntities(initial),
      raw: mapToEntities(raw),
      excess: mapToEntities(excess),
      excessResult: mapToEntities(excessResult),
    };
  }

  const existingMap = new Map<string, number>();
  for (const item of existingItems) {
    if (item.count <= 0) continue;
    addToMap(existingMap, item.stuffName, item.count);
  }

  for (const [stuffName, count] of existingMap) {
    subtractFromMap(initial, stuffName, count);
  }

  for (const [stuffName, count] of existingMap) {
    if (raw.has(stuffName)) {
      subtractFromMap(raw, stuffName, count);
      continue;
    }

    const creditTree = resolveCreditTree(rows, stuffName);
    if (!creditTree) continue;

    const saved = calculateComponents(creditTree, count);
    for (const e of saved.raw) {
      subtractFromMap(raw, e.stuff, e.count);
    }
  }

  return {
    initial: mapToEntities(initial),
    raw: mapToEntities(raw),
    excess: mapToEntities(excess),
    excessResult: mapToEntities(excessResult),
  };
}
