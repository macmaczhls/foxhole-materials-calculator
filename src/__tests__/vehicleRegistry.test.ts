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
import { NavalVehicles, navalVehiclesChapterMap } from "../lib/vehicles/navalVehicles";
import {
  InfantryCars,
  infantryCarsChapterMap,
} from "../lib/vehicles/trains/infantryCars";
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

  test("category chapter maps contribute to merged WIKI_TYPE_CHAPTER_MAP", () => {
    expect(WIKI_TYPE_CHAPTER_MAP.Submarine).toBe(
      navalVehiclesChapterMap.Submarine
    );
    expect(WIKI_TYPE_CHAPTER_MAP["Combat Car"]).toBe(
      infantryCarsChapterMap["Combat Car"]
    );
    expect(WIKI_TYPE_CHAPTER_MAP["Storage Ship"]).toBe("navalVehicles.ts");
  });
});
