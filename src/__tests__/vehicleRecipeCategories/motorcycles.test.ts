import { Vehicles } from "../../lib/models";
import { motorcycleRecipes } from "../../lib/vehicles/motorcycles";

describe("motorcycleRecipes category", () => {
  test("contains motorcycles", () => {
    expect(motorcycleRecipes.has(Vehicles.O3MMCaster)).toBe(true);
    expect(motorcycleRecipes.has(Vehicles.FadenAndCoAugurRelayBike)).toBe(true);
    expect(motorcycleRecipes.has(Vehicles.Kb12Oracle)).toBe(true);
  });
});
