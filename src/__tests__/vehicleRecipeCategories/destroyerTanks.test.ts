import { Vehicles } from "../../lib/models";
import { destroyerTankRecipes } from "../../lib/recipes/destroyerTanks";

describe("destroyerTankRecipes category", () => {
  test("contains destroyer tanks", () => {
    expect(destroyerTankRecipes.has(Vehicles.NobleWidowMkXIV)).toBe(true);
  });
});
