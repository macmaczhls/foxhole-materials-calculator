/** Merged wiki type chapter map (additive re-export surface). */
import { armouredFightingVehiclesChapterMap } from "./armouredFightingVehicles";
import { fieldWeaponsChapterMap } from "./fieldWeapons";
import { tanksChapterMap } from "./tanks";
import { lightTanksChapterMap } from "./lightTanks";
import { assaultTanksChapterMap } from "./assaultTanks";
import { siegeTanksChapterMap } from "./siegeTanks";
import { destroyerTanksChapterMap } from "./destroyerTanks";
import { battleTanksChapterMap } from "./battleTanks";
import { cruiserTanksChapterMap } from "./cruiserTanks";
import { superTanksChapterMap } from "./superTanks";
import { logisticsVehiclesChapterMap } from "./logisticsVehicles";
import { trailersChapterMap } from "./trailers";
import { ambulancesChapterMap } from "./ambulances";
import { constructionVehiclesChapterMap } from "./constructionVehicles";
import { lightUtilityVehiclesChapterMap } from "./lightUtilityVehicles";
import { motorcyclesChapterMap } from "./motorcycles";
import { navalVehiclesChapterMap } from "./navalVehicles";
import { smallTrainsChapterMap } from "./trains/smallTrains";
import { largeCranesChapterMap } from "./trains/largeCranes";
import { infantryCarsChapterMap } from "./trains/infantryCars";
import { flatbedCarsChapterMap } from "./trains/flatbedCars";
import { amphibiousScoutAircraftsChapterMap } from "./aircrafts/amphibiousScoutAircrafts";
import { fighterAircraftsChapterMap } from "./aircrafts/fighterAircrafts";
import { amphibiousFighterAircraftsChapterMap } from "./aircrafts/amphibiousFighterAircrafts";
import { heavyBomberAircraftsChapterMap } from "./aircrafts/heavyBomberAircrafts";
import { unmappedChapterMap } from "./unmapped";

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
  unmappedChapterMap,
};

export const WIKI_TYPE_CHAPTER_MAP: Record<string, string> = {
  ...armouredFightingVehiclesChapterMap,
  ...fieldWeaponsChapterMap,
  ...tanksChapterMap,
  ...lightTanksChapterMap,
  ...assaultTanksChapterMap,
  ...siegeTanksChapterMap,
  ...destroyerTanksChapterMap,
  ...battleTanksChapterMap,
  ...cruiserTanksChapterMap,
  ...superTanksChapterMap,
  ...logisticsVehiclesChapterMap,
  ...trailersChapterMap,
  ...ambulancesChapterMap,
  ...constructionVehiclesChapterMap,
  ...lightUtilityVehiclesChapterMap,
  ...motorcyclesChapterMap,
  ...navalVehiclesChapterMap,
  ...smallTrainsChapterMap,
  ...largeCranesChapterMap,
  ...infantryCarsChapterMap,
  ...flatbedCarsChapterMap,
  ...amphibiousScoutAircraftsChapterMap,
  ...fighterAircraftsChapterMap,
  ...amphibiousFighterAircraftsChapterMap,
  ...heavyBomberAircraftsChapterMap,
  ...unmappedChapterMap,
};
