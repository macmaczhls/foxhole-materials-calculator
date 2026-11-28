import { Vehicles } from "../../lib/models";
import { cruiserTankRecipes } from "../../lib/vehicles/cruiserTanks";

describe("cruiserTankRecipes category", () => {
  test("contains cruiser tanks", () => {
    expect(cruiserTankRecipes.has(Vehicles.GallagherBrigandMkI)).toBe(true);
    expect(cruiserTankRecipes.has(Vehicles.GallagherHighwaymanMkIII)).toBe(
      true
    );
    expect(cruiserTankRecipes.has(Vehicles.GallagherThornfallMkVI)).toBe(true);
  });
});
