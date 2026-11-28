/**
 * Merged wiki type chapter map — collected from vehicle category packs.
 * Edit pack `wikiTypes` in `src/lib/vehicles/<category>.ts`; do not add maps here.
 */
import { wikiTypeChapterMapFromPacks } from "../../vehicles";

export {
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
  transportAircraftsChapterMap,
} from "../../vehicles";

export { unmappedChapterMap } from "./unmapped";

export const WIKI_TYPE_CHAPTER_MAP: Record<string, string> =
  wikiTypeChapterMapFromPacks;
