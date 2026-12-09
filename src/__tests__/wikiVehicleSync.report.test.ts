import {
  formatMarkdownReport,
  formatTextReport,
} from "@/lib/wikiVehicleSync/report";
import type { CompareResult } from "@/lib/wikiVehicleSync/types";

const emptyResult: CompareResult = {
  wikiTotalCount: 0,
  wikiConsideredCount: 0,
  matchedCount: 0,
  localCount: 0,
  missingInCalculator: [],
  orphansInCalculator: [],
  thinChapters: [],
  noProductionOnWiki: [],
};

const populatedResult: CompareResult = {
  wikiTotalCount: 10,
  wikiConsideredCount: 8,
  matchedCount: 5,
  localCount: 6,
  missingInCalculator: [
    {
      type: "Light Tank",
      name: "Example Tank",
      status: "Relic",
      hasProduction: true,
      nearMisses: ["Similar Tank"],
    },
    {
      type: "Truck",
      name: "No Status Truck",
      status: "",
      hasProduction: false,
      nearMisses: [],
    },
  ],
  orphansInCalculator: ["Local Only Vehicle"],
  thinChapters: [
    {
      wikiType: "Light Tank",
      wikiCount: 3,
      matchedLocal: 1,
      chapterFile: "lightTanks.ts",
    },
    {
      wikiType: "Mystery",
      wikiCount: 1,
      matchedLocal: 0,
      chapterFile: null,
    },
  ],
  noProductionOnWiki: [
    { type: "Scout Tank", name: "No Prod Scout", status: "" },
  ],
};

describe("wikiVehicleSync report formatters", () => {
  it("formats empty text and markdown reports", () => {
    const text = formatTextReport(emptyResult);
    const md = formatMarkdownReport(emptyResult);

    expect(text).toContain("(none)");
    expect(text).toContain("(none — or Production data not loaded)");
    expect(md).toContain("_None_");
    expect(md).toContain("_None (or Production data not loaded)_");
  });

  it("formats populated text and markdown reports", () => {
    const text = formatTextReport(populatedResult);
    const md = formatMarkdownReport(populatedResult);

    expect(text).toContain("Example Tank");
    expect(text).toContain("Similar Tank");
    expect(text).toContain("Local Only Vehicle");
    expect(text).toContain("lightTanks.ts");
    expect(text).toContain("unmapped");
    expect(text).toContain("No Prod Scout");

    expect(md).toContain("| Example Tank |");
    expect(md).toContain("Local Only Vehicle");
    expect(md).toContain("unmapped");
    expect(md).toContain("**Scout Tank**: No Prod Scout");
  });
});
