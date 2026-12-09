import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { ItemsManager } from "../app/components/ItemsManager";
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

describe("ItemsManager", () => {
  it("starts on Desired items and can switch to Existing items", () => {
    const store = configureStore({
      reducer: {
        desired: desiredReducer,
        existing: existingReducer,
      },
    });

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
