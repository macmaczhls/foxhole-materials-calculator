import { configureStore } from "@reduxjs/toolkit";
import { renderHook } from "@testing-library/react";
import { Provider } from "react-redux";
import type { ReactNode } from "react";
import desiredReducer, { changeStuff } from "@/lib/features/desiredSlice";
import existingReducer from "@/lib/features/existingSlice";
import { Materials } from "@/lib/models";
import { useTreeSelectedRecipe } from "@/lib/selectors";

function createTestStore() {
  return configureStore({
    reducer: {
      desired: desiredReducer,
      existing: existingReducer,
    },
  });
}

describe("useTreeSelectedRecipe", () => {
  it("returns the selected recipe for a root tree path", () => {
    const store = createTestStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(
      changeStuff({ rowId, value: Materials.ConstructionMaterials })
    );

    const wrapper = ({ children }: { children: ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(
      () => useTreeSelectedRecipe(rowId, [Materials.ConstructionMaterials]),
      { wrapper }
    );

    expect(result.current).toEqual(
      store.getState().desired.rows[0].recipeTree?.selectedRecipe
    );
  });

  it("walks nested required nodes for deeper tree paths", () => {
    const store = createTestStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(
      changeStuff({ rowId, value: Materials.ProcessedConstructionMaterials })
    );

    const tree = store.getState().desired.rows[0].recipeTree!;
    const child = tree.required[0];
    expect(child).toBeDefined();

    const wrapper = ({ children }: { children: ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(
      () =>
        useTreeSelectedRecipe(rowId, [
          Materials.ProcessedConstructionMaterials,
          child.stuff,
        ]),
      { wrapper }
    );

    expect(result.current).toEqual(child.selectedRecipe);
  });

  it("returns undefined for unknown rows", () => {
    const store = createTestStore();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(
      () => useTreeSelectedRecipe("missing", [Materials.ConstructionMaterials]),
      { wrapper }
    );

    expect(result.current).toBeUndefined();
  });
});
