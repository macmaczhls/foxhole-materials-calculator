import { readFileSync } from "node:fs";
import path from "node:path";

import {
  compareWikiToLocal,
  editDistance,
  findNearMisses,
  formatMarkdownReport,
  formatTextReport,
  isUnmappedWikiType,
  loadLocalBuildingNames,
  mapWikiTypeToChapter,
  normalizeName,
  parseBuildAmount,
  parseStructuresCargo,
  resolveAlias,
  type CargoQueryResponse,
} from "../lib/wikiStructureSync";
import { fetchAllCargoRows } from "../lib/wikiStructureSync/cargo";

const fixturesDir = path.join(
  process.cwd(),
  "src/lib/wikiStructureSync/fixtures"
);

function loadFixture(name: string): CargoQueryResponse {
  return JSON.parse(
    readFileSync(path.join(fixturesDir, name), "utf8")
  ) as CargoQueryResponse;
}

describe("wikiStructureSync normalize", () => {
  test("normalizes curly quotes and case", () => {
    expect(normalizeName("50-500 “Thunderbolt” Cannon")).toBe(
      '50-500 "thunderbolt" cannon'
    );
  });

  test("resolveAlias falls back to normalized wiki name", () => {
    expect(resolveAlias("Materials Factory", {})).toBe("materials factory");
  });

  test("editDistance and near misses", () => {
    expect(editDistance("abc", "ab")).toBe(1);
    const misses = findNearMisses("Watch Tower", [
      "Watch Tower",
      "Watch Towr",
      "Wall (Tier 1)",
    ]);
    expect(misses).toContain("Watch Towr");
  });
});

describe("wikiStructureSync cargo parsers", () => {
  test("parses structures fixture", () => {
    const structures = parseStructuresCargo(
      loadFixture("cargo-structures-sample.json")
    );
    expect(structures.length).toBeGreaterThan(20);
    expect(structures.some((s) => s.name === "Materials Factory")).toBe(true);
    expect(structures.some((s) => s.status === "Unavailable")).toBe(true);
    const materialsFactory = structures.find(
      (s) => s.name === "Materials Factory"
    );
    expect(materialsFactory?.type).toBe("Production");
    expect(materialsFactory?.buildMaterial).toBe("Basic Materials");
    expect(materialsFactory?.buildAmount).toBe(200);
    expect(materialsFactory?.builtWith).toBe("Construction Vehicle");
  });

  test("parseBuildAmount treats blank and invalid as null", () => {
    expect(parseBuildAmount("")).toBeNull();
    expect(parseBuildAmount("  ")).toBeNull();
    expect(parseBuildAmount("75")).toBe(75);
    expect(parseBuildAmount("nope")).toBeNull();
  });

  test("throws on cargo error payload", () => {
    expect(() =>
      parseStructuresCargo({
        error: { code: "internal_api_error", info: "boom" },
      })
    ).toThrow(/boom/);
  });
});

describe("wikiStructureSync chapter map", () => {
  test("maps pack-owned types and treats deferred types as unmapped", () => {
    expect(mapWikiTypeToChapter("Production")).toBe("production.ts");
    expect(mapWikiTypeToChapter("Passive Defense")).toBe("defence.ts");
    expect(mapWikiTypeToChapter("Automated Defense")).toBe("defence.ts");
    expect(mapWikiTypeToChapter("Resource Harvester")).toBe(
      "resourceHarvesters.ts"
    );
    expect(mapWikiTypeToChapter("Player Manned Defense")).toBe("shippables.ts");
    expect(isUnmappedWikiType("Player Manned Defense")).toBe(false);
    expect(isUnmappedWikiType("Utility")).toBe(true);
  });
});

describe("wikiStructureSync compare", () => {
  const structures = parseStructuresCargo(
    loadFixture("cargo-structures-sample.json")
  );
  const localNames = [
    "Materials Factory",
    "Diesel Power Plant",
    "Watch Tower",
    "Wall (Tier 1)",
    "Oil Well",
    "Garage",
    "Mass Production Factory",
    "A0E-9 Rocket Platform",
    "Rifle Pillbox",
    "Anti-Tank Rifle Pillbox",
    "Barbed Wire Fence",
    "Local Only Orphan",
  ];

  test("matches known buildings; excludes Unavailable by default", () => {
    const result = compareWikiToLocal(structures, localNames);

    expect(
      result.missingInCalculator.find((m) => m.name === "Materials Factory")
    ).toBeUndefined();
    expect(
      result.missingInCalculator.find((m) => m.name === "Watch Tower")
    ).toBeUndefined();
    expect(
      result.missingInCalculator.find((m) => m.name === "Font of Balor")
    ).toBeUndefined();
    expect(
      result.missingInCalculator.some((m) => m.name === "Coastal Gun")
    ).toBe(true);
    expect(
      result.missingInCalculator.some(
        (m) => m.name === "50-500 “Thunderbolt” Cannon"
      )
    ).toBe(true);
    expect(result.orphansInCalculator).toContain("Local Only Orphan");
    expect(result.matchedCount).toBeGreaterThanOrEqual(8);
  });

  test("include flags surface Unavailable rows", () => {
    const result = compareWikiToLocal(
      structures,
      localNames,
      {},
      {
        includeUnavailable: true,
      }
    );

    expect(
      result.missingInCalculator.some((m) => m.name === "Font of Balor")
    ).toBe(true);
    expect(
      result.missingInCalculator.some((m) => m.name === "Medical Lab")
    ).toBe(true);
  });

  test("flags thin/unmapped chapters and empty build costs", () => {
    const result = compareWikiToLocal(
      structures,
      localNames,
      {},
      {
        thinChapterThreshold: 1,
      }
    );

    expect(
      result.thinChapters.some((c) => c.wikiType === "Player Manned Defense")
    ).toBe(true);
    expect(
      result.noBuildCostOnWiki.some(
        (row) => row.name === "50-500 “Thunderbolt” Cannon"
      )
    ).toBe(true);
    expect(
      result.missingInCalculator.find((m) => m.name === "Concrete Mixer")
        ?.hasBuildCost
    ).toBe(false);
  });

  test("reports format without throwing", () => {
    const result = compareWikiToLocal(structures, localNames);
    const text = formatTextReport(result);
    const md = formatMarkdownReport(result);
    expect(text).toContain("Missing in calculator");
    expect(text).toContain("Wiki ↔ Calculator structure sync");
    expect(md).toContain("# Wiki ↔ Calculator structure sync");
  });
});

describe("wikiStructureSync loadLocal", () => {
  test("loads Buildings registry display names", () => {
    const names = loadLocalBuildingNames();
    expect(names).toContain("Materials Factory");
    expect(names).toContain("Watch Tower");
    expect(names.length).toBeGreaterThan(20);
  });
});

describe("wikiStructureSync fetch pagination", () => {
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
      { tables: "structures", fields: "name" },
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
});
