import { configureStore } from "@reduxjs/toolkit";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { Report } from "../app/components/Report";
import desiredReducer, {
  addRow,
  changeCount,
  changeStuff,
  selectTreeRecipe,
} from "@/lib/features/desiredSlice";
import existingReducer from "@/lib/features/existingSlice";
import { Materials } from "@/lib/models";
import { ProductionBuildings } from "@/lib/buildings/production";
import { RecipiesByStuff } from "@/lib/recipes";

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
  it("shows the empty guidance when nothing is selected", () => {
    renderReport();
    expect(
      screen.getByText(
        "Choose items and set quantities to see the material requirements"
      )
    ).toBeTruthy();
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

  it("uses selected fuel recipe output for generator supply", () => {
    renderReport((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({
          rowId,
          value: ProductionBuildings.DieselPowerPlant,
        })
      );
      store.dispatch(changeCount({ rowId, value: "1" }));
      const petrolRecipe = RecipiesByStuff.get(
        ProductionBuildings.DieselPowerPlant
      )![2];
      store.dispatch(
        selectTreeRecipe({
          rowId,
          treePath: [ProductionBuildings.DieselPowerPlant],
          recipe: petrolRecipe,
        })
      );
    });

    expect(screen.getByText("Generator supply: 12 MW")).toBeTruthy();
  });
});
