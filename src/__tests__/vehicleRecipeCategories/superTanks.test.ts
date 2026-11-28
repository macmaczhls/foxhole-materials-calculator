import { Vehicles } from "../../lib/models";
import { superTankRecipes } from "../../lib/recipes/superTanks";

describe("superTankRecipes category", () => {
  test("contains super tanks", () => {
    expect(superTankRecipes.has(Vehicles.CullenPredatorMkIII)).toBe(true);
    expect(superTankRecipes.has(Vehicles.O75bAres)).toBe(true);
  });
});
