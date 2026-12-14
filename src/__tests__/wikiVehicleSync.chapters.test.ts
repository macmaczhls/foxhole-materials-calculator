/**
 * Wiki chapter coverage via pack wikiTypes + collector (no per-pack ChapterMap exports).
 */
import {
  isUnmappedWikiType,
  mapWikiTypeToChapter,
} from "../lib/wikiVehicleSync";
import { unmappedChapterMap } from "../lib/wikiVehicleSync/chapters";
import {
  chapterMapFromPack,
  vehicleCategoryPacks,
  wikiTypeChapterMapFromPacks,
} from "../lib/vehicles";
import { amphibiousFighterAircraftsPack } from "../lib/vehicles/aircrafts/amphibiousFighterAircrafts";
import { amphibiousScoutAircraftsPack } from "../lib/vehicles/aircrafts/amphibiousScoutAircrafts";
import { diveBomberAircraftsPack } from "../lib/vehicles/aircrafts/diveBomberAircrafts";
import { fighterAircraftsPack } from "../lib/vehicles/aircrafts/fighterAircrafts";
import { heavyBomberAircraftsPack } from "../lib/vehicles/aircrafts/heavyBomberAircrafts";
import { rocketArmedAircraftsPack } from "../lib/vehicles/aircrafts/rocketArmedAircrafts";
import { scoutAircraftsPack } from "../lib/vehicles/aircrafts/scoutAircrafts";
import { torpedoBomberAircraftsPack } from "../lib/vehicles/aircrafts/torpedoBomberAircrafts";
import { transportAircraftsPack } from "../lib/vehicles/aircrafts/transportAircrafts";
import { lightTanksPack } from "../lib/vehicles/lightTanks";
import { motorcyclesPack } from "../lib/vehicles/motorcycles";
import * as navalVehiclesModule from "../lib/vehicles/navalVehicles";
import { navalVehiclesPack } from "../lib/vehicles/navalVehicles";
import * as transportAircraftsModule from "../lib/vehicles/aircrafts/transportAircrafts";
import { flatbedCarsPack } from "../lib/vehicles/trains/flatbedCars";
import { infantryCarsPack } from "../lib/vehicles/trains/infantryCars";

describe("wikiVehicleSync chapter maps by category", () => {
  test("packs own wikiTypes; chapter paths derive via chapterMapFromPack", () => {
    expect(chapterMapFromPack(lightTanksPack)["Light Tank"]).toBe(
      "lightTanks.ts"
    );
    expect(mapWikiTypeToChapter("Light Tank")).toBe("lightTanks.ts");

    expect(chapterMapFromPack(motorcyclesPack).Motorcycle).toBe(
      "motorcycles.ts"
    );
    expect(mapWikiTypeToChapter("Motorcycle")).toBe("motorcycles.ts");
    expect(chapterMapFromPack(motorcyclesPack)["Half-Track Motorcycle"]).toBe(
      "motorcycles.ts"
    );
    expect(mapWikiTypeToChapter("Half-Track Motorcycle")).toBe(
      "motorcycles.ts"
    );

    const naval = chapterMapFromPack(navalVehiclesPack);
    expect(naval.Submarine).toBe("navalVehicles.ts");
    expect(naval["Light Submarine"]).toBe("navalVehicles.ts");
    expect(naval["Liquid Transport Ship"]).toBe("navalVehicles.ts");
    expect(naval["Aircraft Carrier"]).toBe("navalVehicles.ts");
    expect(mapWikiTypeToChapter("Aircraft Carrier")).toBe("navalVehicles.ts");
    expect(mapWikiTypeToChapter("Light Submarine")).toBe("navalVehicles.ts");
    expect(isUnmappedWikiType("Aircraft Carrier")).toBe(false);
    expect(isUnmappedWikiType("Light Submarine")).toBe(false);

    expect(chapterMapFromPack(fighterAircraftsPack)["Fighter Aircraft"]).toBe(
      "aircrafts/fighterAircrafts.ts"
    );
    expect(
      chapterMapFromPack(amphibiousFighterAircraftsPack)[
        "Amphibious Fighter Aircraft"
      ]
    ).toBe("aircrafts/amphibiousFighterAircrafts.ts");

    const flatbed = chapterMapFromPack(flatbedCarsPack);
    expect(flatbed.Locomotive).toBe("trains/flatbedCars.ts");
    expect(flatbed["First Aid Car"]).toBe("trains/flatbedCars.ts");
    expect(flatbed["Long-Range Artillery Car"]).toBe("trains/flatbedCars.ts");

    expect(chapterMapFromPack(infantryCarsPack)["Combat Car"]).toBe(
      "trains/infantryCars.ts"
    );
    expect(
      chapterMapFromPack(heavyBomberAircraftsPack)["Heavy Bomber Aircraft"]
    ).toBe("aircrafts/heavyBomberAircrafts.ts");
    expect(
      chapterMapFromPack(torpedoBomberAircraftsPack)["Torpedo Bomber Aircraft"]
    ).toBe("aircrafts/torpedoBomberAircrafts.ts");
    expect(isUnmappedWikiType("Torpedo Bomber Aircraft")).toBe(false);
    expect(
      chapterMapFromPack(diveBomberAircraftsPack)["Dive Bomber Aircraft"]
    ).toBe("aircrafts/diveBomberAircrafts.ts");
    expect(isUnmappedWikiType("Dive Bomber Aircraft")).toBe(false);
    expect(
      chapterMapFromPack(rocketArmedAircraftsPack)["Rocket-Armed Aircraft"]
    ).toBe("aircrafts/rocketArmedAircrafts.ts");
    expect(isUnmappedWikiType("Rocket-Armed Aircraft")).toBe(false);
    expect(
      chapterMapFromPack(transportAircraftsPack)["Transport Aircraft"]
    ).toBe("aircrafts/transportAircrafts.ts");
    expect(mapWikiTypeToChapter("Transport Aircraft")).toBe(
      "aircrafts/transportAircrafts.ts"
    );
    expect(isUnmappedWikiType("Transport Aircraft")).toBe(false);
    expect(
      chapterMapFromPack(amphibiousScoutAircraftsPack)[
        "Amphibious Scout Aircraft"
      ]
    ).toBe("aircrafts/amphibiousScoutAircrafts.ts");
    expect(chapterMapFromPack(scoutAircraftsPack)["Scout Aircraft"]).toBe(
      "aircrafts/scoutAircrafts.ts"
    );
    expect(mapWikiTypeToChapter("Scout Aircraft")).toBe(
      "aircrafts/scoutAircrafts.ts"
    );
    expect(isUnmappedWikiType("Scout Aircraft")).toBe(false);
  });

  test("collector merges every pack wikiType into wikiTypeChapterMapFromPacks", () => {
    for (const pack of vehicleCategoryPacks) {
      for (const wikiType of pack.wikiTypes) {
        expect(wikiTypeChapterMapFromPacks[wikiType]).toBe(`${pack.id}.ts`);
        expect(mapWikiTypeToChapter(wikiType)).toBe(`${pack.id}.ts`);
      }
    }
  });

  test("unmapped chapter map covers mech and remaining gaps", () => {
    expect(unmappedChapterMap["Dive Bomber Aircraft"]).toBeUndefined();
    expect(unmappedChapterMap["Aircraft Carrier"]).toBeUndefined();
    expect(unmappedChapterMap["Transport Aircraft"]).toBeUndefined();
    expect(unmappedChapterMap["Rocket-Armed Aircraft"]).toBeUndefined();
    expect(unmappedChapterMap.Mech).toBe("unmapped");
    expect(unmappedChapterMap["Torpedo Bomber Aircraft"]).toBeUndefined();
    expect(isUnmappedWikiType("Mech")).toBe(true);
    expect(isUnmappedWikiType("Light Tank")).toBe(false);
    expect(isUnmappedWikiType("Rocket-Armed Aircraft")).toBe(false);
  });

  test("packs do not export *ChapterMap compat constants", () => {
    expect(
      Object.keys(navalVehiclesModule).some((key) => key.endsWith("ChapterMap"))
    ).toBe(false);
    expect(
      Object.keys(transportAircraftsModule).some((key) =>
        key.endsWith("ChapterMap")
      )
    ).toBe(false);
  });
});
