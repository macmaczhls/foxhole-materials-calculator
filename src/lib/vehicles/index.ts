/**
 * Vehicle category packs collected into stable Vehicles / icons / materials surfaces.
 * Leaf PRs should edit the matching category pack module, not this barrel.
 */
import { collectVehicleCategories, type VehicleCategoryPack } from "./pack";
import { unmappedChapterMap } from "../wikiVehicleSync/chapters/unmapped";

import {
  ArmouredFightingVehicles,
  armouredFightingVehiclesIcons,
  armouredFightingVehiclesChapterMap,
  armouredFightingVehicleRecipes,
  armouredFightingVehiclesPack,
} from "./armouredFightingVehicles";
import {
  FieldWeapons,
  fieldWeaponsIcons,
  fieldWeaponsChapterMap,
  fieldWeaponRecipes,
  fieldWeaponsPack,
} from "./fieldWeapons";
import {
  Tanks,
  tanksIcons,
  tanksChapterMap,
  tankRecipes,
  tanksPack,
} from "./tanks";
import {
  LightTanks,
  lightTanksIcons,
  lightTanksChapterMap,
  lightTankRecipes,
  lightTanksPack,
} from "./lightTanks";
import {
  AssaultTanks,
  assaultTanksIcons,
  assaultTanksChapterMap,
  assaultTankRecipes,
  assaultTanksPack,
} from "./assaultTanks";
import {
  SiegeTanks,
  siegeTanksIcons,
  siegeTanksChapterMap,
  siegeTankRecipes,
  siegeTanksPack,
} from "./siegeTanks";
import {
  DestroyerTanks,
  destroyerTanksIcons,
  destroyerTanksChapterMap,
  destroyerTankRecipes,
  destroyerTanksPack,
} from "./destroyerTanks";
import {
  BattleTanks,
  battleTanksIcons,
  battleTanksChapterMap,
  battleTankRecipes,
  battleTanksPack,
} from "./battleTanks";
import {
  CruiserTanks,
  cruiserTanksIcons,
  cruiserTanksChapterMap,
  cruiserTankRecipes,
  cruiserTanksPack,
} from "./cruiserTanks";
import {
  SuperTanks,
  superTanksIcons,
  superTanksChapterMap,
  superTankRecipes,
  superTanksPack,
} from "./superTanks";
import {
  LogisticsVehicles,
  logisticsVehiclesIcons,
  logisticsVehiclesChapterMap,
  logisticsVehicleRecipes,
  logisticsVehiclesPack,
} from "./logisticsVehicles";
import {
  Trailers,
  trailersIcons,
  trailersChapterMap,
  trailerRecipes,
  trailersPack,
} from "./trailers";
import {
  Ambulances,
  ambulancesIcons,
  ambulancesChapterMap,
  ambulanceRecipes,
  ambulancesPack,
} from "./ambulances";
import {
  ConstructionVehicles,
  constructionVehiclesIcons,
  constructionVehiclesChapterMap,
  constructionVehicleRecipes,
  constructionVehiclesPack,
} from "./constructionVehicles";
import {
  LightUtilityVehicles,
  lightUtilityVehiclesIcons,
  lightUtilityVehiclesChapterMap,
  lightUtilityVehicleRecipes,
  lightUtilityVehiclesPack,
} from "./lightUtilityVehicles";
import {
  Motorcycles,
  motorcyclesIcons,
  motorcyclesChapterMap,
  motorcycleRecipes,
  motorcyclesPack,
} from "./motorcycles";
import {
  NavalVehicles,
  navalVehiclesIcons,
  navalVehiclesChapterMap,
  navalVehicleRecipes,
  navalVehiclesPack,
} from "./navalVehicles";
import {
  SmallTrains,
  smallTrainsIcons,
  smallTrainsChapterMap,
  smallTrainRecipes,
  smallTrainsPack,
} from "./trains/smallTrains";
import {
  LargeCranes,
  largeCranesIcons,
  largeCranesChapterMap,
  largeCraneRecipes,
  largeCranesPack,
} from "./trains/largeCranes";
import {
  InfantryCars,
  infantryCarsIcons,
  infantryCarsChapterMap,
  infantryCarRecipes,
  infantryCarsPack,
} from "./trains/infantryCars";
import {
  FlatbedCars,
  flatbedCarsIcons,
  flatbedCarsChapterMap,
  flatbedCarRecipes,
  flatbedCarsPack,
} from "./trains/flatbedCars";
import {
  AmphibiousScoutAircrafts,
  amphibiousScoutAircraftsIcons,
  amphibiousScoutAircraftsChapterMap,
  amphibiousScoutAircraftRecipes,
  amphibiousScoutAircraftsPack,
} from "./aircrafts/amphibiousScoutAircrafts";
import {
  FighterAircrafts,
  fighterAircraftsIcons,
  fighterAircraftsChapterMap,
  fighterAircraftRecipes,
  fighterAircraftsPack,
} from "./aircrafts/fighterAircrafts";
import {
  AmphibiousFighterAircrafts,
  amphibiousFighterAircraftsIcons,
  amphibiousFighterAircraftsChapterMap,
  amphibiousFighterAircraftRecipes,
  amphibiousFighterAircraftsPack,
} from "./aircrafts/amphibiousFighterAircrafts";
import {
  HeavyBomberAircrafts,
  heavyBomberAircraftsIcons,
  heavyBomberAircraftsChapterMap,
  heavyBomberAircraftRecipes,
  heavyBomberAircraftsPack,
} from "./aircrafts/heavyBomberAircrafts";
import {
  TorpedoBomberAircrafts,
  torpedoBomberAircraftsIcons,
  torpedoBomberAircraftsChapterMap,
  torpedoBomberAircraftRecipes,
  torpedoBomberAircraftsPack,
} from "./aircrafts/torpedoBomberAircrafts";
import {
  DiveBomberAircrafts,
  diveBomberAircraftsIcons,
  diveBomberAircraftsChapterMap,
  diveBomberAircraftRecipes,
  diveBomberAircraftsPack,
} from "./aircrafts/diveBomberAircrafts";
import {
  TransportAircrafts,
  transportAircraftsIcons,
  transportAircraftsChapterMap,
  transportAircraftRecipes,
  transportAircraftsPack,
} from "./aircrafts/transportAircrafts";
import {
  ScoutVehicles,
  scoutVehiclesIcons,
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
  torpedoBomberAircraftsPack,
  diveBomberAircraftsPack,
  transportAircraftsPack,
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
  ...TorpedoBomberAircrafts,
  ...DiveBomberAircrafts,
  ...TransportAircrafts,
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
  armouredFightingVehiclesChapterMap,
  armouredFightingVehicleRecipes,
  armouredFightingVehiclesPack,
  FieldWeapons,
  fieldWeaponsIcons,
  fieldWeaponsChapterMap,
  fieldWeaponRecipes,
  fieldWeaponsPack,
  Tanks,
  tanksIcons,
  tanksChapterMap,
  tankRecipes,
  tanksPack,
  LightTanks,
  lightTanksIcons,
  lightTanksChapterMap,
  lightTankRecipes,
  lightTanksPack,
  AssaultTanks,
  assaultTanksIcons,
  assaultTanksChapterMap,
  assaultTankRecipes,
  assaultTanksPack,
  SiegeTanks,
  siegeTanksIcons,
  siegeTanksChapterMap,
  siegeTankRecipes,
  siegeTanksPack,
  DestroyerTanks,
  destroyerTanksIcons,
  destroyerTanksChapterMap,
  destroyerTankRecipes,
  destroyerTanksPack,
  BattleTanks,
  battleTanksIcons,
  battleTanksChapterMap,
  battleTankRecipes,
  battleTanksPack,
  CruiserTanks,
  cruiserTanksIcons,
  cruiserTanksChapterMap,
  cruiserTankRecipes,
  cruiserTanksPack,
  SuperTanks,
  superTanksIcons,
  superTanksChapterMap,
  superTankRecipes,
  superTanksPack,
  LogisticsVehicles,
  logisticsVehiclesIcons,
  logisticsVehiclesChapterMap,
  logisticsVehicleRecipes,
  logisticsVehiclesPack,
  Trailers,
  trailersIcons,
  trailersChapterMap,
  trailerRecipes,
  trailersPack,
  Ambulances,
  ambulancesIcons,
  ambulancesChapterMap,
  ambulanceRecipes,
  ambulancesPack,
  ConstructionVehicles,
  constructionVehiclesIcons,
  constructionVehiclesChapterMap,
  constructionVehicleRecipes,
  constructionVehiclesPack,
  LightUtilityVehicles,
  lightUtilityVehiclesIcons,
  lightUtilityVehiclesChapterMap,
  lightUtilityVehicleRecipes,
  lightUtilityVehiclesPack,
  Motorcycles,
  motorcyclesIcons,
  motorcyclesChapterMap,
  motorcycleRecipes,
  motorcyclesPack,
  NavalVehicles,
  navalVehiclesIcons,
  navalVehiclesChapterMap,
  navalVehicleRecipes,
  navalVehiclesPack,
  SmallTrains,
  smallTrainsIcons,
  smallTrainsChapterMap,
  smallTrainRecipes,
  smallTrainsPack,
  LargeCranes,
  largeCranesIcons,
  largeCranesChapterMap,
  largeCraneRecipes,
  largeCranesPack,
  InfantryCars,
  infantryCarsIcons,
  infantryCarsChapterMap,
  infantryCarRecipes,
  infantryCarsPack,
  FlatbedCars,
  flatbedCarsIcons,
  flatbedCarsChapterMap,
  flatbedCarRecipes,
  flatbedCarsPack,
  AmphibiousScoutAircrafts,
  amphibiousScoutAircraftsIcons,
  amphibiousScoutAircraftsChapterMap,
  amphibiousScoutAircraftRecipes,
  amphibiousScoutAircraftsPack,
  FighterAircrafts,
  fighterAircraftsIcons,
  fighterAircraftsChapterMap,
  fighterAircraftRecipes,
  fighterAircraftsPack,
  AmphibiousFighterAircrafts,
  amphibiousFighterAircraftsIcons,
  amphibiousFighterAircraftsChapterMap,
  amphibiousFighterAircraftRecipes,
  amphibiousFighterAircraftsPack,
  HeavyBomberAircrafts,
  heavyBomberAircraftsIcons,
  heavyBomberAircraftsChapterMap,
  heavyBomberAircraftRecipes,
  heavyBomberAircraftsPack,
  TorpedoBomberAircrafts,
  torpedoBomberAircraftsIcons,
  torpedoBomberAircraftsChapterMap,
  torpedoBomberAircraftRecipes,
  torpedoBomberAircraftsPack,
  DiveBomberAircrafts,
  diveBomberAircraftsIcons,
  diveBomberAircraftsChapterMap,
  diveBomberAircraftRecipes,
  diveBomberAircraftsPack,
  TransportAircrafts,
  transportAircraftsIcons,
  transportAircraftsChapterMap,
  transportAircraftRecipes,
  transportAircraftsPack,
  ScoutVehicles,
  scoutVehiclesIcons,
  scoutVehicleRecipes,
  scoutVehiclesPack,
};

export type { VehicleCategoryPack } from "./pack";
export {
  materialsFromNames,
  chapterMapFromPack,
  collectVehicleCategories,
} from "./pack";
