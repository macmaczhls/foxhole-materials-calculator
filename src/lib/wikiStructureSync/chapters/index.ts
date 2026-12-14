/**
 * Merged wiki type chapter map — intentionally unmapped structure types plus
 * building category packs (packs win on key collision). Edit pack `wikiTypes`
 * in `src/lib/buildings/<category>.ts` and register the pack in
 * `src/lib/buildings/packs.ts`; do not add pack maps here.
 */
import { buildingWikiTypeChapterMap } from "../../buildings";
import { unmappedChapterMap } from "./unmapped";

export { unmappedChapterMap } from "./unmapped";

/** Pack-owned wikiTypes win over the deferred unmapped list. */
export const WIKI_TYPE_CHAPTER_MAP: Record<string, string> = {
  ...unmappedChapterMap,
  ...buildingWikiTypeChapterMap,
};
