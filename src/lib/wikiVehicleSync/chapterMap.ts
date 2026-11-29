/**
 * Wiki `vehicles.type` → local chapter path (e.g. `navalVehicles.ts`).
 * Unmapped types resolve to null and appear as `unmapped` in reports.
 *
 * Mappings are owned by vehicle category packs (registered in
 * `src/lib/vehicles/packs.ts`) and collected into `./chapters`.
 */
export { WIKI_TYPE_CHAPTER_MAP, unmappedChapterMap } from "./chapters";

import { WIKI_TYPE_CHAPTER_MAP } from "./chapters";

export function mapWikiTypeToChapter(wikiType: string): string | null {
  const mapped = WIKI_TYPE_CHAPTER_MAP[wikiType];
  if (!mapped || mapped === "unmapped") {
    return null;
  }
  return mapped;
}

/** True when the wiki type has no dedicated local recipe module mapping. */
export function isUnmappedWikiType(wikiType: string): boolean {
  const mapped = WIKI_TYPE_CHAPTER_MAP[wikiType];
  return mapped === undefined || mapped === "unmapped";
}
