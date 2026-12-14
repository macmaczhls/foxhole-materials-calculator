import {
  formatMarkdownReport,
  formatTextReport,
} from "@/lib/wikiStructureSync/report";
import type { CompareResult } from "@/lib/wikiStructureSync/types";

const emptyResult: CompareResult = {
  wikiTotalCount: 0,
  wikiConsideredCount: 0,
  matchedCount: 0,
  localCount: 0,
  missingInCalculator: [],
  orphansInCalculator: [],
  thinChapters: [],
  noBuildCostOnWiki: [],
};

const populatedResult: CompareResult = {
  wikiTotalCount: 10,
  wikiConsideredCount: 8,
  matchedCount: 5,
  localCount: 6,
  missingInCalculator: [
    {
      type: "Automated Defense",
      name: "Coastal Gun",
      status: "",
      hasBuildCost: true,
      nearMisses: ["Watch Tower"],
    },
    {
      type: "Player Manned Defense",
      name: '50-500 "Thunderbolt" Cannon',
      status: "",
      hasBuildCost: false,
      nearMisses: [],
    },
  ],
  orphansInCalculator: ["Local Only Building"],
  thinChapters: [
    {
      wikiType: "Production",
      wikiCount: 3,
      matchedLocal: 1,
      chapterFile: "production.ts",
    },
    {
      wikiType: "Utility",
      wikiCount: 2,
      matchedLocal: 0,
      chapterFile: null,
    },
  ],
  noBuildCostOnWiki: [
    { type: "Production", name: "Concrete Mixer", status: "" },
  ],
};

describe("wikiStructureSync report formatters", () => {
  it("formats empty text and markdown reports", () => {
    const text = formatTextReport(emptyResult);
    const md = formatMarkdownReport(emptyResult);

    expect(text).toContain("(none)");
    expect(text).toContain("Wiki ↔ Calculator structure sync");
    expect(md).toContain("_None_");
    expect(md).toContain("# Wiki ↔ Calculator structure sync");
  });

  it("formats populated text and markdown reports", () => {
    const text = formatTextReport(populatedResult);
    const md = formatMarkdownReport(populatedResult);

    expect(text).toContain("Coastal Gun");
    expect(text).toContain("Watch Tower");
    expect(text).toContain("Local Only Building");
    expect(text).toContain("production.ts");
    expect(text).toContain("unmapped");
    expect(text).toContain("Concrete Mixer");

    expect(md).toContain("| Coastal Gun |");
    expect(md).toContain("Local Only Building");
    expect(md).toContain("unmapped");
    expect(md).toContain("**Production**: Concrete Mixer");
  });
});
