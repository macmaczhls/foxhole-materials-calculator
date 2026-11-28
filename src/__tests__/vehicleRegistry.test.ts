/**
 * Integrity checks for the split Vehicles / icons / chapter registries.
 */
import { ICONS_MAP } from "../lib/constants";
import { Vehicles, availableMaterials } from "../lib/models";
import {
  InfantryCars,
  NavalVehicles,
  availableVehicleMaterials,
  vehicleIcons,
} from "../lib/vehicles";
import {
  WIKI_TYPE_CHAPTER_MAP,
  infantryCarsChapterMap,
  navalVehiclesChapterMap,
} from "../lib/wikiVehicleSync/chapters";

describe("split vehicle registries", () => {
  test("Vehicles re-export includes category enum members", () => {
    expect(Vehicles.BMSBluefin).toBe(NavalVehicles.BMSBluefin);
    expect(Vehicles.AegisSteelbreakerK5a).toBe(
      InfantryCars.AegisSteelbreakerK5a
    );
    expect(Vehicles.OBrienWarsmithV215).toBe(InfantryCars.OBrienWarsmithV215);
  });

  test("availableVehicleMaterials covers every Vehicles value", () => {
    const names = new Set(availableVehicleMaterials.map((s) => s.name));
    for (const name of Object.values(Vehicles)) {
      expect(names.has(name)).toBe(true);
    }
    expect(availableVehicleMaterials).toHaveLength(
      Object.values(Vehicles).length
    );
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
