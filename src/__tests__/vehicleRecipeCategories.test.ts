/**
 * Central vehicle recipe registry integrity.
 * Per-category spot checks live under `./vehicleRecipeCategories/`.
 */
import { Vehicles, availableMaterials } from "../lib/models";
import { vehicleRecipes } from "../lib/recipes/vehicles";
import { armouredFightingVehicleRecipes } from "../lib/vehicles/armouredFightingVehicles";
import { fieldWeaponRecipes } from "../lib/vehicles/fieldWeapons";
import { tankRecipes } from "../lib/vehicles/tanks";
import { logisticsVehicleRecipes } from "../lib/vehicles/logisticsVehicles";
import { scoutVehicleRecipes } from "../lib/vehicles/scoutVehicles";
import { lightTankRecipes } from "../lib/vehicles/lightTanks";
import { assaultTankRecipes } from "../lib/vehicles/assaultTanks";
import { siegeTankRecipes } from "../lib/vehicles/siegeTanks";
import { destroyerTankRecipes } from "../lib/vehicles/destroyerTanks";
import { battleTankRecipes } from "../lib/vehicles/battleTanks";
import { cruiserTankRecipes } from "../lib/vehicles/cruiserTanks";
import { superTankRecipes } from "../lib/vehicles/superTanks";
import { constructionVehicleRecipes } from "../lib/vehicles/constructionVehicles";
import { lightUtilityVehicleRecipes } from "../lib/vehicles/lightUtilityVehicles";
import { motorcycleRecipes } from "../lib/vehicles/motorcycles";

describe("Vehicle Recipe Organization", () => {
  describe("Central Registry", () => {
    test("vehicleRecipes contains a recipe for every vehicle listed in availableMaterials", () => {
      const vehicleValues = new Set(Object.values(Vehicles));
      const vehiclesInMaterials = availableMaterials
        .map((s) => s.name)
        .filter((name) => vehicleValues.has(name as Vehicles));

      expect(vehiclesInMaterials.length).toBeGreaterThan(0);
      for (const vehicleName of vehiclesInMaterials) {
        expect(vehicleRecipes.has(vehicleName)).toBe(true);
      }
    });

    test("vehicleRecipes contains recipes from armouredFightingVehicles", () => {
      expect(vehicleRecipes.has(Vehicles.Xiphos)).toBe(true);
      expect(vehicleRecipes.has(Vehicles.Actaeon)).toBe(true);
      expect(vehicleRecipes.has(Vehicles.Acheron)).toBe(true);
      expect(vehicleRecipes.has(Vehicles.Javelin)).toBe(true);
    });

    test("vehicleRecipes contains recipes from fieldWeapons", () => {
      expect(vehicleRecipes.has(Vehicles.Swallowtail)).toBe(true);
      expect(vehicleRecipes.has(Vehicles.Wolfhound)).toBe(true);
    });

    test("vehicleRecipes contains recipes from tanks", () => {
      expect(vehicleRecipes.has(Vehicles.KingSpireMkI)).toBe(true);
    });

    test("vehicleRecipes contains recipes from siegeTanks", () => {
      expect(vehicleRecipes.has(Vehicles.HC7Ballista)).toBe(true);
    });

    test("vehicleRecipes contains recipes from superTanks", () => {
      expect(vehicleRecipes.has(Vehicles.CullenPredatorMkIII)).toBe(true);
      expect(vehicleRecipes.has(Vehicles.O75bAres)).toBe(true);
    });

    test("vehicleRecipes contains recipes from lightUtilityVehicles", () => {
      expect(vehicleRecipes.has(Vehicles.UV05aArgonaut)).toBe(true);
    });

    test("vehicleRecipes contains recipes from motorcycles", () => {
      expect(vehicleRecipes.has(Vehicles.O3MMCaster)).toBe(true);
    });

    test("all vehicle recipes return same data whether accessed from category or central registry", () => {
      expect(vehicleRecipes.get(Vehicles.Xiphos)).toEqual(
        armouredFightingVehicleRecipes.get(Vehicles.Xiphos)
      );
      expect(vehicleRecipes.get(Vehicles.Swallowtail)).toEqual(
        fieldWeaponRecipes.get(Vehicles.Swallowtail)
      );
      expect(vehicleRecipes.get(Vehicles.KingSpireMkI)).toEqual(
        tankRecipes.get(Vehicles.KingSpireMkI)
      );
      expect(vehicleRecipes.get(Vehicles.UV05aArgonaut)).toEqual(
        lightUtilityVehicleRecipes.get(Vehicles.UV05aArgonaut)
      );
      expect(vehicleRecipes.get(Vehicles.O3MMCaster)).toEqual(
        motorcycleRecipes.get(Vehicles.O3MMCaster)
      );
    });
  });

  describe("Recipe Integrity", () => {
    test("all vehicle recipes have at least one recipe", () => {
      for (const [, recipes] of vehicleRecipes.entries()) {
        expect(recipes.length).toBeGreaterThan(0);
        expect(recipes[0]).toHaveProperty("id");
        expect(recipes[0]).toHaveProperty("required");
        expect(recipes[0]).toHaveProperty("produced");
      }
    });

    test("vehicle recipes are properly categorized and not duplicated", () => {
      const allCategoryRecipes = [
        ...armouredFightingVehicleRecipes.keys(),
        ...fieldWeaponRecipes.keys(),
        ...tankRecipes.keys(),
        ...logisticsVehicleRecipes.keys(),
        ...scoutVehicleRecipes.keys(),
        ...lightTankRecipes.keys(),
        ...assaultTankRecipes.keys(),
        ...siegeTankRecipes.keys(),
        ...destroyerTankRecipes.keys(),
        ...battleTankRecipes.keys(),
        ...cruiserTankRecipes.keys(),
        ...superTankRecipes.keys(),
        ...constructionVehicleRecipes.keys(),
        ...lightUtilityVehicleRecipes.keys(),
        ...motorcycleRecipes.keys(),
      ];

      const uniqueVehicles = new Set(allCategoryRecipes);
      expect(uniqueVehicles.size).toBe(allCategoryRecipes.length);
    });
  });
});
