import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { ItemsManager } from "../app/components/ItemsManager";
import desiredReducer, { changeStuff } from "@/lib/features/desiredSlice";
import existingReducer, { addExistingItem } from "@/lib/features/existingSlice";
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

function mockMatchMedia(matchesLg: boolean) {
  window.matchMedia = jest.fn().mockImplementation((query: string) => ({
    matches: query.includes("1024") ? matchesLg : false,
    media: query,
    onchange: null,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    addListener: jest.fn(),
    removeListener: jest.fn(),
    dispatchEvent: jest.fn(),
  }));
}

function createStore() {
  return configureStore({
    reducer: {
      desired: desiredReducer,
      existing: existingReducer,
    },
  });
}

describe("ItemsManager", () => {
  beforeEach(() => {
    mockMatchMedia(false);
  });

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

  it("opens Existing add from the stock affordance and keeps Existing collapsible below lg", () => {
    const store = createStore();

    render(
      <Provider store={store}>
        <ItemsManager />
      </Provider>
    );

    fireEvent.click(
      screen.getByRole("button", { name: /Add existing items/i })
    );

    expect(screen.getByRole("heading", { name: "Plan" })).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Existing items" })
    ).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Add existing item")).toBeTruthy();
    expect(
      screen.getByText("Existing never crafts — it only credits the report.")
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "What are you building?" })
    ).toBeTruthy();
  });

  it("keeps Desired visible and Existing collapsed below lg once a desired item is selected", () => {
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
    const existingToggle = screen.getByRole("button", {
      name: "Existing items",
    });
    expect(existingToggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("No existing items added yet.")).not.toBeVisible();

    fireEvent.click(existingToggle);
    expect(existingToggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("No existing items added yet.")).toBeVisible();
  });

  it("shows Desired and Existing together on lg without exclusive tabs", () => {
    mockMatchMedia(true);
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

    expect(screen.getByRole("heading", { name: "Plan" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Desired items" })).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Existing items" })
    ).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Existing items" })).toBeNull();
    expect(
      screen.getByText("Existing never crafts — it only credits the report.")
    ).toBeTruthy();
  });

  it("leaves first-run and shows Plan when existing stock is already present", () => {
    mockMatchMedia(true);
    const store = createStore();
    store.dispatch(
      addExistingItem({
        stuffName: Materials.ConstructionMaterials,
        count: 20,
      })
    );

    render(
      <Provider store={store}>
        <ItemsManager />
      </Provider>
    );

    expect(screen.getByRole("heading", { name: "Plan" })).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "What are you building?" })
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Existing items" })
    ).toBeTruthy();
    expect(screen.getByDisplayValue("20")).toBeTruthy();
  });
});
