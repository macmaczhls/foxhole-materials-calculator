/**
 * Tests at the VehicleCategoryPack collector seam.
 */
import { ICONS_MAP } from "../lib/constants";
import { Vehicles, availableMaterials } from "../lib/models";
import {
  chapterMapFromPack,
  collectVehicleCategories,
  materialsFromNames,
  vehicleCategoryPacks,
  vehicleIcons,
  vehicleRecipes,
  wikiTypeChapterMapFromPacks,
} from "../lib/vehicles";
import { ambulancesPack } from "../lib/vehicles/ambulances";
import { navalVehiclesPack } from "../lib/vehicles/navalVehicles";
import { infantryCarsPack } from "../lib/vehicles/trains/infantryCars";
import * as chaptersBarrel from "../lib/wikiVehicleSync/chapters";
import { WIKI_TYPE_CHAPTER_MAP } from "../lib/wikiVehicleSync/chapters";
import { vehicleRecipes as recipesBarrel } from "../lib/recipes/vehicles";

describe("VehicleCategoryPack collector", () => {
  test("every pack exposes id, names, icons, recipes, and wikiTypes", () => {
    expect(vehicleCategoryPacks.length).toBeGreaterThan(0);
    for (const pack of vehicleCategoryPacks) {
      expect(pack.id.length).toBeGreaterThan(0);
      expect(pack.icons).toHaveLength(Object.values(pack.names).length);
      expect(pack.recipes).toBeInstanceOf(Map);
      expect(Array.isArray(pack.wikiTypes)).toBe(true);
    }
  });

  test("materialsFromNames derives stuff entries from the name registry", () => {
    expect(materialsFromNames(ambulancesPack.names)).toEqual([
      { name: "Dunne Responder 3e" },
    ]);
  });

  test("collector derives vehicle materials from pack names only", () => {
    const collected = collectVehicleCategories([
      ambulancesPack,
      navalVehiclesPack,
    ]);
    expect(collected.availableVehicleMaterials).toEqual([
      ...materialsFromNames(ambulancesPack.names),
      ...materialsFromNames(navalVehiclesPack.names),
    ]);
    // Co-located non-vehicle recipe keys stay out of the vehicle materials list.
    const materialNames = collected.availableVehicleMaterials.map(
      (s) => s.name
    );
    expect(materialNames).not.toContain("Naval Hull Segments");
    expect(collected.vehicleRecipes.has("Naval Hull Segments")).toBe(true);
  });

  test("chapterMapFromPack maps wiki types to `{id}.ts`", () => {
    expect(chapterMapFromPack(ambulancesPack)).toEqual({
      Ambulance: "ambulances.ts",
    });
    expect(chapterMapFromPack(infantryCarsPack)["Combat Car"]).toBe(
      "trains/infantryCars.ts"
    );
  });

  test("collectVehicleCategories merges packs into stable surfaces", () => {
    const collected = collectVehicleCategories([
      ambulancesPack,
      navalVehiclesPack,
    ]);
    expect(collected.Vehicles.DunneResponder3e).toBe("Dunne Responder 3e");
    expect(collected.Vehicles.BMSBluefin).toBe("BMS - Bluefin");
    expect(collected.availableVehicleMaterials.map((s) => s.name)).toEqual(
      expect.arrayContaining(["Dunne Responder 3e", "BMS - Bluefin"])
    );
    expect(collected.vehicleRecipes.has("Dunne Responder 3e")).toBe(true);
    expect(collected.wikiTypeChapterMap.Ambulance).toBe("ambulances.ts");
    expect(collected.wikiTypeChapterMap["Storage Ship"]).toBe(
      "navalVehicles.ts"
    );
  });

  test("collected Vehicles cover every icon and material entry", () => {
    const names = Object.values(Vehicles);
    expect(vehicleIcons).toHaveLength(names.length);
    for (const [name, icon] of vehicleIcons) {
      expect(names).toContain(name);
      expect(ICONS_MAP.get(name)).toBe(icon);
    }
    const materialNames = new Set(availableMaterials.map((s) => s.name));
    for (const name of names) {
      expect(materialNames.has(name)).toBe(true);
      expect(vehicleRecipes.has(name)).toBe(true);
    }
  });

  test("recipes barrel and chapters barrel read the same collector outputs", () => {
    expect(recipesBarrel).toBe(vehicleRecipes);
    expect(WIKI_TYPE_CHAPTER_MAP).toEqual(wikiTypeChapterMapFromPacks);
    expect(WIKI_TYPE_CHAPTER_MAP.Submarine).toBe("navalVehicles.ts");
    expect(WIKI_TYPE_CHAPTER_MAP["Combat Car"]).toBe("trains/infantryCars.ts");
  });

  test("registration seam: Vehicles and wiki map come only from packs list", () => {
    const collected = collectVehicleCategories(vehicleCategoryPacks);
    expect(Object.values(Vehicles).sort()).toEqual(
      Object.values(collected.Vehicles).sort()
    );
    expect(vehicleCategoryPacks.map((pack) => pack.id)).toEqual(
      expect.arrayContaining([
        "navalVehicles",
        "ambulances",
        "trains/infantryCars",
        "aircrafts/diveBomberAircrafts",
        "aircrafts/rocketArmedAircrafts",
        "aircrafts/transportAircrafts",
        "aircrafts/scoutAircrafts",
      ])
    );
    // Empty placeholder packs stay registered without Vehicles entries.
    expect(
      vehicleCategoryPacks.some((pack) => pack.id === "scoutVehicles")
    ).toBe(true);
  });

  test("chapters barrel exposes only the merged map and unmapped extras", () => {
    expect(Object.keys(chaptersBarrel).sort()).toEqual([
      "WIKI_TYPE_CHAPTER_MAP",
      "unmappedChapterMap",
    ]);
  });

  test("pack recipes match category recipe maps for spot-check vehicles", () => {
    expect(
      ambulancesPack.recipes.get("Dunne Responder 3e")?.length
    ).toBeGreaterThan(0);
    expect(
      navalVehiclesPack.recipes.get("BMS - Bluefin")?.length
    ).toBeGreaterThan(0);
    expect(
      infantryCarsPack.recipes.get("Aegis Steelbreaker K5a")?.length
    ).toBeGreaterThan(0);
  });
});
