import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { ExistingItems } from "../app/components/ExistingItems";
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

describe("ExistingItems", () => {
  it("shows the add form when Add is clicked", () => {
    const store = configureStore({
      reducer: {
        desired: desiredReducer,
        existing: existingReducer,
      },
    });

    render(
      <Provider store={store}>
        <ExistingItems />
      </Provider>
    );

    expect(screen.queryByText("Add existing item")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Add/i }));
    expect(screen.getByText("Add existing item")).toBeTruthy();
  });

  it("opens the add form when initialShowAddForm is set", () => {
    const store = configureStore({
      reducer: {
        desired: desiredReducer,
        existing: existingReducer,
      },
    });

    render(
      <Provider store={store}>
        <ExistingItems initialShowAddForm />
      </Provider>
    );

    expect(screen.getByText("Add existing item")).toBeTruthy();
  });
});
