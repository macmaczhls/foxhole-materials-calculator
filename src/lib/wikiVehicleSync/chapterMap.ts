/**
 * Wiki `vehicles.type` → local chapter path (e.g. `navalVehicles.ts`).
 * Unmapped types resolve to null and appear as `unmapped` in reports.
 *
 * Mappings are owned by vehicle category packs and collected into
 * `./chapters`; this file re-exports the merged map so existing imports stay stable.
 */
export {
  WIKI_TYPE_CHAPTER_MAP,
  armouredFightingVehiclesChapterMap,
  fieldWeaponsChapterMap,
  tanksChapterMap,
  lightTanksChapterMap,
  assaultTanksChapterMap,
  siegeTanksChapterMap,
  destroyerTanksChapterMap,
  battleTanksChapterMap,
  cruiserTanksChapterMap,
  superTanksChapterMap,
  logisticsVehiclesChapterMap,
  trailersChapterMap,
  ambulancesChapterMap,
  constructionVehiclesChapterMap,
  lightUtilityVehiclesChapterMap,
  motorcyclesChapterMap,
  navalVehiclesChapterMap,
  smallTrainsChapterMap,
  largeCranesChapterMap,
  infantryCarsChapterMap,
  flatbedCarsChapterMap,
  amphibiousScoutAircraftsChapterMap,
  fighterAircraftsChapterMap,
  amphibiousFighterAircraftsChapterMap,
  heavyBomberAircraftsChapterMap,
  torpedoBomberAircraftsChapterMap,
  diveBomberAircraftsChapterMap,
  unmappedChapterMap,
} from "./chapters";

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
