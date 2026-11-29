/**
 * Merged wiki type chapter map — collected from vehicle category packs.
 * Edit pack `wikiTypes` in `src/lib/vehicles/<category>.ts` and register the
 * pack in `src/lib/vehicles/packs.ts`; do not add maps here.
 *
 * Packs own wikiTypes only (no `*ChapterMap` exports). Use
 * `WIKI_TYPE_CHAPTER_MAP` / `mapWikiTypeToChapter`, or `chapterMapFromPack(pack)`.
 */
import { wikiTypeChapterMapFromPacks } from "../../vehicles";

export { unmappedChapterMap } from "./unmapped";

export const WIKI_TYPE_CHAPTER_MAP: Record<string, string> =
  wikiTypeChapterMapFromPacks;
