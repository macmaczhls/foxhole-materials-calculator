/**
 * Integrity checks for the split Vehicles / icons / chapter registries.
 * Vehicle stuff-list entries are derived from pack names (no per-category
 * materials arrays).
 */
import { ICONS_MAP } from "../lib/constants";
import { Vehicles, availableMaterials } from "../lib/models";
import {
  availableVehicleMaterials,
  materialsFromNames,
  vehicleCategoryPacks,
  vehicleIcons,
} from "../lib/vehicles";
import * as ambulancesModule from "../lib/vehicles/ambulances";
import * as navalVehiclesModule from "../lib/vehicles/navalVehicles";
import { LightTanks } from "../lib/vehicles/lightTanks";
import { NavalVehicles } from "../lib/vehicles/navalVehicles";
import { InfantryCars } from "../lib/vehicles/trains/infantryCars";
import { WIKI_TYPE_CHAPTER_MAP } from "../lib/wikiVehicleSync/chapters";

describe("split vehicle registries", () => {
  test("Vehicles re-export includes category enum members", () => {
    expect(Vehicles.BMSBluefin).toBe(NavalVehicles.BMSBluefin);
    expect(Vehicles.Nakki).toBe(NavalVehicles.Nakki);
    expect(Vehicles.TummlerByVAC).toBe(NavalVehicles.TummlerByVAC);
    expect(Vehicles.Conqueror).toBe(NavalVehicles.Conqueror);
    expect(Vehicles.ACbTrident).toBe(NavalVehicles.ACbTrident);
    expect(Vehicles.Mercy).toBe(NavalVehicles.Mercy);
    expect(Vehicles.Poseidon).toBe(NavalVehicles.Poseidon);
    expect(Vehicles.RonanFathomer68A4).toBe(NavalVehicles.RonanFathomer68A4);
    expect(Vehicles.TypeFAbyssTrawler).toBe(NavalVehicles.TypeFAbyssTrawler);
    expect(Vehicles.AFePalaemon).toBe(NavalVehicles.AFePalaemon);
    expect(Vehicles.Hodari).toBe(NavalVehicles.Hodari);
    expect(Vehicles.RinnspeirReefwardPatrolBoat).toBe(
      NavalVehicles.RinnspeirReefwardPatrolBoat
    );
    expect(Vehicles.HA1Sagaris).toBe(LightTanks.HA1Sagaris);
    expect(Vehicles.SharkeyDevittBirdeaterMkI).toBe(
      LightTanks.SharkeyDevittBirdeaterMkI
    );
    expect(Vehicles.AegisSteelbreakerK5a).toBe(
      InfantryCars.AegisSteelbreakerK5a
    );
    expect(Vehicles.OBrienWarsmithV215).toBe(InfantryCars.OBrienWarsmithV215);
  });

  test("availableVehicleMaterials is derived from pack names", () => {
    const derived = vehicleCategoryPacks.flatMap((pack) =>
      materialsFromNames(pack.names)
    );
    expect(availableVehicleMaterials).toEqual(derived);
    expect(availableVehicleMaterials).toHaveLength(
      Object.values(Vehicles).length
    );
  });

  test("category packs do not export pass-through materials arrays", () => {
    expect(
      Object.keys(ambulancesModule).some((key) => key.endsWith("Materials"))
    ).toBe(false);
    expect(
      Object.keys(navalVehiclesModule).some((key) => key.endsWith("Materials"))
    ).toBe(false);
  });

  test("availableMaterials includes all vehicle materials", () => {
    const materialNames = new Set(availableMaterials.map((s) => s.name));
    for (const name of Object.values(Vehicles)) {
      expect(materialNames.has(name)).toBe(true);
    }
  });

  test("vehicleIcons covers every Vehicles value and feeds ICONS_MAP", () => {
    expect(vehicleIcons).toHaveLength(Object.values(Vehicles).length);
    for (const [name, icon] of vehicleIcons) {
      expect(ICONS_MAP.get(name)).toBe(icon);
      expect(icon.length).toBeGreaterThan(0);
    }
  });

  test("pack wikiTypes contribute to merged WIKI_TYPE_CHAPTER_MAP", () => {
    expect(WIKI_TYPE_CHAPTER_MAP.Submarine).toBe("navalVehicles.ts");
    expect(WIKI_TYPE_CHAPTER_MAP["Light Submarine"]).toBe("navalVehicles.ts");
    expect(WIKI_TYPE_CHAPTER_MAP["Combat Car"]).toBe("trains/infantryCars.ts");
    expect(WIKI_TYPE_CHAPTER_MAP["Storage Ship"]).toBe("navalVehicles.ts");
    expect(WIKI_TYPE_CHAPTER_MAP["Transport Aircraft"]).toBe(
      "aircrafts/transportAircrafts.ts"
    );
    expect(WIKI_TYPE_CHAPTER_MAP["Rocket-Armed Aircraft"]).toBe(
      "aircrafts/rocketArmedAircrafts.ts"
    );
  });
});
