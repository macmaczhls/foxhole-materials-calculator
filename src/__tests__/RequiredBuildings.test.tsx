import { configureStore } from "@reduxjs/toolkit";
import { act, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { RequiredBuildings } from "../app/components/RequiredBuildings";
import desiredReducer, {
  changeStuff,
  selectTreeRecipe,
} from "../lib/features/desiredSlice";
import existingReducer from "../lib/features/existingSlice";
import { Materials, Vehicles } from "../lib/models";
import { ProductionSites } from "../lib/productionSites";

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ alt, ...props }: { alt: string; [key: string]: unknown }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={alt} {...props} />;
  },
}));

function createTestStore() {
  return configureStore({
    reducer: {
      desired: desiredReducer,
      existing: existingReducer,
    },
  });
}

describe("RequiredBuildings", () => {
  test("renders nothing when desired rows have no production sites", () => {
    const store = createTestStore();
    const { container } = render(
      <Provider store={store}>
        <RequiredBuildings />
      </Provider>
    );
    expect(container).toBeEmptyDOMElement();
  });

  test("lists unique sites from the selected recipe path", () => {
    const store = createTestStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(changeStuff({ rowId, value: Vehicles.R1Hauler }));

    const { rerender } = render(
      <Provider store={store}>
        <RequiredBuildings />
      </Provider>
    );

    expect(screen.getByText("Buildings needed")).toBeTruthy();
    expect(screen.getAllByText("Garage").length).toBeGreaterThan(0);
    expect(screen.queryByText("Mass Production Factory")).toBeNull();

    const recipes = store.getState().desired.rows[0].recipeTree!.recipes;
    const mpfRecipe = recipes.find(
      (r) => r.productionSite === ProductionSites.MassProductionFactory
    )!;
    act(() => {
      store.dispatch(
        selectTreeRecipe({
          rowId,
          recipe: mpfRecipe,
          treePath: [Vehicles.R1Hauler],
        })
      );
    });

    rerender(
      <Provider store={store}>
        <RequiredBuildings />
      </Provider>
    );

    expect(
      screen.getAllByText("Mass Production Factory").length
    ).toBeGreaterThan(0);
    expect(screen.queryByText("Garage")).toBeNull();
  });

  test("shows peak MW for powered material crafts", () => {
    const store = createTestStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(
      changeStuff({ rowId, value: Materials.ConstructionMaterials })
    );

    render(
      <Provider store={store}>
        <RequiredBuildings />
      </Provider>
    );

    expect(screen.getByText("Buildings needed")).toBeTruthy();
    expect(screen.getAllByText("Materials Factory").length).toBeGreaterThan(0);
    expect(screen.getByText("2 MW")).toBeTruthy();
    expect(
      screen.getByText(/highest queue on that building/, { exact: false })
    ).toBeTruthy();
  });

  test("hides the heading when the Need panel already labels the block", () => {
    const store = createTestStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(
      changeStuff({ rowId, value: Materials.ConstructionMaterials })
    );

    render(
      <Provider store={store}>
        <RequiredBuildings heading={null} />
      </Provider>
    );

    expect(screen.queryByText("Buildings needed")).toBeNull();
    expect(screen.getAllByText("Materials Factory").length).toBeGreaterThan(0);
  });
});
