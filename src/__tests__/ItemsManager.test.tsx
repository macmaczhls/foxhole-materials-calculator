import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { ItemsManager } from "../app/components/ItemsManager";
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

describe("ItemsManager", () => {
  it("shows the first-run Desired CTA when nothing is selected", () => {
    const store = createStore();

    render(
      <Provider store={store}>
        <ItemsManager />
      </Provider>
    );

    expect(
      screen.getByRole("heading", { name: "What are you building?" })
    ).toBeTruthy();
    expect(screen.getByText("Have stock already?")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Desired items" })).toBeNull();
  });

  it("opens Existing add from the stock affordance and keeps tabs", () => {
    const store = createStore();

    render(
      <Provider store={store}>
        <ItemsManager />
      </Provider>
    );

    fireEvent.click(
      screen.getByRole("button", { name: /Add existing items/i })
    );

    expect(
      screen.getByRole("heading", { name: "Existing items" })
    ).toBeTruthy();
    expect(screen.getByText("Add existing item")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Desired items" }));
    expect(
      screen.getByRole("heading", { name: "What are you building?" })
    ).toBeTruthy();
    expect(screen.getByRole("button", { name: "Existing items" })).toBeTruthy();
  });

  it("shows Desired/Existing tabs once a desired item is selected", () => {
    const store = createStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(
      changeStuff({ rowId, value: Materials.ConstructionMaterials })
    );

    render(
      <Provider store={store}>
        <ItemsManager />
      </Provider>
    );

    expect(screen.getByRole("heading", { name: "Desired items" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Existing items" }));
    expect(
      screen.getByRole("heading", { name: "Existing items" })
    ).toBeTruthy();
  });
});
