import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { RecipesSelectors } from "../app/components/RecipesSelectors";
import desiredReducer, {
  addRow,
  changeStuff,
} from "@/lib/features/desiredSlice";
import existingReducer from "@/lib/features/existingSlice";
import { Materials } from "@/lib/models";
import { Vehicles } from "@/lib/vehicles";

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
    expect(screen.getByText("Choose a production recipe path")).toBeTruthy();
    expect(screen.getByText("Path choice updates Need")).toBeTruthy();
    expect(screen.queryByText("Recipe choices appear here")).toBeNull();
  });

  it("keeps recipe panels shrinkable so nested trees do not widen the page", () => {
    const store = createStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(
      changeStuff({ rowId, value: Materials.ConstructionMaterials })
    );

    const { container } = render(
      <Provider store={store}>
        <RecipesSelectors />
      </Provider>
    );

    expect(container.firstChild).toHaveClass("min-w-0");
    expect(container.querySelector(".panel")).toHaveClass("min-w-0");
  });

  it("shows only the focused row tree when focusedRowId is set", () => {
    const store = createStore();
    const firstId = store.getState().desired.rows[0].id;
    store.dispatch(
      changeStuff({ rowId: firstId, value: Materials.ConstructionMaterials })
    );
    store.dispatch(addRow());
    const secondId = store.getState().desired.rows[1].id;
    store.dispatch(
      changeStuff({ rowId: secondId, value: Vehicles.DunneTransport })
    );
    const onFocusRow = jest.fn();

    render(
      <Provider store={store}>
        <RecipesSelectors focusedRowId={firstId} onFocusRow={onFocusRow} />
      </Provider>
    );

    expect(
      screen.getByText(`Recipes: ${Materials.ConstructionMaterials}`)
    ).toBeTruthy();
    expect(
      screen.queryByText(`Recipes: ${Vehicles.DunneTransport}`)
    ).toBeNull();

    fireEvent.click(
      screen.getByRole("button", { name: Vehicles.DunneTransport })
    );
    expect(onFocusRow).toHaveBeenCalledWith(secondId);
  });
});
