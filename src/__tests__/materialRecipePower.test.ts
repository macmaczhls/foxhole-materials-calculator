/**
 * Spot-checks that material crafts carry wiki-aligned productionSite + powerMw.
 */
import { Materials, RawResources, Liquids } from "../lib/models";
import { RecipiesByStuff } from "../lib/recipes";
import { ProductionSites } from "../lib/productionSites";

describe("material recipe facility power", () => {
  test("Construction Materials default craft is Materials Factory at 2 MW", () => {
    const recipe = RecipiesByStuff.get(Materials.ConstructionMaterials)![0];
    expect(recipe.productionSite).toBe(ProductionSites.MaterialsFactory);
    expect(recipe.powerMw).toBe(2);
  });

  test("Assembly Materials I is Materials Factory forge at 2 MW", () => {
    const recipe = RecipiesByStuff.get(Materials.AssemblyMaterialsI)![0];
    expect(recipe.productionSite).toBe(ProductionSites.MaterialsFactory);
    expect(recipe.powerMw).toBe(2);
  });

  test("Assembly Materials III is Metalworks Blast Furnace at 5 MW", () => {
    const recipe = RecipiesByStuff.get(Materials.AssemblyMaterialsIII)![0];
    expect(recipe.productionSite).toBe(ProductionSites.MetalworksFactory);
    expect(recipe.powerMw).toBe(5);
  });

  test("Processed Construction Materials base craft is Metalworks at 5 MW", () => {
    const recipe = RecipiesByStuff.get(
      Materials.ProcessedConstructionMaterials
    )![0];
    expect(recipe.productionSite).toBe(ProductionSites.MetalworksFactory);
    expect(recipe.powerMw).toBe(5);
  });

  test("Coke base craft is Coal Refinery at 3 MW", () => {
    const recipe = RecipiesByStuff.get(RawResources.Coke)![0];
    expect(recipe.productionSite).toBe(ProductionSites.CoalRefinery);
    expect(recipe.powerMw).toBe(3);
  });

  test("Petrol base craft is Oil Refinery at 1 MW", () => {
    const recipe = RecipiesByStuff.get(Liquids.Petrol)![0];
    expect(recipe.productionSite).toBe(ProductionSites.OilRefinery);
    expect(recipe.powerMw).toBe(1);
  });

  test("Thermal Shielding is Ammunition Factory at 4 MW", () => {
    const recipe = RecipiesByStuff.get(Materials.ThermalShielding)![0];
    expect(recipe.productionSite).toBe(ProductionSites.AmmunitionFactory);
    expect(recipe.powerMw).toBe(4);
  });

  test("Basic Materials is Refinery without power draw", () => {
    const recipe = RecipiesByStuff.get(Materials.BasicMaterials)![0];
    expect(recipe.productionSite).toBe(ProductionSites.Refinery);
    expect(recipe.powerMw).toBeUndefined();
  });

  test("Heavy Oil cracking uses fractional 1.5 MW", () => {
    const recipes = RecipiesByStuff.get(Liquids.HeavyOil)!;
    const cracking = recipes.find(
      (r) => r.required.length === 1 && r.required[0].stuff === Liquids.Oil
    )!;
    expect(cracking.productionSite).toBe(ProductionSites.OilRefinery);
    expect(cracking.powerMw).toBe(1.5);
  });
});
