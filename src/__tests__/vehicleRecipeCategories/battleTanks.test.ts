import { Vehicles } from "../../lib/models";
import { battleTankRecipes } from "../../lib/recipes/battleTanks";

describe("battleTankRecipes category", () => {
  test("contains battle tanks", () => {
    expect(battleTankRecipes.has(Vehicles.FloodJuggernautMkVII)).toBe(true);
  });
});
