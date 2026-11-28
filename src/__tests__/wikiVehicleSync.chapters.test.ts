/**
 * Per-category wiki chapter map coverage.
 * Leaf PRs that add a wiki type mapping should update the matching pack module.
 */
import {
  isUnmappedWikiType,
  mapWikiTypeToChapter,
} from "../lib/wikiVehicleSync";
import { unmappedChapterMap } from "../lib/wikiVehicleSync/chapters";
import { amphibiousFighterAircraftsChapterMap } from "../lib/vehicles/aircrafts/amphibiousFighterAircrafts";
import { amphibiousScoutAircraftsChapterMap } from "../lib/vehicles/aircrafts/amphibiousScoutAircrafts";
import { diveBomberAircraftsChapterMap } from "../lib/vehicles/aircrafts/diveBomberAircrafts";
import { fighterAircraftsChapterMap } from "../lib/vehicles/aircrafts/fighterAircrafts";
import { heavyBomberAircraftsChapterMap } from "../lib/vehicles/aircrafts/heavyBomberAircrafts";
import { torpedoBomberAircraftsChapterMap } from "../lib/vehicles/aircrafts/torpedoBomberAircrafts";
import { transportAircraftsChapterMap } from "../lib/vehicles/aircrafts/transportAircrafts";
import { lightTanksChapterMap } from "../lib/vehicles/lightTanks";
import { motorcyclesChapterMap } from "../lib/vehicles/motorcycles";
import { navalVehiclesChapterMap } from "../lib/vehicles/navalVehicles";
import { flatbedCarsChapterMap } from "../lib/vehicles/trains/flatbedCars";
import { infantryCarsChapterMap } from "../lib/vehicles/trains/infantryCars";

describe("wikiVehicleSync chapter maps by category", () => {
  test("light tanks chapter map", () => {
    expect(lightTanksChapterMap["Light Tank"]).toBe("lightTanks.ts");
    expect(mapWikiTypeToChapter("Light Tank")).toBe("lightTanks.ts");
  });

  test("motorcycles chapter map", () => {
    expect(motorcyclesChapterMap.Motorcycle).toBe("motorcycles.ts");
    expect(mapWikiTypeToChapter("Motorcycle")).toBe("motorcycles.ts");
  });

  test("naval chapter map", () => {
    expect(navalVehiclesChapterMap.Submarine).toBe("navalVehicles.ts");
    expect(mapWikiTypeToChapter("Submarine")).toBe("navalVehicles.ts");
    expect(navalVehiclesChapterMap["Liquid Transport Ship"]).toBe(
      "navalVehicles.ts"
    );
    expect(mapWikiTypeToChapter("Liquid Transport Ship")).toBe(
      "navalVehicles.ts"
    );
    expect(navalVehiclesChapterMap["Aircraft Carrier"]).toBe(
      "navalVehicles.ts"
    );
    expect(mapWikiTypeToChapter("Aircraft Carrier")).toBe("navalVehicles.ts");
    expect(isUnmappedWikiType("Aircraft Carrier")).toBe(false);
  });

  test("fighter aircraft chapter map", () => {
    expect(fighterAircraftsChapterMap["Fighter Aircraft"]).toBe(
      "aircrafts/fighterAircrafts.ts"
    );
    expect(mapWikiTypeToChapter("Fighter Aircraft")).toBe(
      "aircrafts/fighterAircrafts.ts"
    );
  });

  test("amphibious fighter aircraft chapter map", () => {
    expect(
      amphibiousFighterAircraftsChapterMap["Amphibious Fighter Aircraft"]
    ).toBe("aircrafts/amphibiousFighterAircrafts.ts");
    expect(mapWikiTypeToChapter("Amphibious Fighter Aircraft")).toBe(
      "aircrafts/amphibiousFighterAircrafts.ts"
    );
  });

  test("flatbed cars chapter map includes locomotive", () => {
    expect(flatbedCarsChapterMap.Locomotive).toBe("trains/flatbedCars.ts");
    expect(mapWikiTypeToChapter("Locomotive")).toBe("trains/flatbedCars.ts");
  });

  test("flatbed cars chapter map includes first aid car", () => {
    expect(flatbedCarsChapterMap["First Aid Car"]).toBe(
      "trains/flatbedCars.ts"
    );
    expect(mapWikiTypeToChapter("First Aid Car")).toBe(
      "trains/flatbedCars.ts"
    );
  });

  test("flatbed cars chapter map includes long-range artillery car", () => {
    expect(flatbedCarsChapterMap["Long-Range Artillery Car"]).toBe(
      "trains/flatbedCars.ts"
    );
    expect(mapWikiTypeToChapter("Long-Range Artillery Car")).toBe(
      "trains/flatbedCars.ts"
    );
  });

  test("infantry cars chapter map includes combat car", () => {
    expect(infantryCarsChapterMap["Combat Car"]).toBe("trains/infantryCars.ts");
    expect(mapWikiTypeToChapter("Combat Car")).toBe("trains/infantryCars.ts");
  });

  test("heavy bomber aircraft chapter map", () => {
    expect(heavyBomberAircraftsChapterMap["Heavy Bomber Aircraft"]).toBe(
      "aircrafts/heavyBomberAircrafts.ts"
    );
    expect(mapWikiTypeToChapter("Heavy Bomber Aircraft")).toBe(
      "aircrafts/heavyBomberAircrafts.ts"
    );
  });

  test("torpedo bomber aircraft chapter map", () => {
    expect(torpedoBomberAircraftsChapterMap["Torpedo Bomber Aircraft"]).toBe(
      "aircrafts/torpedoBomberAircrafts.ts"
    );
    expect(mapWikiTypeToChapter("Torpedo Bomber Aircraft")).toBe(
      "aircrafts/torpedoBomberAircrafts.ts"
    );
    expect(isUnmappedWikiType("Torpedo Bomber Aircraft")).toBe(false);
  });

  test("dive bomber aircraft chapter map", () => {
    expect(diveBomberAircraftsChapterMap["Dive Bomber Aircraft"]).toBe(
      "aircrafts/diveBomberAircrafts.ts"
    );
    expect(mapWikiTypeToChapter("Dive Bomber Aircraft")).toBe(
      "aircrafts/diveBomberAircrafts.ts"
    );
    expect(isUnmappedWikiType("Dive Bomber Aircraft")).toBe(false);
  });

  test("transport aircraft chapter map", () => {
    expect(transportAircraftsChapterMap["Transport Aircraft"]).toBe(
      "aircrafts/transportAircrafts.ts"
    );
    expect(mapWikiTypeToChapter("Transport Aircraft")).toBe(
      "aircrafts/transportAircrafts.ts"
    );
    expect(isUnmappedWikiType("Transport Aircraft")).toBe(false);
  });

  test("amphibious scout aircraft chapter map", () => {
    expect(
      amphibiousScoutAircraftsChapterMap["Amphibious Scout Aircraft"]
    ).toBe("aircrafts/amphibiousScoutAircrafts.ts");
  });

  test("unmapped chapter map covers mech and remaining gaps", () => {
    expect(unmappedChapterMap["Dive Bomber Aircraft"]).toBeUndefined();
    expect(unmappedChapterMap["Aircraft Carrier"]).toBeUndefined();
    expect(unmappedChapterMap["Transport Aircraft"]).toBeUndefined();
    expect(unmappedChapterMap.Mech).toBe("unmapped");
    expect(unmappedChapterMap["Torpedo Bomber Aircraft"]).toBeUndefined();
    expect(isUnmappedWikiType("Mech")).toBe(true);
    expect(isUnmappedWikiType("Light Tank")).toBe(false);
  });
});
