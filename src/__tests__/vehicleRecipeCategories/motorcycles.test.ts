import { Vehicles } from "../../lib/models";
import { motorcycleRecipes } from "../../lib/recipes/motorcycles";

describe("motorcycleRecipes category", () => {
  test("contains motorcycles", () => {
    expect(motorcycleRecipes.has(Vehicles.O3MMCaster)).toBe(true);
  });
});
