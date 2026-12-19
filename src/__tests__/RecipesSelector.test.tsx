import { configureStore } from "@reduxjs/toolkit";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { RecipesSelector } from "../app/components/RecipesSelector";
import desiredReducer, { changeStuff } from "../lib/features/desiredSlice";
import existingReducer from "../lib/features/existingSlice";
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

    expect(screen.getByText("at Garage")).toBeTruthy();
    expect(
      screen.getAllByText("at Mass Production Factory").length
    ).toBeGreaterThan(0);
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
