import { createSlice, PayloadAction, nanoid } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import { stuffList } from "@/lib/models";
import { RecipiesByStuff } from "../recipes";
import { IRecipe, RecipeTree } from "../models";

export interface DesiredRow {
  id: string;
  count: number;
  stuffName: string;
  recipeTree?: RecipeTree;
}

interface DesiredState {
  rows: DesiredRow[];
}

// Helper function for validation as suggested in review
const isValidPositiveNumber = (n: number): boolean =>
  Number.isFinite(n) && n > 0;

const findRecipes = (stuffName: string): IRecipe[] => {
  const stuffRecipes = RecipiesByStuff.get(stuffName);
  // Apply nullish coalescing operator as suggested in review
  return stuffRecipes ?? [];
};

const requiredByRecipe = (recipe: IRecipe): RecipeTree[] => {
  return recipe.required.map((e) => createRecipeTree(e.stuff));
};

const updateRequiredComponents = (tree: RecipeTree) => {
  tree.required = requiredByRecipe(tree.selectedRecipe);
};

const createRecipeTree = (targetStuff: string): RecipeTree => {
  const recipes = findRecipes(targetStuff);
  const selectedRecipe = recipes[0];
  const requiredComponents = requiredByRecipe(selectedRecipe);
  return {
    stuff: targetStuff,
    recipes,
    selectedRecipe,
    required: requiredComponents,
  };
};

const initialState: DesiredState = {
  rows: [{ id: nanoid(), count: 0, stuffName: "" }],
};

interface ChangeCountPayload {
  rowId: string;
  value: string;
}
interface ChangeStuffPayload {
  rowId: string;
  value: string;
}
interface SelectRecipePayload {
  rowId: string;
  treePath: string[];
  recipe: IRecipe;
}

export const desiredSlice = createSlice({
  name: "desired",
  initialState,
  reducers: {
    addRow: (state) => {
      state.rows.push({ id: nanoid(), count: 0, stuffName: "" });
    },
    deleteRow: (state, action: PayloadAction<string>) => {
      if (state.rows.length <= 1) return;
      state.rows = state.rows.filter((r) => r.id !== action.payload);
    },
    changeCount: (state, action: PayloadAction<ChangeCountPayload>) => {
      const row = state.rows.find((r) => r.id === action.payload.rowId);
      if (!row) return;
      const n = +action.payload.value;
      row.count = isValidPositiveNumber(n) ? Math.floor(n) : 0;
    },
    changeStuff: (state, action: PayloadAction<ChangeStuffPayload>) => {
      const row = state.rows.find((r) => r.id === action.payload.rowId);
      if (!row) return;
      row.stuffName = action.payload.value;
      const found = stuffList.find((s) => s.name === action.payload.value);
      if (found) {
        row.recipeTree = createRecipeTree(found.name);
      } else {
        row.recipeTree = undefined;
      }
    },
    selectTreeRecipe: (state, action: PayloadAction<SelectRecipePayload>) => {
      const row = state.rows.find((r) => r.id === action.payload.rowId);
      if (!row || !row.recipeTree) return;

      let currentTree: RecipeTree | undefined = row.recipeTree;
      action.payload.treePath.slice(1).forEach((e) => {
        currentTree = currentTree?.required.find((sub) => sub.stuff === e);
      });
      if (!currentTree) return;

      currentTree.selectedRecipe = action.payload.recipe;
      updateRequiredComponents(currentTree);
    },
  },
});

export const { addRow, deleteRow, changeCount, changeStuff, selectTreeRecipe } =
  desiredSlice.actions;

export const selectRows = (state: RootState) => state.desired.rows;

export default desiredSlice.reducer;
