import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { AddItemForm } from "../app/components/AddItemForm";
import desiredReducer from "@/lib/features/desiredSlice";
import existingReducer from "@/lib/features/existingSlice";
import { Materials } from "@/lib/models";

jest.mock("../app/components/StuffCombobox", () => ({
  __esModule: true,
  default: ({
    value,
    onChange,
  }: {
    value: string;
    onChange: (value: string) => void;
  }) => (
    <input
      aria-label="Stuff search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  ),
}));

describe("AddItemForm", () => {
  function renderForm(onClose = jest.fn()) {
    const store = configureStore({
      reducer: {
        desired: desiredReducer,
        existing: existingReducer,
      },
    });

    render(
      <Provider store={store}>
        <AddItemForm onClose={onClose} />
      </Provider>
    );

    return { store, onClose };
  }

  it("keeps Add Item disabled until stuff and a positive amount are set", () => {
    renderForm();
    const addButton = screen.getByRole("button", { name: "Add Item" });
    expect(addButton).toBeDisabled();

    fireEvent.change(screen.getByLabelText("Stuff search"), {
      target: { value: Materials.ConstructionMaterials },
    });
    expect(addButton).toBeDisabled();

    fireEvent.change(screen.getByPlaceholderText("Amount"), {
      target: { value: "4" },
    });
    expect(addButton).not.toBeDisabled();
  });

  it("dispatches an existing item and closes on add", () => {
    const { store, onClose } = renderForm();

    fireEvent.change(screen.getByLabelText("Stuff search"), {
      target: { value: Materials.ConstructionMaterials },
    });
    fireEvent.change(screen.getByPlaceholderText("Amount"), {
      target: { value: "4" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Add Item" }));

    expect(store.getState().existing.items).toEqual([
      expect.objectContaining({
        stuffName: Materials.ConstructionMaterials,
        count: 4,
      }),
    ]);
    expect(onClose).toHaveBeenCalled();
  });

  it("cancel clears fields and calls onClose", () => {
    const { onClose } = renderForm();

    fireEvent.change(screen.getByLabelText("Stuff search"), {
      target: { value: Materials.ConstructionMaterials },
    });
    fireEvent.change(screen.getByPlaceholderText("Amount"), {
      target: { value: "2" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onClose).toHaveBeenCalled();
    expect(screen.getByLabelText("Stuff search")).toHaveValue("");
    expect(screen.getByPlaceholderText("Amount")).toHaveValue(null);
  });
});
