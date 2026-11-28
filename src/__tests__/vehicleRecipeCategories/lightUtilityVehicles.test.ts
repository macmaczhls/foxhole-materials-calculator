import { Vehicles } from "../../lib/models";
import { lightUtilityVehicleRecipes } from "../../lib/vehicles/lightUtilityVehicles";

describe("lightUtilityVehicleRecipes category", () => {
  test("contains light utility vehicles", () => {
    expect(lightUtilityVehicleRecipes.has(Vehicles.UV05aArgonaut)).toBe(true);
  });
});
