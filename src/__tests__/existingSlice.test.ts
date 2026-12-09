import existingReducer, {
  addExistingItem,
  changeExistingCount,
  clearAllExisting,
  removeExistingItem,
  selectExistingItems,
  type ExistingItem,
} from "@/lib/features/existingSlice";
import { Materials } from "@/lib/models";
import type { RootState } from "@/lib/store";

const getState = (items: ExistingItem[]): RootState =>
  ({
    desired: { rows: [] },
    existing: { items },
  }) as RootState;

describe("existingSlice", () => {
  it("starts with no items", () => {
    const state = existingReducer(undefined, { type: "unknown" });
    expect(state.items).toEqual([]);
  });

  it("addExistingItem ignores empty names and non-positive counts", () => {
    let state = existingReducer(undefined, { type: "unknown" });
    state = existingReducer(
      state,
      addExistingItem({ stuffName: "", count: 5 })
    );
    state = existingReducer(
      state,
      addExistingItem({ stuffName: Materials.ConstructionMaterials, count: 0 })
    );
    state = existingReducer(
      state,
      addExistingItem({ stuffName: Materials.ConstructionMaterials, count: -1 })
    );
    expect(state.items).toEqual([]);
  });

  it("addExistingItem inserts a new item and floors the count", () => {
    const state = existingReducer(
      undefined,
      addExistingItem({ stuffName: Materials.ConstructionMaterials, count: 2.9 })
    );
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toMatchObject({
      stuffName: Materials.ConstructionMaterials,
      count: 2,
    });
    expect(state.items[0].id).toEqual(expect.any(String));
  });

  it("addExistingItem merges counts for the same stuff name", () => {
    let state = existingReducer(
      undefined,
      addExistingItem({ stuffName: Materials.ConstructionMaterials, count: 3 })
    );
    state = existingReducer(
      state,
      addExistingItem({ stuffName: Materials.ConstructionMaterials, count: 4 })
    );
    expect(state.items).toHaveLength(1);
    expect(state.items[0].count).toBe(7);
  });

  it("removeExistingItem deletes by id", () => {
    let state = existingReducer(
      undefined,
      addExistingItem({ stuffName: Materials.ConstructionMaterials, count: 1 })
    );
    const id = state.items[0].id;
    state = existingReducer(state, removeExistingItem(id));
    expect(state.items).toEqual([]);
  });

  it("changeExistingCount updates a valid count", () => {
    let state = existingReducer(
      undefined,
      addExistingItem({ stuffName: Materials.ConstructionMaterials, count: 1 })
    );
    const id = state.items[0].id;
    state = existingReducer(
      state,
      changeExistingCount({ itemId: id, count: 8.7 })
    );
    expect(state.items[0].count).toBe(8);
  });

  it("changeExistingCount removes the item when the count becomes invalid", () => {
    let state = existingReducer(
      undefined,
      addExistingItem({ stuffName: Materials.ConstructionMaterials, count: 1 })
    );
    const id = state.items[0].id;
    state = existingReducer(
      state,
      changeExistingCount({ itemId: id, count: 0 })
    );
    expect(state.items).toEqual([]);
  });

  it("changeExistingCount is a no-op for unknown ids", () => {
    const initial = existingReducer(
      undefined,
      addExistingItem({ stuffName: Materials.ConstructionMaterials, count: 1 })
    );
    const state = existingReducer(
      initial,
      changeExistingCount({ itemId: "missing", count: 9 })
    );
    expect(state).toEqual(initial);
  });

  it("clearAllExisting empties the inventory", () => {
    let state = existingReducer(
      undefined,
      addExistingItem({ stuffName: Materials.ConstructionMaterials, count: 1 })
    );
    state = existingReducer(state, clearAllExisting());
    expect(state.items).toEqual([]);
  });

  it("selectExistingItems reads inventory from the root state", () => {
    const items: ExistingItem[] = [
      { id: "1", stuffName: Materials.ConstructionMaterials, count: 2 },
    ];
    expect(selectExistingItems(getState(items))).toEqual(items);
  });
});
