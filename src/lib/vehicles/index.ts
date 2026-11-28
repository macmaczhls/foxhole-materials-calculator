/**
 * Vehicle category packs collected into stable Vehicles / icons / materials surfaces.
 * Leaf PRs should edit the matching category pack module, not this barrel.
 */
import {
  collectVehicleCategories,
  type VehicleCategoryPack,
} from "./pack";
import { unmappedChapterMap } from "../wikiVehicleSync/chapters/unmapped";

import {
  ArmouredFightingVehicles,
  armouredFightingVehiclesIcons,
  armouredFightingVehiclesMaterials,
  armouredFightingVehiclesChapterMap,
  armouredFightingVehicleRecipes,
  armouredFightingVehiclesPack,
} from "./armouredFightingVehicles";
import {
  FieldWeapons,
  fieldWeaponsIcons,
  fieldWeaponsMaterials,
  fieldWeaponsChapterMap,
  fieldWeaponRecipes,
  fieldWeaponsPack,
} from "./fieldWeapons";
import {
  Tanks,
  tanksIcons,
  tanksMaterials,
  tanksChapterMap,
  tankRecipes,
  tanksPack,
} from "./tanks";
import {
  LightTanks,
  lightTanksIcons,
  lightTanksMaterials,
  lightTanksChapterMap,
  lightTankRecipes,
  lightTanksPack,
} from "./lightTanks";
import {
  AssaultTanks,
  assaultTanksIcons,
  assaultTanksMaterials,
  assaultTanksChapterMap,
  assaultTankRecipes,
  assaultTanksPack,
} from "./assaultTanks";
import {
  SiegeTanks,
  siegeTanksIcons,
  siegeTanksMaterials,
  siegeTanksChapterMap,
  siegeTankRecipes,
  siegeTanksPack,
} from "./siegeTanks";
import {
  DestroyerTanks,
  destroyerTanksIcons,
  destroyerTanksMaterials,
  destroyerTanksChapterMap,
  destroyerTankRecipes,
  destroyerTanksPack,
} from "./destroyerTanks";
import {
  BattleTanks,
  battleTanksIcons,
  battleTanksMaterials,
  battleTanksChapterMap,
  battleTankRecipes,
  battleTanksPack,
} from "./battleTanks";
import {
  CruiserTanks,
  cruiserTanksIcons,
  cruiserTanksMaterials,
  cruiserTanksChapterMap,
  cruiserTankRecipes,
  cruiserTanksPack,
} from "./cruiserTanks";
import {
  SuperTanks,
  superTanksIcons,
  superTanksMaterials,
  superTanksChapterMap,
  superTankRecipes,
  superTanksPack,
} from "./superTanks";
import {
  LogisticsVehicles,
  logisticsVehiclesIcons,
  logisticsVehiclesMaterials,
  logisticsVehiclesChapterMap,
  logisticsVehicleRecipes,
  logisticsVehiclesPack,
} from "./logisticsVehicles";
import {
  Trailers,
  trailersIcons,
  trailersMaterials,
  trailersChapterMap,
  trailerRecipes,
  trailersPack,
} from "./trailers";
import {
  Ambulances,
  ambulancesIcons,
  ambulancesMaterials,
  ambulancesChapterMap,
  ambulanceRecipes,
  ambulancesPack,
} from "./ambulances";
import {
  ConstructionVehicles,
  constructionVehiclesIcons,
  constructionVehiclesMaterials,
  constructionVehiclesChapterMap,
  constructionVehicleRecipes,
  constructionVehiclesPack,
} from "./constructionVehicles";
import {
  LightUtilityVehicles,
  lightUtilityVehiclesIcons,
  lightUtilityVehiclesMaterials,
  lightUtilityVehiclesChapterMap,
  lightUtilityVehicleRecipes,
  lightUtilityVehiclesPack,
} from "./lightUtilityVehicles";
import {
  Motorcycles,
  motorcyclesIcons,
  motorcyclesMaterials,
  motorcyclesChapterMap,
  motorcycleRecipes,
  motorcyclesPack,
} from "./motorcycles";
import {
  NavalVehicles,
  navalVehiclesIcons,
  navalVehiclesMaterials,
  navalVehiclesChapterMap,
  navalVehicleRecipes,
  navalVehiclesPack,
} from "./navalVehicles";
import {
  SmallTrains,
  smallTrainsIcons,
  smallTrainsMaterials,
  smallTrainsChapterMap,
  smallTrainRecipes,
  smallTrainsPack,
} from "./trains/smallTrains";
import {
  LargeCranes,
  largeCranesIcons,
  largeCranesMaterials,
  largeCranesChapterMap,
  largeCraneRecipes,
  largeCranesPack,
} from "./trains/largeCranes";
import {
  InfantryCars,
  infantryCarsIcons,
  infantryCarsMaterials,
  infantryCarsChapterMap,
  infantryCarRecipes,
  infantryCarsPack,
} from "./trains/infantryCars";
import {
  FlatbedCars,
  flatbedCarsIcons,
  flatbedCarsMaterials,
  flatbedCarsChapterMap,
  flatbedCarRecipes,
  flatbedCarsPack,
} from "./trains/flatbedCars";
import {
  AmphibiousScoutAircrafts,
  amphibiousScoutAircraftsIcons,
  amphibiousScoutAircraftsMaterials,
  amphibiousScoutAircraftsChapterMap,
  amphibiousScoutAircraftRecipes,
  amphibiousScoutAircraftsPack,
} from "./aircrafts/amphibiousScoutAircrafts";
import {
  FighterAircrafts,
  fighterAircraftsIcons,
  fighterAircraftsMaterials,
  fighterAircraftsChapterMap,
  fighterAircraftRecipes,
  fighterAircraftsPack,
} from "./aircrafts/fighterAircrafts";
import {
  AmphibiousFighterAircrafts,
  amphibiousFighterAircraftsIcons,
  amphibiousFighterAircraftsMaterials,
  amphibiousFighterAircraftsChapterMap,
  amphibiousFighterAircraftRecipes,
  amphibiousFighterAircraftsPack,
} from "./aircrafts/amphibiousFighterAircrafts";
import {
  HeavyBomberAircrafts,
  heavyBomberAircraftsIcons,
  heavyBomberAircraftsMaterials,
  heavyBomberAircraftsChapterMap,
  heavyBomberAircraftRecipes,
  heavyBomberAircraftsPack,
} from "./aircrafts/heavyBomberAircrafts";
import {
  ScoutVehicles,
  scoutVehiclesIcons,
  scoutVehiclesMaterials,
  scoutVehicleRecipes,
  scoutVehiclesPack,
} from "./scoutVehicles";

/** Ordered list of deep vehicle category packs (registration seam). */
export const vehicleCategoryPacks: readonly VehicleCategoryPack[] = [
  armouredFightingVehiclesPack,
  fieldWeaponsPack,
  tanksPack,
  lightTanksPack,
  assaultTanksPack,
  siegeTanksPack,
  destroyerTanksPack,
  battleTanksPack,
  cruiserTanksPack,
  superTanksPack,
  logisticsVehiclesPack,
  trailersPack,
  ambulancesPack,
  constructionVehiclesPack,
  lightUtilityVehiclesPack,
  motorcyclesPack,
  navalVehiclesPack,
  smallTrainsPack,
  largeCranesPack,
  infantryCarsPack,
  flatbedCarsPack,
  amphibiousScoutAircraftsPack,
  fighterAircraftsPack,
  amphibiousFighterAircraftsPack,
  heavyBomberAircraftsPack,
  scoutVehiclesPack,
];

const collected = collectVehicleCategories(vehicleCategoryPacks, [
  unmappedChapterMap,
]);

/**
 * Merged vehicle name registry (call-site compatible with former Vehicles enum).
 * Built from pack name enums so TypeScript keeps per-vehicle keys.
 */
export const Vehicles = {
  ...ArmouredFightingVehicles,
  ...FieldWeapons,
  ...Tanks,
  ...LightTanks,
  ...AssaultTanks,
  ...SiegeTanks,
  ...DestroyerTanks,
  ...BattleTanks,
  ...CruiserTanks,
  ...SuperTanks,
  ...LogisticsVehicles,
  ...Trailers,
  ...Ambulances,
  ...ConstructionVehicles,
  ...LightUtilityVehicles,
  ...Motorcycles,
  ...NavalVehicles,
  ...SmallTrains,
  ...LargeCranes,
  ...InfantryCars,
  ...FlatbedCars,
  ...AmphibiousScoutAircrafts,
  ...FighterAircrafts,
  ...AmphibiousFighterAircrafts,
  ...HeavyBomberAircrafts,
} as const;

export type Vehicles = (typeof Vehicles)[keyof typeof Vehicles];

/** All vehicle icon entries, in registry order. */
export const vehicleIcons = collected.vehicleIcons;

/** All vehicle stuff entries, in registry order. */
export const availableVehicleMaterials = collected.availableVehicleMaterials;

/** All vehicle (and co-located) recipes from category packs. */
export const vehicleRecipes = collected.vehicleRecipes;

/** Wiki type → chapter path map collected from packs (+ unmapped). */
export const wikiTypeChapterMapFromPacks = collected.wikiTypeChapterMap;

export {
  ArmouredFightingVehicles,
  armouredFightingVehiclesIcons,
  armouredFightingVehiclesMaterials,
  armouredFightingVehiclesChapterMap,
  armouredFightingVehicleRecipes,
  armouredFightingVehiclesPack,
  FieldWeapons,
  fieldWeaponsIcons,
  fieldWeaponsMaterials,
  fieldWeaponsChapterMap,
  fieldWeaponRecipes,
  fieldWeaponsPack,
  Tanks,
  tanksIcons,
  tanksMaterials,
  tanksChapterMap,
  tankRecipes,
  tanksPack,
  LightTanks,
  lightTanksIcons,
  lightTanksMaterials,
  lightTanksChapterMap,
  lightTankRecipes,
  lightTanksPack,
  AssaultTanks,
  assaultTanksIcons,
  assaultTanksMaterials,
  assaultTanksChapterMap,
  assaultTankRecipes,
  assaultTanksPack,
  SiegeTanks,
  siegeTanksIcons,
  siegeTanksMaterials,
  siegeTanksChapterMap,
  siegeTankRecipes,
  siegeTanksPack,
  DestroyerTanks,
  destroyerTanksIcons,
  destroyerTanksMaterials,
  destroyerTanksChapterMap,
  destroyerTankRecipes,
  destroyerTanksPack,
  BattleTanks,
  battleTanksIcons,
  battleTanksMaterials,
  battleTanksChapterMap,
  battleTankRecipes,
  battleTanksPack,
  CruiserTanks,
  cruiserTanksIcons,
  cruiserTanksMaterials,
  cruiserTanksChapterMap,
  cruiserTankRecipes,
  cruiserTanksPack,
  SuperTanks,
  superTanksIcons,
  superTanksMaterials,
  superTanksChapterMap,
  superTankRecipes,
  superTanksPack,
  LogisticsVehicles,
  logisticsVehiclesIcons,
  logisticsVehiclesMaterials,
  logisticsVehiclesChapterMap,
  logisticsVehicleRecipes,
  logisticsVehiclesPack,
  Trailers,
  trailersIcons,
  trailersMaterials,
  trailersChapterMap,
  trailerRecipes,
  trailersPack,
  Ambulances,
  ambulancesIcons,
  ambulancesMaterials,
  ambulancesChapterMap,
  ambulanceRecipes,
  ambulancesPack,
  ConstructionVehicles,
  constructionVehiclesIcons,
  constructionVehiclesMaterials,
  constructionVehiclesChapterMap,
  constructionVehicleRecipes,
  constructionVehiclesPack,
  LightUtilityVehicles,
  lightUtilityVehiclesIcons,
  lightUtilityVehiclesMaterials,
  lightUtilityVehiclesChapterMap,
  lightUtilityVehicleRecipes,
  lightUtilityVehiclesPack,
  Motorcycles,
  motorcyclesIcons,
  motorcyclesMaterials,
  motorcyclesChapterMap,
  motorcycleRecipes,
  motorcyclesPack,
  NavalVehicles,
  navalVehiclesIcons,
  navalVehiclesMaterials,
  navalVehiclesChapterMap,
  navalVehicleRecipes,
  navalVehiclesPack,
  SmallTrains,
  smallTrainsIcons,
  smallTrainsMaterials,
  smallTrainsChapterMap,
  smallTrainRecipes,
  smallTrainsPack,
  LargeCranes,
  largeCranesIcons,
  largeCranesMaterials,
  largeCranesChapterMap,
  largeCraneRecipes,
  largeCranesPack,
  InfantryCars,
  infantryCarsIcons,
  infantryCarsMaterials,
  infantryCarsChapterMap,
  infantryCarRecipes,
  infantryCarsPack,
  FlatbedCars,
  flatbedCarsIcons,
  flatbedCarsMaterials,
  flatbedCarsChapterMap,
  flatbedCarRecipes,
  flatbedCarsPack,
  AmphibiousScoutAircrafts,
  amphibiousScoutAircraftsIcons,
  amphibiousScoutAircraftsMaterials,
  amphibiousScoutAircraftsChapterMap,
  amphibiousScoutAircraftRecipes,
  amphibiousScoutAircraftsPack,
  FighterAircrafts,
  fighterAircraftsIcons,
  fighterAircraftsMaterials,
  fighterAircraftsChapterMap,
  fighterAircraftRecipes,
  fighterAircraftsPack,
  AmphibiousFighterAircrafts,
  amphibiousFighterAircraftsIcons,
  amphibiousFighterAircraftsMaterials,
  amphibiousFighterAircraftsChapterMap,
  amphibiousFighterAircraftRecipes,
  amphibiousFighterAircraftsPack,
  HeavyBomberAircrafts,
  heavyBomberAircraftsIcons,
  heavyBomberAircraftsMaterials,
  heavyBomberAircraftsChapterMap,
  heavyBomberAircraftRecipes,
  heavyBomberAircraftsPack,
  ScoutVehicles,
  scoutVehiclesIcons,
  scoutVehiclesMaterials,
  scoutVehicleRecipes,
  scoutVehiclesPack,
};

export type { VehicleCategoryPack } from "./pack";
export {
  materialsFromNames,
  chapterMapFromPack,
  collectVehicleCategories,
} from "./pack";
