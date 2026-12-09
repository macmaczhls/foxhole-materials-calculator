import { configureStore } from "@reduxjs/toolkit";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { Report } from "../app/components/Report";
import desiredReducer, {
  changeCount,
  changeStuff,
} from "@/lib/features/desiredSlice";
import existingReducer from "@/lib/features/existingSlice";
import { Materials } from "@/lib/models";

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ alt, ...props }: { alt: string; [key: string]: unknown }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={alt} {...props} />;
  },
}));

function renderReport(prefill = false) {
  const store = configureStore({
    reducer: {
      desired: desiredReducer,
      existing: existingReducer,
    },
  });

  if (prefill) {
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(
      changeStuff({ rowId, value: Materials.ConstructionMaterials })
    );
    store.dispatch(changeCount({ rowId, value: "5" }));
  }

  render(
    <Provider store={store}>
      <Report />
    </Provider>
  );

  return store;
}

describe("Report", () => {
  it("shows the empty guidance when nothing is selected", () => {
    renderReport(false);
    expect(
      screen.getByText(
        "Choose items and set quantities to see the material requirements"
      )
    ).toBeTruthy();
  });

  it("shows initial and calculated sections for a desired item", () => {
    renderReport(true);
    expect(screen.getByText("Initial components")).toBeTruthy();
    expect(screen.getByText("Calculated components")).toBeTruthy();
  });
});
