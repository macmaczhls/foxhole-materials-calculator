/**
 * Wiki chapter coverage via building pack wikiTypes + collector.
 */
import { buildingCategoryPacks, chapterMapFromPack } from "../lib/buildings";
import {
  WIKI_TYPE_CHAPTER_MAP,
  isUnmappedWikiType,
  mapWikiTypeToChapter,
} from "../lib/wikiStructureSync";
import { unmappedChapterMap } from "../lib/wikiStructureSync/chapters";

describe("wikiStructureSync chapter maps by category", () => {
  test("packs own wikiTypes; chapter paths derive via chapterMapFromPack", () => {
    for (const pack of buildingCategoryPacks) {
      expect(Array.isArray(pack.wikiTypes)).toBe(true);
      // Some packs co-locate under another pack's Cargo `structures.type`
      // (e.g. hardDefence shares Passive Defense with defence) and intentionally
      // leave wikiTypes empty so the chapter map is not overwritten.
      if (pack.wikiTypes.length === 0) {
        continue;
      }
      const derived = chapterMapFromPack(pack);
      for (const wikiType of pack.wikiTypes) {
        expect(derived[wikiType]).toBe(`${pack.id}.ts`);
        expect(mapWikiTypeToChapter(wikiType)).toBe(`${pack.id}.ts`);
        expect(WIKI_TYPE_CHAPTER_MAP[wikiType]).toBe(`${pack.id}.ts`);
        expect(isUnmappedWikiType(wikiType)).toBe(false);
      }
    }
  });

  test("hardDefence co-locates under defence Passive Defense chapter", () => {
    const hardDefence = buildingCategoryPacks.find(
      (p) => p.id === "hardDefence"
    );
    expect(hardDefence).toBeDefined();
    expect(hardDefence!.wikiTypes).toEqual([]);
    expect(WIKI_TYPE_CHAPTER_MAP["Passive Defense"]).toBe("defence.ts");
    expect(mapWikiTypeToChapter("Passive Defense")).toBe("defence.ts");
  });

  test("unmapped map marks deferred structure types", () => {
    expect(unmappedChapterMap.Utility).toBe("unmapped");
    expect(isUnmappedWikiType("Utility")).toBe(true);
    expect(mapWikiTypeToChapter("Bridge")).toBeNull();
    // Claimed by shippables pack — must not remain in unmapped
    expect(unmappedChapterMap["Player Manned Defense"]).toBeUndefined();
    expect(isUnmappedWikiType("Player Manned Defense")).toBe(false);
    expect(mapWikiTypeToChapter("Player Manned Defense")).toBe("shippables.ts");
  });
});
