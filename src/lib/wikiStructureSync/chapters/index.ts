/**
 * Merged wiki type chapter map — collected from building category packs plus
 * intentionally unmapped structure types. Edit pack `wikiTypes` in
 * `src/lib/buildings/<category>.ts` and register the pack in
 * `src/lib/buildings/packs.ts`; do not add pack maps here.
 */
import { buildingWikiTypeChapterMap } from "../../buildings";
import { unmappedChapterMap } from "./unmapped";

export { unmappedChapterMap } from "./unmapped";

export const WIKI_TYPE_CHAPTER_MAP: Record<string, string> = {
  ...buildingWikiTypeChapterMap,
  ...unmappedChapterMap,
};
