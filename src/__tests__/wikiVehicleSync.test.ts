import { readFileSync } from "node:fs";
import path from "node:path";

import type { IRecipe } from "../lib/domain";
import {
  DEFAULT_ALIASES,
  compareVehicleProductionPower,
  compareWikiToLocal,
  editDistance,
  findNearMisses,
  formatMarkdownReport,
  formatTextReport,
  isUnmappedWikiType,
  loadLocalVehicleNames,
  mapWikiTypeToChapter,
  normalizeName,
  normalizePowerMw,
  parseInputPower,
  parseProductionCargo,
  parseVehiclesCargo,
  resolveAlias,
  type CargoQueryResponse,
} from "../lib/wikiVehicleSync";
import { fetchAllCargoRows } from "../lib/wikiVehicleSync/cargo";

const fixturesDir = path.join(
  process.cwd(),
  "src/lib/wikiVehicleSync/fixtures"
);

function loadFixture(name: string): CargoQueryResponse {
  return JSON.parse(
    readFileSync(path.join(fixturesDir, name), "utf8")
  ) as CargoQueryResponse;
}

describe("wikiVehicleSync normalize", () => {
  test("normalizes curly quotes and case", () => {
    expect(normalizeName("00MS “Stinger”")).toBe('00ms "stinger"');
    expect(normalizeName("O'Brien V.113 Gravekeeper")).toBe(
      "o'brien v.113 gravekeeper"
    );
    expect(normalizeName("O'Brien v.113 Gravekeeper")).toBe(
      "o'brien v.113 gravekeeper"
    );
  });

  test("collapses whitespace and nbsp", () => {
    expect(normalizeName('  T3\u00A0 "Xiphos"  ')).toBe('t3 "xiphos"');
  });

  test("resolveAlias maps wiki Smelter short name", () => {
    expect(resolveAlias("40-45 “Smelter”", DEFAULT_ALIASES)).toBe(
      normalizeName('40-45 "Smelter" Heavy Field Gun')
    );
  });

  test("editDistance and near misses", () => {
    expect(editDistance("abc", "abc")).toBe(0);
    expect(editDistance("abc", "ab")).toBe(1);
    const misses = findNearMisses('T3 "Xiphos"', [
      'T3 "Xiphos"',
      'T3 "Xipho"',
      'T5 "Percutio"',
    ]);
    expect(misses).toContain('T3 "Xipho"');
  });
});

describe("wikiVehicleSync cargo parsers", () => {
  test("parses vehicles fixture", () => {
    const vehicles = parseVehiclesCargo(
      loadFixture("cargo-vehicles-sample.json")
    );
    expect(vehicles.length).toBeGreaterThan(10);
    expect(vehicles.some((v) => v.name.includes("Stinger"))).toBe(true);
    expect(vehicles.some((v) => v.status === "Relic")).toBe(true);
    expect(vehicles.some((v) => v.status === "Unavailable")).toBe(true);
  });

  test("parses production fixture", () => {
    const production = parseProductionCargo(
      loadFixture("cargo-production-sample.json")
    );
    expect(production.length).toBeGreaterThan(0);
    expect(production[0].output).toBeTruthy();
    expect(production.some((row) => row.inputPower === 10)).toBe(true);
    expect(production.some((row) => row.inputPower === 8)).toBe(true);
    expect(production.some((row) => row.inputPower === 2)).toBe(true);
    expect(
      production.some((row) => row.source === "Garage" && row.inputPower == null)
    ).toBe(true);
  });

  test("parseInputPower treats blank and invalid as null", () => {
    expect(parseInputPower("")).toBeNull();
    expect(parseInputPower("  ")).toBeNull();
    expect(parseInputPower("8")).toBe(8);
    expect(parseInputPower("10.5")).toBe(10.5);
    expect(parseInputPower("nope")).toBeNull();
  });

  test("throws on cargo error payload", () => {
    expect(() =>
      parseVehiclesCargo({
        error: { code: "internal_api_error", info: "boom" },
      })
    ).toThrow(/boom/);
  });
});

describe("wikiVehicleSync chapter map", () => {
  // Detailed per-category coverage: wikiVehicleSync.chapters.test.ts
  test("merged map still resolves a smoke-test sample", () => {
    expect(mapWikiTypeToChapter("Light Tank")).toBe("lightTanks.ts");
    expect(mapWikiTypeToChapter("Aircraft Carrier")).toBe("navalVehicles.ts");
    expect(isUnmappedWikiType("Mech")).toBe(true);
  });
});

describe("wikiVehicleSync compare", () => {
  const vehicles = parseVehiclesCargo(
    loadFixture("cargo-vehicles-sample.json")
  );
  const production = parseProductionCargo(
    loadFixture("cargo-production-sample.json")
  );
  const localNames = [
    '00MS "Stinger"',
    '03MM "Caster"',
    '40-45 "Smelter" Heavy Field Gun',
    "AA-2 Battering Ram",
    'T3 "Xiphos"',
    "O'Brien v.113 Gravekeeper",
    "Devitt Ironhide Mk. IV",
    "BMS - White Whale",
    "Local Only Orphan",
  ];

  test("matches curly quotes and aliases; excludes Relic/Unavailable by default", () => {
    const result = compareWikiToLocal(
      vehicles,
      localNames,
      production,
      DEFAULT_ALIASES
    );

    expect(
      result.missingInCalculator.find((m) => m.name.includes("Stinger"))
    ).toBeUndefined();
    expect(
      result.missingInCalculator.find((m) => m.name.includes("Smelter"))
    ).toBeUndefined();
    expect(
      result.missingInCalculator.find((m) => m.name.includes("Battering"))
    ).toBeUndefined();
    expect(
      result.missingInCalculator.find((m) =>
        m.name.includes("Armoured Fighting Tractor")
      )
    ).toBeUndefined();
    expect(
      result.missingInCalculator.find((m) => m.name.includes("Collector"))
    ).toBeUndefined();

    expect(
      result.missingInCalculator.some((m) => m.name.includes("Trident"))
    ).toBe(true);
    expect(result.orphansInCalculator).toContain("Local Only Orphan");
    // Unavailable on wiki still counts as present for orphan detection
    expect(result.orphansInCalculator).not.toContain("BMS - White Whale");
    expect(result.matchedCount).toBeGreaterThanOrEqual(6);
    expect(result.powerMismatches).toEqual([]);
  });

  test("include flags surface Relic and Unavailable", () => {
    const result = compareWikiToLocal(
      vehicles,
      localNames,
      production,
      DEFAULT_ALIASES,
      { includeRelic: true, includeUnavailable: true }
    );

    expect(
      result.missingInCalculator.some((m) =>
        m.name.includes("Armoured Fighting Tractor")
      )
    ).toBe(true);
    expect(
      result.missingInCalculator.some((m) => m.name.includes("Collector"))
    ).toBe(true);
  });

  test("flags thin/unmapped chapters", () => {
    const result = compareWikiToLocal(
      vehicles,
      localNames,
      production,
      DEFAULT_ALIASES,
      { thinChapterThreshold: 1 }
    );

    expect(
      result.thinChapters.some((c) => c.wikiType === "Aircraft Carrier")
    ).toBe(true);
    expect(
      result.thinChapters.some((c) => c.wikiType === "Dive Bomber Aircraft")
    ).toBe(true);
  });

  test("reports format without throwing", () => {
    const result = compareWikiToLocal(
      vehicles,
      localNames,
      production,
      DEFAULT_ALIASES
    );
    const text = formatTextReport(result);
    const md = formatMarkdownReport(result);
    expect(text).toContain("Missing in calculator");
    expect(md).toContain("# Wiki ↔ Calculator vehicle sync");
  });
});

describe("wikiVehicleSync power compare", () => {
  test("normalizePowerMw collapses 0 and null", () => {
    expect(normalizePowerMw(null)).toBeNull();
    expect(normalizePowerMw(undefined)).toBeNull();
    expect(normalizePowerMw(0)).toBeNull();
    expect(normalizePowerMw(8)).toBe(8);
  });

  test("reports power_mismatch and missing_local_site_recipe", () => {
    const localRecipes = new Map<string, IRecipe[]>([
      [
        'T3 "Xiphos"',
        [
          {
            id: 1,
            required: [],
            produced: [],
            productionSite: "Small Assembly Station",
            powerMw: 2,
          },
        ],
      ],
      [
        "Flood Mk. I",
        [
          {
            id: 2,
            required: [],
            produced: [],
            productionSite: "Large Assembly Station",
            // intentionally missing powerMw
          },
        ],
      ],
    ]);

    const mismatches = compareVehicleProductionPower(
      [
        {
          source: "Small Assembly Station",
          productionCategory: "Small Assembly Station Vehicles",
          output: 'T3 "Xiphos"',
          faction: "Colonial",
          specialStatus: "",
          inputPower: 2,
        },
        {
          source: "Large Assembly Station",
          productionCategory: "Large Assembly Station Vehicles",
          output: "Flood Mk. I",
          faction: "Warden",
          specialStatus: "",
          inputPower: 8,
        },
        {
          source: "Dry Dock",
          productionCategory: "Dry Dock Vehicles",
          output: "BMS - White Whale",
          faction: "Neutral",
          specialStatus: "",
          inputPower: 10,
        },
        {
          source: "Garage",
          productionCategory: "Garage Vehicles",
          output: 'T3 "Xiphos"',
          faction: "Colonial",
          specialStatus: "",
          inputPower: null,
        },
      ],
      localRecipes
    );

    expect(mismatches).toEqual([
      {
        output: "Flood Mk. I",
        source: "Large Assembly Station",
        wikiPowerMw: 8,
        localPowerMw: null,
        reason: "power_mismatch",
      },
    ]);

    const withMissingSite = compareVehicleProductionPower(
      [
        {
          source: "Dry Dock",
          productionCategory: "Dry Dock Vehicles",
          output: 'T3 "Xiphos"',
          faction: "Colonial",
          specialStatus: "",
          inputPower: 10,
        },
      ],
      localRecipes
    );
    expect(withMissingSite).toEqual([
      {
        output: 'T3 "Xiphos"',
        source: "Dry Dock",
        wikiPowerMw: 10,
        localPowerMw: null,
        reason: "missing_local_site_recipe",
      },
    ]);
  });
});

describe("wikiVehicleSync loadLocal", () => {
  test("loads Vehicles enum display names", () => {
    const names = loadLocalVehicleNames();
    expect(names).toContain('T3 "Xiphos"');
    expect(names.length).toBeGreaterThan(50);
  });
});

describe("wikiVehicleSync fetch pagination", () => {
  test("paginates until a short page", async () => {
    const calls: string[] = [];
    const fetchImpl: typeof fetch = async (input) => {
      const url = String(input);
      calls.push(url);
      const offset = Number(new URL(url).searchParams.get("offset") ?? "0");
      const rows =
        offset === 0
          ? [{ title: { name: "A" } }, { title: { name: "B" } }]
          : [{ title: { name: "C" } }];
      return {
        ok: true,
        status: 200,
        statusText: "OK",
        json: async () => ({ cargoquery: rows }),
      } as Response;
    };

    const pages = await fetchAllCargoRows(
      { tables: "vehicles", fields: "name" },
      {
        fetchImpl,
        pageSize: 2,
        sleepMs: 0,
        apiUrl: "https://example.test/api.php",
      }
    );

    expect(pages).toHaveLength(2);
    expect(calls).toHaveLength(2);
    expect(calls[0]).toContain("offset=0");
    expect(calls[1]).toContain("offset=2");
  });

  test("throws on HTTP failure", async () => {
    const fetchImpl: typeof fetch = async () =>
      ({
        ok: false,
        status: 503,
        statusText: "Unavailable",
      }) as Response;

    await expect(
      fetchAllCargoRows(
        { tables: "vehicles", fields: "name" },
        { fetchImpl, sleepMs: 0 }
      )
    ).rejects.toThrow(/503/);
  });
});
