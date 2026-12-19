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
import existingReducer, { addExistingItem } from "@/lib/features/existingSlice";
import { Materials, RawResources, Vehicles } from "@/lib/models";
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
  it("shows the dimmed Need placeholder when nothing is selected", () => {
    renderReport();
    expect(screen.getByLabelText("Need summary placeholder")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Need" })).toBeTruthy();
    expect(screen.getByText("Materials")).toBeTruthy();
    expect(screen.getAllByText("0 awaiting data")).toHaveLength(3);
  });

  it("groups filled results into the Need panel", () => {
    renderReport((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({ rowId, value: Materials.ConstructionMaterials })
      );
      store.dispatch(changeCount({ rowId, value: "5" }));
    });
    expect(screen.getByRole("heading", { name: "Need" })).toBeTruthy();
    expect(screen.getByText("Initial components")).toBeTruthy();
    expect(screen.getByText("After existing stock")).toBeTruthy();
    expect(screen.getByText("Buildings & power")).toBeTruthy();
    expect(screen.queryByText("Calculated components")).toBeNull();
    expect(screen.queryByText("Buildings needed")).toBeNull();
  });

  it("shows partial stock credit on adjusted raw", () => {
    renderReport((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({ rowId, value: Materials.ConstructionMaterials })
      );
      store.dispatch(changeCount({ rowId, value: "5" }));
      store.dispatch(
        addExistingItem({ stuffName: RawResources.Salvage, count: 20 })
      );
    });

    expect(screen.getAllByText("30 still needed").length).toBeGreaterThan(0);
    expect(screen.getAllByText("50").some((node) => node.tagName === "S")).toBe(
      true
    );
    expect(
      screen.getByText("−20 from stock → 30 still needed", { exact: false })
    ).toBeTruthy();
    expect(screen.queryByText("Covered")).toBeNull();
  });

  it("keeps covered raw visible instead of falling back to the placeholder", () => {
    renderReport((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({ rowId, value: Materials.ConstructionMaterials })
      );
      store.dispatch(changeCount({ rowId, value: "5" }));
      store.dispatch(
        addExistingItem({ stuffName: RawResources.Salvage, count: 50 })
      );
    });

    expect(screen.queryByLabelText("Need summary placeholder")).toBeNull();
    expect(screen.getByRole("heading", { name: "Need" })).toBeTruthy();
    expect(screen.getByText("Nothing still needed")).toBeTruthy();
    expect(screen.getByText("Covered")).toBeTruthy();
    expect(
      screen.getByText("−50 from stock → 0 still needed", { exact: false })
    ).toBeTruthy();
  });

  it("shows planned peak electricity for powered material crafts", () => {
    renderReport((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({ rowId, value: Materials.ConstructionMaterials })
      );
      store.dispatch(changeCount({ rowId, value: "5" }));
    });
    expect(screen.queryByText("Electricity")).toBeNull();
    expect(
      screen.getByText("Planned peak 2 MW · networks not simulated · 30 MW cap")
    ).toBeTruthy();
    expect(
      screen.queryByText(/Facility power networks cap at 30 MW/, {
        exact: false,
      })
    ).toBeNull();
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

    expect(
      screen.getByText("Planned peak 2 MW · networks not simulated · 30 MW cap")
    ).toBeTruthy();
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

  it("shows buildings without a power disclaimer when crafts draw no MW", () => {
    renderReport((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(changeStuff({ rowId, value: Vehicles.R1Hauler }));
      store.dispatch(changeCount({ rowId, value: "1" }));
    });

    expect(screen.getByText("Buildings & power")).toBeTruthy();
    expect(screen.getAllByText("Garage").length).toBeGreaterThan(0);
    expect(screen.queryByText(/30 MW cap/)).toBeNull();
  });

  it("shows generator supply without a planned-peak prefix when demand is zero", () => {
    renderReport((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({
          rowId,
          value: ProductionBuildings.DieselPowerPlant,
        })
      );
      store.dispatch(changeCount({ rowId, value: "1" }));
    });

    expect(screen.getByText("Generator supply: 5 MW")).toBeTruthy();
    expect(screen.getByText("networks not simulated · 30 MW cap")).toBeTruthy();
    expect(screen.queryByText(/Planned peak/)).toBeNull();
  });

  it("keeps excess by-products and batch leftover in the Need panel", () => {
    renderReport((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({ rowId, value: Materials.ConstructionMaterials })
      );
      store.dispatch(changeCount({ rowId, value: "1" }));
      const recipe = RecipiesByStuff.get(Materials.ConstructionMaterials)![1];
      store.dispatch(
        selectTreeRecipe({
          rowId,
          recipe,
          treePath: [Materials.ConstructionMaterials],
        })
      );
    });

    expect(screen.getByText("Excess components")).toBeTruthy();
    expect(screen.getAllByText(Materials.BarbedWire).length).toBeGreaterThan(0);
  });

  it("omits buildings and power when selected crafts have no site or MW", () => {
    renderReport((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(changeStuff({ rowId, value: RawResources.Components }));
      store.dispatch(changeCount({ rowId, value: "5" }));
      const recycle = RecipiesByStuff.get(RawResources.Components)!.find(
        (recipe) => recipe.productionSite == null && recipe.required.length > 0
      )!;
      store.dispatch(
        selectTreeRecipe({
          rowId,
          recipe: recycle,
          treePath: [RawResources.Components],
        })
      );
    });

    expect(screen.getByText("Initial components")).toBeTruthy();
    expect(screen.queryByText("Buildings & power")).toBeNull();
    expect(screen.queryByText(/30 MW cap/)).toBeNull();
  });

  it("shows leftover desired output when batch size overshoots", () => {
    renderReport((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(changeStuff({ rowId, value: Vehicles.Xiphos }));
      store.dispatch(changeCount({ rowId, value: "1" }));
      const mpfRecipe = RecipiesByStuff.get(Vehicles.Xiphos)!.find(
        (recipe) => (recipe.produced[0]?.count ?? 0) > 1
      )!;
      store.dispatch(
        selectTreeRecipe({
          rowId,
          recipe: mpfRecipe,
          treePath: [Vehicles.Xiphos],
        })
      );
    });

    expect(screen.getByText("Excess result")).toBeTruthy();
    expect(screen.getAllByText(Vehicles.Xiphos).length).toBeGreaterThan(0);
  });
});
