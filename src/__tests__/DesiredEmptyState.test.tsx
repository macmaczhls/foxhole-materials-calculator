import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { DesiredEmptyState } from "../app/components/DesiredEmptyState";
import desiredReducer from "@/lib/features/desiredSlice";
import existingReducer from "@/lib/features/existingSlice";
import { Materials } from "@/lib/models";

jest.mock("../app/components/StuffCombobox", () => ({
  __esModule: true,
  default: ({
    value,
    onChange,
    placeholder,
  }: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
  }) => (
    <input
      aria-label="Desired search"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  ),
}));

describe("DesiredEmptyState", () => {
  it("renders the first-run search CTA and wires StuffCombobox to the first row", () => {
    const store = configureStore({
      reducer: {
        desired: desiredReducer,
        existing: existingReducer,
      },
    });

    render(
      <Provider store={store}>
        <DesiredEmptyState />
      </Provider>
    );

    expect(
      screen.getByRole("heading", { name: "What are you building?" })
    ).toBeTruthy();
    expect(
      screen.getByText("Add desired outputs to start a plan")
    ).toBeTruthy();
    expect(
      screen.getByPlaceholderText("Search vehicles, materials, buildings...")
    ).toBeTruthy();

    fireEvent.change(screen.getByLabelText("Desired search"), {
      target: { value: Materials.ConstructionMaterials },
    });

    expect(store.getState().desired.rows[0].stuffName).toBe(
      Materials.ConstructionMaterials
    );
  });
});
