import { Vehicles } from "../../lib/models";
import { logisticsVehicleRecipes } from "../../lib/recipes/logisticsVehicles";

describe("logisticsVehicleRecipes category", () => {
  test("contains fuel tankers", () => {
    expect(logisticsVehicleRecipes.has(Vehicles.DunneFuelrunner2d)).toBe(true);
    expect(logisticsVehicleRecipes.has(Vehicles.RR3StolonTanker)).toBe(true);
  });
});
