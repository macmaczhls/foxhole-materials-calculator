import { Vehicles } from "../../lib/models";
import { assaultTankRecipes } from "../../lib/recipes/assaultTanks";

describe("assaultTankRecipes category", () => {
  test("contains assault tanks", () => {
    expect(assaultTankRecipes.has(Vehicles.Falchion)).toBe(true);
  });
});
