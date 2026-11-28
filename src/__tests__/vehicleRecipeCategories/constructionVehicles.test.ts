import { Vehicles } from "../../lib/models";
import { constructionVehicleRecipes } from "../../lib/vehicles/constructionVehicles";

describe("constructionVehicleRecipes category", () => {
  test("contains construction vehicles", () => {
    expect(
      constructionVehicleRecipes.has(Vehicles.BMSUniversalAssemblyRig)
    ).toBe(true);
  });
});
