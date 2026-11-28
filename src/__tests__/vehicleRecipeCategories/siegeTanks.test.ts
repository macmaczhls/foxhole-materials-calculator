import { Vehicles } from "../../lib/models";
import { siegeTankRecipes } from "../../lib/vehicles/siegeTanks";

describe("siegeTankRecipes category", () => {
  test("contains siege tanks", () => {
    expect(siegeTankRecipes.has(Vehicles.HC7Ballista)).toBe(true);
  });
});
