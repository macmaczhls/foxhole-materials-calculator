import { render, screen } from "@testing-library/react";
import { RecipeDisplay } from "../app/components/RecipeDisplay";
import { Materials, RawResources, type IRecipe } from "../lib/models";
import { ProductionSites } from "../lib/productionSites";

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ alt, ...props }: { alt: string; [key: string]: unknown }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={alt} {...props} />;
  },
}));

describe("RecipeDisplay", () => {
  it("shows Gathering when a recipe has no required inputs", () => {
    const recipe: IRecipe = {
      id: "gather",
      required: [],
      produced: [{ stuff: RawResources.Salvage, count: 10 }],
    };

    render(<RecipeDisplay recipe={recipe} />);

    expect(screen.getByLabelText("Gathering")).toBeTruthy();
    expect(screen.getByText("Gathering")).toBeTruthy();
    expect(screen.getByText("10")).toBeTruthy();
  });

  it("renders required and produced stuff icons", () => {
    const recipe: IRecipe = {
      id: "cm",
      required: [{ stuff: RawResources.Salvage, count: 10 }],
      produced: [{ stuff: Materials.ConstructionMaterials, count: 1 }],
    };

    render(<RecipeDisplay recipe={recipe} />);

    expect(screen.queryByText("Gathering")).toBeNull();
    expect(screen.getByText("10")).toBeTruthy();
    expect(screen.getByText("1")).toBeTruthy();
  });

  it("shows production site when present on the recipe", () => {
    const recipe: IRecipe = {
      id: 42,
      required: [{ stuff: Materials.BasicMaterials, count: 100 }],
      produced: [{ stuff: "R-1 Hauler", count: 1 }],
      productionSite: ProductionSites.Garage,
    };

    render(<RecipeDisplay recipe={recipe} />);

    expect(screen.getByText("at Garage")).toBeTruthy();
  });

  it("shows facility power when powerMw is set", () => {
    const recipe: IRecipe = {
      id: 43,
      required: [{ stuff: RawResources.Salvage, count: 10 }],
      produced: [{ stuff: Materials.ConstructionMaterials, count: 1 }],
      productionSite: ProductionSites.MaterialsFactory,
      powerMw: 2,
    };

    render(<RecipeDisplay recipe={recipe} />);

    expect(screen.getByText("2 MW")).toBeTruthy();
  });

  it("shows generator supply when outputPowerMw is set", () => {
    const recipe: IRecipe = {
      id: 44,
      required: [{ stuff: "Diesel", count: 25 }],
      produced: [{ stuff: "Diesel Power Plant", count: 1 }],
      outputPowerMw: 5,
    };

    render(<RecipeDisplay recipe={recipe} />);

    expect(screen.getByText("supplies 5 MW")).toBeTruthy();
  });
});

