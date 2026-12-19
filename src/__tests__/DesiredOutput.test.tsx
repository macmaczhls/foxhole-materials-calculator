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

describe("DesiredOutput", () => {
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
});
