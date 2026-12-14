/**
 * Generator rated output + wiki fuel reference data (not building crafts).
 */
import { Liquids, RawResources } from "../lib/models";
import { ProductionBuildings } from "../lib/buildings/production";
import { RecipiesByStuff } from "../lib/recipes";
import {
  GENERATOR_DEFAULT_OUTPUT_MW,
  GENERATOR_FUEL_LINES,
  isGeneratorBuilding,
} from "../lib/generators";

describe("generators", () => {
  test("isGeneratorBuilding matches rated plants only", () => {
    expect(isGeneratorBuilding(ProductionBuildings.DieselPowerPlant)).toBe(
      true
    );
    expect(isGeneratorBuilding(ProductionBuildings.PowerStation)).toBe(true);
    expect(isGeneratorBuilding(ProductionBuildings.MaterialsFactory)).toBe(
      false
    );
  });

  test("fuel lines match wiki outputs without being building crafts", () => {
    const dieselLines = GENERATOR_FUEL_LINES.filter(
      (line) => line.site === ProductionBuildings.DieselPowerPlant
    );
    expect(dieselLines.map((l) => l.outputPowerMw)).toEqual([5, 12, 5]);
    expect(dieselLines[0].required).toEqual([
      { stuff: Liquids.Diesel, count: 25 },
    ]);

    const stationLines = GENERATOR_FUEL_LINES.filter(
      (line) => line.site === ProductionBuildings.PowerStation
    );
    expect(stationLines.map((l) => l.outputPowerMw)).toEqual([10, 10, 16, 16]);
    expect(stationLines[2].producedExtras).toEqual([
      { stuff: RawResources.Sulfur, count: 5 },
    ]);
  });

  test("calculator recipes for generators are construction-only", () => {
    for (const stuff of Object.keys(GENERATOR_DEFAULT_OUTPUT_MW)) {
      const recipes = RecipiesByStuff.get(stuff)!;
      expect(recipes).toHaveLength(1);
      expect(recipes[0].outputPowerMw).toBeUndefined();
      expect(recipes[0].produced).toEqual([{ stuff, count: 1 }]);
    }
  });
});
