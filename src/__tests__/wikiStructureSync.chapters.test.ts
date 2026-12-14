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
      expect(pack.wikiTypes.length).toBeGreaterThan(0);
      const derived = chapterMapFromPack(pack);
      for (const wikiType of pack.wikiTypes) {
        expect(derived[wikiType]).toBe(`${pack.id}.ts`);
        expect(mapWikiTypeToChapter(wikiType)).toBe(`${pack.id}.ts`);
        expect(WIKI_TYPE_CHAPTER_MAP[wikiType]).toBe(`${pack.id}.ts`);
        expect(isUnmappedWikiType(wikiType)).toBe(false);
      }
    }
  });

  test("unmapped map marks deferred structure types", () => {
    expect(unmappedChapterMap["Player Manned Defense"]).toBeUndefined();
    expect(unmappedChapterMap.Utility).toBe("unmapped");
    expect(isUnmappedWikiType("Player Manned Defense")).toBe(false);
    expect(mapWikiTypeToChapter("Player Manned Defense")).toBe("shippables.ts");
    expect(mapWikiTypeToChapter("Bridge")).toBeNull();
  });
});
