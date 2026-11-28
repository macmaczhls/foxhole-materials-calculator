import { createSlice, PayloadAction, nanoid } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import { stuffList } from "@/lib/models";
import { IRecipe, RecipeTree } from "../models";
import { buildRecipeTree, selectRecipeAtPath } from "../recipeTree";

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
        row.recipeTree = buildRecipeTree(found.name);
      } else {
        row.recipeTree = undefined;
      }
    },
    selectTreeRecipe: (state, action: PayloadAction<SelectRecipePayload>) => {
      const row = state.rows.find((r) => r.id === action.payload.rowId);
      if (!row || !row.recipeTree) return;

      const updated = selectRecipeAtPath(
        row.recipeTree,
        action.payload.treePath,
        action.payload.recipe
      );
      if (updated) {
        row.recipeTree = updated;
      }
    },
  },
});

export const { addRow, deleteRow, changeCount, changeStuff, selectTreeRecipe } =
  desiredSlice.actions;

export const selectRows = (state: RootState) => state.desired.rows;

export default desiredSlice.reducer;
