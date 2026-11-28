import { Vehicles } from "../../lib/models";
import { fieldWeaponRecipes } from "../../lib/vehicles/fieldWeapons";

describe("fieldWeaponRecipes category", () => {
  test("contains field AT rifles and machine guns", () => {
    expect(fieldWeaponRecipes.has(Vehicles.DuncansCoin20mm)).toBe(true);
    expect(fieldWeaponRecipes.has(Vehicles.GA6Cestus)).toBe(true);
    expect(fieldWeaponRecipes.has(Vehicles.Swallowtail)).toBe(true);
    expect(fieldWeaponRecipes.has(Vehicles.Sagittarii)).toBe(true);
  });

  test("contains field guns and artillery", () => {
    expect(fieldWeaponRecipes.has(Vehicles.WaspNest)).toBe(true);
    expect(fieldWeaponRecipes.has(Vehicles.Koronides)).toBe(true);
    expect(fieldWeaponRecipes.has(Vehicles.Wolfhound)).toBe(true);
    expect(fieldWeaponRecipes.has(Vehicles.CollinsCannon)).toBe(true);
    expect(fieldWeaponRecipes.has(Vehicles.BatteringRam)).toBe(true);
    expect(fieldWeaponRecipes.has(Vehicles.Falconer)).toBe(true);
    expect(fieldWeaponRecipes.has(Vehicles.Tisiphone)).toBe(true);
    expect(fieldWeaponRecipes.has(Vehicles.Alekto)).toBe(true);
    expect(fieldWeaponRecipes.has(Vehicles.Rampart)).toBe(true);
    expect(fieldWeaponRecipes.has(Vehicles.Smelter)).toBe(true);
    expect(fieldWeaponRecipes.has(Vehicles.Stockade)).toBe(true);
    expect(fieldWeaponRecipes.has(Vehicles.StygianBolt)).toBe(true);
  });
});
