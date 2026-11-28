import { Vehicles } from "../../lib/models";
import { tankRecipes } from "../../lib/vehicles/tanks";

describe("tankRecipes category", () => {
  test("contains scout tanks", () => {
    expect(tankRecipes.has(Vehicles.KingSpireMkI)).toBe(true);
    expect(tankRecipes.has(Vehicles.KingJesterMkI1)).toBe(true);
    expect(tankRecipes.has(Vehicles.KingGallantMkII)).toBe(true);
  });
});
