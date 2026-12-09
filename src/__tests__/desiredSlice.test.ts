import desiredReducer, {
  addRow,
  changeCount,
  changeStuff,
  deleteRow,
  selectRows,
  selectTreeRecipe,
  type DesiredRow,
} from "@/lib/features/desiredSlice";
import { Materials } from "@/lib/models";
import { RecipiesByStuff } from "@/lib/recipes";
import type { RootState } from "@/lib/store";

const getState = (rows: DesiredRow[]): RootState =>
  ({ desired: { rows }, existing: { items: [] } }) as RootState;

describe("desiredSlice", () => {
  it("starts with one empty row", () => {
    const state = desiredReducer(undefined, { type: "unknown" });
    expect(state.rows).toHaveLength(1);
    expect(state.rows[0]).toMatchObject({ count: 0, stuffName: "" });
    expect(state.rows[0].recipeTree).toBeUndefined();
  });

  it("addRow appends an empty row", () => {
    const initial = desiredReducer(undefined, { type: "unknown" });
    const state = desiredReducer(initial, addRow());
    expect(state.rows).toHaveLength(2);
    expect(state.rows[1]).toMatchObject({ count: 0, stuffName: "" });
  });

  it("deleteRow ignores deletion when only one row remains", () => {
    const initial = desiredReducer(undefined, { type: "unknown" });
    const state = desiredReducer(initial, deleteRow(initial.rows[0].id));
    expect(state.rows).toHaveLength(1);
  });

  it("deleteRow removes a row when more than one exists", () => {
    let state = desiredReducer(undefined, { type: "unknown" });
    state = desiredReducer(state, addRow());
    const removeId = state.rows[0].id;
    state = desiredReducer(state, deleteRow(removeId));
    expect(state.rows).toHaveLength(1);
    expect(state.rows[0].id).not.toBe(removeId);
  });

  it("changeCount sets floored positive counts and clears invalid values", () => {
    let state = desiredReducer(undefined, { type: "unknown" });
    const rowId = state.rows[0].id;

    state = desiredReducer(state, changeCount({ rowId, value: "3.9" }));
    expect(state.rows[0].count).toBe(3);

    state = desiredReducer(state, changeCount({ rowId, value: "0" }));
    expect(state.rows[0].count).toBe(0);

    state = desiredReducer(state, changeCount({ rowId, value: "-2" }));
    expect(state.rows[0].count).toBe(0);

    state = desiredReducer(state, changeCount({ rowId, value: "abc" }));
    expect(state.rows[0].count).toBe(0);
  });

  it("changeCount is a no-op for unknown row ids", () => {
    const initial = desiredReducer(undefined, { type: "unknown" });
    const state = desiredReducer(
      initial,
      changeCount({ rowId: "missing", value: "5" })
    );
    expect(state).toEqual(initial);
  });

  it("changeStuff builds a recipe tree for known materials", () => {
    let state = desiredReducer(undefined, { type: "unknown" });
    const rowId = state.rows[0].id;

    state = desiredReducer(
      state,
      changeStuff({ rowId, value: Materials.ConstructionMaterials })
    );

    expect(state.rows[0].stuffName).toBe(Materials.ConstructionMaterials);
    expect(state.rows[0].recipeTree?.stuff).toBe(
      Materials.ConstructionMaterials
    );
    expect(state.rows[0].recipeTree?.recipes.length).toBeGreaterThan(0);
  });

  it("changeStuff clears the recipe tree for unknown stuff", () => {
    let state = desiredReducer(undefined, { type: "unknown" });
    const rowId = state.rows[0].id;

    state = desiredReducer(
      state,
      changeStuff({ rowId, value: Materials.ConstructionMaterials })
    );
    state = desiredReducer(
      state,
      changeStuff({ rowId, value: "Not A Real Material" })
    );

    expect(state.rows[0].stuffName).toBe("Not A Real Material");
    expect(state.rows[0].recipeTree).toBeUndefined();
  });

  it("selectTreeRecipe updates the selected recipe at the root path", () => {
    let state = desiredReducer(undefined, { type: "unknown" });
    const rowId = state.rows[0].id;
    state = desiredReducer(
      state,
      changeStuff({ rowId, value: Materials.ConstructionMaterials })
    );

    const recipes = RecipiesByStuff.get(Materials.ConstructionMaterials)!;
    expect(recipes.length).toBeGreaterThan(1);
    const alternate = recipes[1];

    state = desiredReducer(
      state,
      selectTreeRecipe({
        rowId,
        treePath: [Materials.ConstructionMaterials],
        recipe: alternate,
      })
    );

    expect(state.rows[0].recipeTree?.selectedRecipe).toEqual(alternate);
  });

  it("selectTreeRecipe is a no-op without a recipe tree", () => {
    const initial = desiredReducer(undefined, { type: "unknown" });
    const recipes = RecipiesByStuff.get(Materials.ConstructionMaterials)!;
    const state = desiredReducer(
      initial,
      selectTreeRecipe({
        rowId: initial.rows[0].id,
        treePath: [Materials.ConstructionMaterials],
        recipe: recipes[0],
      })
    );
    expect(state).toEqual(initial);
  });

  it("selectRows reads desired rows from the root state", () => {
    const rows: DesiredRow[] = [
      { id: "a", count: 1, stuffName: Materials.ConstructionMaterials },
    ];
    expect(selectRows(getState(rows))).toEqual(rows);
  });
});
