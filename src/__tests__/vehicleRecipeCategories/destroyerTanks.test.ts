import { Vehicles } from "../../lib/models";
import { destroyerTankRecipes } from "../../lib/vehicles/destroyerTanks";

describe("destroyerTankRecipes category", () => {
  test("contains destroyer tanks", () => {
    expect(destroyerTankRecipes.has(Vehicles.NobleWidowMkXIV)).toBe(true);
  });
});
