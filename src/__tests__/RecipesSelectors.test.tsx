import { configureStore } from "@reduxjs/toolkit";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { RecipesSelectors } from "../app/components/RecipesSelectors";
import desiredReducer, { changeStuff } from "@/lib/features/desiredSlice";
import existingReducer from "@/lib/features/existingSlice";
import { Materials } from "@/lib/models";

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ alt, ...props }: { alt: string; [key: string]: unknown }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={alt} {...props} />;
  },
}));

global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

function createStore() {
  return configureStore({
    reducer: {
      desired: desiredReducer,
      existing: existingReducer,
    },
  });
}

describe("RecipesSelectors", () => {
  it("shows a placeholder when no desired item is selected", () => {
    const store = createStore();

    render(
      <Provider store={store}>
        <RecipesSelectors />
      </Provider>
    );

    expect(screen.getByLabelText("Recipe choices placeholder")).toBeTruthy();
    expect(screen.getByText("Recipe choices appear here")).toBeTruthy();
  });

  it("shows recipe panels for selected desired items", () => {
    const store = createStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(
      changeStuff({ rowId, value: Materials.ConstructionMaterials })
    );

    render(
      <Provider store={store}>
        <RecipesSelectors />
      </Provider>
    );

    expect(
      screen.getByText(`Recipes: ${Materials.ConstructionMaterials}`)
    ).toBeTruthy();
    expect(screen.queryByText("Recipe choices appear here")).toBeNull();
  });
});
