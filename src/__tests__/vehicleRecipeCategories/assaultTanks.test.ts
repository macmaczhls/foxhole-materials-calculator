import { Vehicles } from "../../lib/models";
import { assaultTankRecipes } from "../../lib/vehicles/assaultTanks";

describe("assaultTankRecipes category", () => {
  test("contains assault tanks", () => {
    expect(assaultTankRecipes.has(Vehicles.Falchion)).toBe(true);
  });
});
