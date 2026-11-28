/**
 * Merged wiki type chapter map — collected from vehicle category packs.
 * Edit pack `wikiTypes` in `src/lib/vehicles/<category>.ts` and register the
 * pack in `src/lib/vehicles/packs.ts`; do not add maps here.
 *
 * Per-category chapter maps live on pack modules (e.g.
 * `src/lib/vehicles/navalVehicles.ts`); import those paths directly.
 */
import { wikiTypeChapterMapFromPacks } from "../../vehicles";

export { unmappedChapterMap } from "./unmapped";

export const WIKI_TYPE_CHAPTER_MAP: Record<string, string> =
  wikiTypeChapterMapFromPacks;
