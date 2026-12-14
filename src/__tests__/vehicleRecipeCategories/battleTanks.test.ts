import { Vehicles } from "../../lib/models";
import { battleTankRecipes } from "../../lib/vehicles/battleTanks";

describe("battleTankRecipes category", () => {
  test("contains battle tanks", () => {
    expect(battleTankRecipes.has(Vehicles.FloodJuggernautMkVII)).toBe(true);
    expect(battleTankRecipes.has(Vehicles.FloodVeilcleaveMkX)).toBe(true);
    expect(battleTankRecipes.has(Vehicles.Lance50Lampades)).toBe(true);
  });
});
