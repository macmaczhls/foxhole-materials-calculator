import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { DesiredOutput } from "../app/components/DesiredOutput";
import desiredReducer from "@/lib/features/desiredSlice";
import existingReducer from "@/lib/features/existingSlice";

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

describe("DesiredOutput", () => {
  beforeEach(() => {
    mockMatchMedia(true);
  });

  it("renders the desired items table and can add a row", () => {
    const store = configureStore({
      reducer: {
        desired: desiredReducer,
        existing: existingReducer,
      },
    });

    render(
      <Provider store={store}>
        <DesiredOutput />
      </Provider>
    );

    expect(screen.getByRole("heading", { name: "Desired items" })).toBeTruthy();
    expect(screen.getAllByRole("combobox")).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: /Add/i }));
    expect(store.getState().desired.rows).toHaveLength(2);
    expect(screen.getAllByRole("combobox")).toHaveLength(2);
  });

  it("disables delete when only one row remains", () => {
    const store = configureStore({
      reducer: {
        desired: desiredReducer,
        existing: existingReducer,
      },
    });

    render(
      <Provider store={store}>
        <DesiredOutput />
      </Provider>
    );

    const deleteButton = screen.getByTitle("Cannot delete the only row");
    expect(deleteButton).toBeDisabled();
  });

  it("keeps quantity inputs when rendered embedded in the Plan card", () => {
    const store = configureStore({
      reducer: {
        desired: desiredReducer,
        existing: existingReducer,
      },
    });

    const { container } = render(
      <Provider store={store}>
        <DesiredOutput embedded />
      </Provider>
    );

    expect(container.querySelector(".panel")).toBeNull();
    expect(screen.getByLabelText("Desired count")).toBeTruthy();
  });

  it("notifies when a desired row is focused", () => {
    mockMatchMedia(false);
    const store = configureStore({
      reducer: {
        desired: desiredReducer,
        existing: existingReducer,
      },
    });
    const onFocusRow = jest.fn();
    const rowId = store.getState().desired.rows[0].id;

    render(
      <Provider store={store}>
        <DesiredOutput focusedRowId={rowId} onFocusRow={onFocusRow} />
      </Provider>
    );

    fireEvent.click(screen.getByLabelText("Desired count"));
    expect(onFocusRow).toHaveBeenCalledWith(rowId);
  });

  it("stacks desired rows below lg so the selected name stays readable", () => {
    mockMatchMedia(false);
    const store = configureStore({
      reducer: {
        desired: desiredReducer,
        existing: existingReducer,
      },
    });

    const { container } = render(
      <Provider store={store}>
        <DesiredOutput embedded />
      </Provider>
    );

    expect(container.querySelector("table")).toBeNull();
    expect(screen.getByLabelText("Desired count")).toBeTruthy();
    expect(screen.getByRole("combobox")).toBeTruthy();
  });
});
