import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { CalculatorShell } from "../app/components/CalculatorShell";
import desiredReducer, {
  addRow,
  changeCount,
  changeStuff,
} from "@/lib/features/desiredSlice";
import existingReducer from "@/lib/features/existingSlice";
import { Materials } from "@/lib/models";
import { Vehicles } from "@/lib/vehicles";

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

function mockMatchMedia(matchesLg: boolean) {
  window.matchMedia = jest.fn().mockImplementation((query: string) => ({
    matches: query.includes("1024") ? matchesLg : false,
    media: query,
    onchange: null,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    addListener: jest.fn(),
    removeListener: jest.fn(),
    dispatchEvent: jest.fn(),
  }));
}

function createStore() {
  return configureStore({
    reducer: {
      desired: desiredReducer,
      existing: existingReducer,
    },
  });
}

function renderShell(
  configure?: (store: ReturnType<typeof createStore>) => void
) {
  const store = createStore();
  configure?.(store);

  render(
    <Provider store={store}>
      <CalculatorShell />
    </Provider>
  );

  return store;
}

describe("CalculatorShell", () => {
  beforeEach(() => {
    mockMatchMedia(false);
  });

  it("shows bottom task tabs below lg and keeps Recipes and Report off the Plan tab", () => {
    renderShell((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({ rowId, value: Materials.ConstructionMaterials })
      );
      store.dispatch(changeCount({ rowId, value: "1" }));
    });

    expect(screen.getByRole("tablist")).toBeTruthy();
    expect(screen.getByRole("tab", { name: "Plan" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(screen.getByRole("heading", { name: "Plan" })).toBeTruthy();
    expect(screen.getByLabelText("Need summary")).toBeTruthy();
    expect(
      screen.getByText(`Recipes: ${Materials.ConstructionMaterials}`)
    ).not.toBeVisible();
    expect(screen.queryByRole("heading", { name: "Need" })).toBeNull();
  });

  it("opens the focused recipe tree on the Recipes tab", () => {
    renderShell((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({ rowId, value: Materials.ConstructionMaterials })
      );
    });

    const scrollTo = jest.fn();
    window.scrollTo = scrollTo;

    fireEvent.click(screen.getByRole("tab", { name: "Recipes" }));

    expect(
      screen.getByText(`Recipes: ${Materials.ConstructionMaterials}`)
    ).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Plan" })).toBeNull();
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
  });

  it("opens the full Need panel from View Report", () => {
    renderShell((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({ rowId, value: Materials.ConstructionMaterials })
      );
      store.dispatch(changeCount({ rowId, value: "1" }));
    });

    fireEvent.click(screen.getByRole("button", { name: "View Report" }));

    expect(screen.getByRole("heading", { name: "Need" })).toBeTruthy();
    expect(screen.getByText("Initial components")).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Plan" })).toBeNull();
  });

  it("shows only the focused desired row tree when several items are planned", () => {
    renderShell((store) => {
      const firstId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({ rowId: firstId, value: Materials.ConstructionMaterials })
      );
      store.dispatch(addRow());
      const secondId = store.getState().desired.rows[1].id;
      store.dispatch(
        changeStuff({ rowId: secondId, value: Vehicles.DunneTransport })
      );
    });

    fireEvent.click(screen.getByRole("tab", { name: "Recipes" }));

    expect(
      screen.getByText(`Recipes: ${Materials.ConstructionMaterials}`)
    ).toBeTruthy();
    expect(
      screen.queryByText(`Recipes: ${Vehicles.DunneTransport}`)
    ).toBeNull();

    fireEvent.click(
      screen.getByRole("button", { name: Vehicles.DunneTransport })
    );
    expect(
      screen.getByText(`Recipes: ${Vehicles.DunneTransport}`)
    ).toBeTruthy();
    expect(
      screen.queryByText(`Recipes: ${Materials.ConstructionMaterials}`)
    ).toBeNull();
  });

  it("keeps the desktop Plan, Need, and Recipes shell without task tabs", () => {
    mockMatchMedia(true);
    renderShell((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(
        changeStuff({ rowId, value: Materials.ConstructionMaterials })
      );
      store.dispatch(changeCount({ rowId, value: "1" }));
    });

    expect(screen.queryByRole("tablist")).toBeNull();
    expect(screen.getByRole("heading", { name: "Plan" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Need" })).toBeTruthy();
    expect(
      screen.getByText(`Recipes: ${Materials.ConstructionMaterials}`)
    ).toBeTruthy();
    expect(screen.queryByLabelText("Need summary")).toBeNull();
  });

  it("updates Need buildings when the recipe path card changes", () => {
    mockMatchMedia(true);
    renderShell((store) => {
      const rowId = store.getState().desired.rows[0].id;
      store.dispatch(changeStuff({ rowId, value: Vehicles.R1Hauler }));
      store.dispatch(changeCount({ rowId, value: "1" }));
    });

    expect(screen.getByText("Path choice updates Need")).toBeTruthy();
    expect(screen.getAllByText("Garage").length).toBeGreaterThan(0);

    const radios = screen.getAllByRole("radio");
    fireEvent.click(radios[1]);

    expect(
      screen.getAllByText("Mass Production Factory").length
    ).toBeGreaterThan(0);
  });
});
