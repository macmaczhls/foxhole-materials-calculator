import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { RecipesSelector } from "../app/components/RecipesSelector";
import desiredReducer, {
  changeCount,
  changeStuff,
} from "../lib/features/desiredSlice";
import existingReducer from "../lib/features/existingSlice";
import { Materials } from "../lib/models";
import { Vehicles } from "../lib/models";

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ alt, ...props }: { alt: string; [key: string]: unknown }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={alt} {...props} />;
  },
}));

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

function createTestStore() {
  return configureStore({
    reducer: {
      desired: desiredReducer,
      existing: existingReducer,
    },
  });
}

describe("RecipesSelector", () => {
  test("labels Garage and Mass Production Factory recipe options", () => {
    const store = createTestStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(changeStuff({ rowId, value: Vehicles.R1Hauler }));
    const tree = store.getState().desired.rows[0].recipeTree!;

    render(
      <Provider store={store}>
        <RecipesSelector
          rowId={rowId}
          stuff={Vehicles.R1Hauler}
          recipes={tree.recipes}
          treePath={[Vehicles.R1Hauler]}
        />
      </Provider>
    );

    expect(screen.getAllByText("Garage").length).toBeGreaterThan(0);
    expect(
      screen.getAllByText("Mass Production Factory").length
    ).toBeGreaterThan(0);
  });

  test("emphasizes the root path as site cards with crate sizes", () => {
    const store = createTestStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(changeStuff({ rowId, value: Vehicles.R1Hauler }));
    const tree = store.getState().desired.rows[0].recipeTree!;

    render(
      <Provider store={store}>
        <RecipesSelector
          rowId={rowId}
          stuff={Vehicles.R1Hauler}
          recipes={tree.recipes}
          treePath={[Vehicles.R1Hauler]}
        />
      </Provider>
    );

    expect(screen.getByText("Path choice updates Need")).toBeTruthy();
    expect(screen.getByText("3 crates")).toBeTruthy();
    expect(screen.getByText("4 crates")).toBeTruthy();
    expect(screen.getByText("5 crates")).toBeTruthy();
    expect(screen.getAllByText("Garage").length).toBeGreaterThan(0);
    expect(
      screen.getAllByText("Mass Production Factory").length
    ).toBeGreaterThan(0);
  });

  test("shows leftover MPF output when the planned count does not fill the batch", () => {
    const store = createTestStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(changeStuff({ rowId, value: Vehicles.R1Hauler }));
    store.dispatch(changeCount({ rowId, value: "1" }));
    const tree = store.getState().desired.rows[0].recipeTree!;

    render(
      <Provider store={store}>
        <RecipesSelector
          rowId={rowId}
          stuff={Vehicles.R1Hauler}
          recipes={tree.recipes}
          treePath={[Vehicles.R1Hauler]}
        />
      </Provider>
    );

    expect(screen.getByText("Produces 8 extra R-1 Hauler")).toBeTruthy();
    expect(screen.getByText("Produces 11 extra R-1 Hauler")).toBeTruthy();
    expect(screen.getByText("Produces 14 extra R-1 Hauler")).toBeTruthy();
  });

  test("hides leftover callouts when the planned count fills the batch", () => {
    const store = createTestStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(changeStuff({ rowId, value: Vehicles.R1Hauler }));
    store.dispatch(changeCount({ rowId, value: "9" }));
    const tree = store.getState().desired.rows[0].recipeTree!;

    render(
      <Provider store={store}>
        <RecipesSelector
          rowId={rowId}
          stuff={Vehicles.R1Hauler}
          recipes={tree.recipes}
          treePath={[Vehicles.R1Hauler]}
        />
      </Provider>
    );

    expect(screen.queryByText("Produces 8 extra R-1 Hauler")).toBeNull();
    expect(screen.getByText("Produces 3 extra R-1 Hauler")).toBeTruthy();
    expect(screen.getByText("Produces 6 extra R-1 Hauler")).toBeTruthy();
  });

  test("selecting a path card updates the stored recipe", () => {
    const store = createTestStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(changeStuff({ rowId, value: Vehicles.R1Hauler }));
    const tree = store.getState().desired.rows[0].recipeTree!;

    render(
      <Provider store={store}>
        <RecipesSelector
          rowId={rowId}
          stuff={Vehicles.R1Hauler}
          recipes={tree.recipes}
          treePath={[Vehicles.R1Hauler]}
        />
      </Provider>
    );

    const radios = screen.getAllByRole("radio");
    fireEvent.click(radios[1]);

    expect(
      store.getState().desired.rows[0].recipeTree?.selectedRecipe.produced[0]
        .count
    ).toBe(9);
  });

  test("keeps nested recipe rows compact without path-card microcopy", () => {
    const store = createTestStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(changeStuff({ rowId, value: Vehicles.R1Hauler }));
    const nested = store.getState().desired.rows[0].recipeTree!.required[0];

    const { container } = render(
      <Provider store={store}>
        <RecipesSelector
          rowId={rowId}
          stuff={nested.stuff}
          recipes={nested.recipes}
          treePath={[Vehicles.R1Hauler, nested.stuff]}
        />
      </Provider>
    );

    expect(screen.queryByText("Path choice updates Need")).toBeNull();
    expect(screen.getByText("at Refinery")).toBeTruthy();
    expect(container.firstChild).toHaveClass("panel-compact");
    expect(nested.stuff).toBe(Materials.BasicMaterials);
  });

  test("lets recipe rows shrink and wrap instead of forcing page width", () => {
    const store = createTestStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(changeStuff({ rowId, value: Vehicles.R1Hauler }));
    const tree = store.getState().desired.rows[0].recipeTree!;

    const { container } = render(
      <Provider store={store}>
        <RecipesSelector
          rowId={rowId}
          stuff={Vehicles.R1Hauler}
          recipes={tree.recipes}
          treePath={[Vehicles.R1Hauler]}
        />
      </Provider>
    );

    expect(container.firstChild).toHaveClass("min-w-0");
    expect(container.querySelector("label")?.className).toContain("min-w-0");
  });
});
