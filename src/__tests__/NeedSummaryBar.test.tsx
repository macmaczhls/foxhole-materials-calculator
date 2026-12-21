import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { NeedSummaryBar } from "../app/components/NeedSummaryBar";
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

function createStore() {
  return configureStore({
    reducer: {
      desired: desiredReducer,
      existing: existingReducer,
    },
  });
}

describe("NeedSummaryBar", () => {
  it("shows awaiting data and opens Report", () => {
    const onViewReport = jest.fn();
    const store = createStore();

    render(
      <Provider store={store}>
        <NeedSummaryBar onViewReport={onViewReport} />
      </Provider>
    );

    expect(screen.getByLabelText("Need summary")).toHaveTextContent(
      "Need: awaiting data"
    );

    fireEvent.click(screen.getByRole("button", { name: "View Report" }));
    expect(onViewReport).toHaveBeenCalled();
  });

  it("summarizes filled Need with a production site", () => {
    const store = createStore();
    const rowId = store.getState().desired.rows[0].id;
    store.dispatch(
      changeStuff({ rowId, value: Materials.ConstructionMaterials })
    );
    store.dispatch(changeCount({ rowId, value: "1" }));

    render(
      <Provider store={store}>
        <NeedSummaryBar onViewReport={jest.fn()} />
      </Provider>
    );

    expect(screen.getByLabelText("Need summary").textContent).toMatch(
      /^Need: .+ · /
    );
  });
});
