import { configureStore } from "@reduxjs/toolkit";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { ExistingItemsList } from "../app/components/ExistingItemsList";
import desiredReducer from "@/lib/features/desiredSlice";
import existingReducer, { addExistingItem } from "@/lib/features/existingSlice";
import { Materials } from "@/lib/models";

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ alt, ...props }: { alt: string; [key: string]: unknown }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={alt} {...props} />;
  },
}));

function createStore(seed = false) {
  const store = configureStore({
    reducer: {
      desired: desiredReducer,
      existing: existingReducer,
    },
  });

  if (seed) {
    store.dispatch(
      addExistingItem({ stuffName: Materials.ConstructionMaterials, count: 3 })
    );
  }

  return store;
}

describe("ExistingItemsList", () => {
  it("shows an empty state when there are no items", () => {
    const store = createStore(false);
    render(
      <Provider store={store}>
        <ExistingItemsList />
      </Provider>
    );
    expect(screen.getByText("No existing items added yet.")).toBeTruthy();
  });

  it("renders items and removes one when the remove control is clicked", () => {
    const store = createStore(true);
    render(
      <Provider store={store}>
        <ExistingItemsList />
      </Provider>
    );

    expect(screen.getByDisplayValue("3")).toBeTruthy();
    expect(screen.getByText(Materials.ConstructionMaterials)).toBeTruthy();

    act(() => {
      fireEvent.click(screen.getByTitle("Remove item"));
    });

    expect(store.getState().existing.items).toEqual([]);
    expect(screen.getByText("No existing items added yet.")).toBeTruthy();
  });

  it("updates quantity with the count input and steppers", () => {
    const store = createStore(true);
    render(
      <Provider store={store}>
        <ExistingItemsList />
      </Provider>
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: `Increase ${Materials.ConstructionMaterials}`,
      })
    );
    expect(store.getState().existing.items[0].count).toBe(4);

    fireEvent.change(
      screen.getByLabelText(`Count for ${Materials.ConstructionMaterials}`),
      { target: { value: "7" } }
    );
    expect(store.getState().existing.items[0].count).toBe(7);

    fireEvent.click(
      screen.getByRole("button", {
        name: `Decrease ${Materials.ConstructionMaterials}`,
      })
    );
    expect(store.getState().existing.items[0].count).toBe(6);
  });
});
