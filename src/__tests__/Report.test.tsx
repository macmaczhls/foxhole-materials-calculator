import { configureStore } from "@reduxjs/toolkit";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { Report } from "../app/components/Report";
import desiredReducer, {
  addRow,
  changeCount,
  changeStuff,
} from "@/lib/features/desiredSlice";
import existingReducer from "@/lib/features/existingSlice";
import { Materials, Vehicles } from "@/lib/models";
import { ProductionBuildings } from "@/lib/buildings/production";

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

function renderReport(
  configure?: (store: ReturnType<typeof createStore>) => void
) {
  const store = createStore();
  configure?.(store);

  render(
    <Provider store={store}>
      <Report />
    </Provider>
  );

  return store;
}

describe("Report", () => {
  it("shows the dimmed Need placeholder when nothing is selected", () => {
    renderReport();
    expect(screen.getByLabelText("Need summary placeholder")).toBeTruthy();
    expect(screen.getByText("Materials")).toBeTruthy();
    expect(screen.getAllByText("0 awaiting data")).toHaveLength(3);
  });

  it("shows initial and calculated sections for a desired item", () => {
    renderReport((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({ rowId, value: Materials.ConstructionMaterials })
      );
      store.dispatch(changeCount({ rowId, value: "5" }));
    });
    expect(screen.getByText("Initial components")).toBeTruthy();
    expect(screen.getByText("Calculated components")).toBeTruthy();
  });

  it("shows planned peak electricity for powered material crafts", () => {
    renderReport((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({ rowId, value: Materials.ConstructionMaterials })
      );
      store.dispatch(changeCount({ rowId, value: "5" }));
    });
    expect(screen.getByText("Electricity")).toBeTruthy();
    expect(screen.getByText("Planned peak (demand): 2 MW")).toBeTruthy();
    expect(
      screen.getByText(/Facility power networks cap at 30 MW/, { exact: false })
    ).toBeTruthy();
  });

  it("shows generator supply and balance against demand", () => {
    renderReport((store) => {
      const materialRowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({
          rowId: materialRowId,
          value: Materials.ConstructionMaterials,
        })
      );
      store.dispatch(changeCount({ rowId: materialRowId, value: "5" }));
      store.dispatch(addRow());
      const generatorRowId = store.getState().desired.rows[1].id;
      store.dispatch(
        changeStuff({
          rowId: generatorRowId,
          value: ProductionBuildings.DieselPowerPlant,
        })
      );
      store.dispatch(changeCount({ rowId: generatorRowId, value: "2" }));
    });

    expect(screen.getByText("Planned peak (demand): 2 MW")).toBeTruthy();
    expect(screen.getByText("Generator supply: 10 MW")).toBeTruthy();
    expect(screen.getByText("Balance: 8 MW surplus")).toBeTruthy();
  });

  it("shows absolute shortfall without a negative MW figure", () => {
    renderReport((store) => {
      const vehicleRowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({ rowId: vehicleRowId, value: Vehicles.FloodMkI })
      );
      store.dispatch(changeCount({ rowId: vehicleRowId, value: "1" }));
      store.dispatch(addRow());
      const generatorRowId = store.getState().desired.rows[1].id;
      store.dispatch(
        changeStuff({
          rowId: generatorRowId,
          value: ProductionBuildings.DieselPowerPlant,
        })
      );
      store.dispatch(changeCount({ rowId: generatorRowId, value: "1" }));
    });

    // Nested powered crafts make demand > 5 MW; 1 Diesel Power Plant = 5 MW supply
    expect(screen.getByText("Generator supply: 5 MW")).toBeTruthy();
    expect(screen.getByText("Balance: 21 MW shortfall")).toBeTruthy();
    expect(screen.queryByText(/-\d+ MW/)).toBeNull();
  });
});
