/**
 * Vehicle collector surfaces built from the pack registration seam (`./packs`).
 * Leaf PRs edit one category pack module and register it in `./packs` only.
 */
import { unmappedChapterMap } from "../wikiVehicleSync/chapters/unmapped";
import { collectVehicleCategories } from "./pack";
import { vehicleCategoryPacks } from "./packs";

export { vehicleCategoryPacks } from "./packs";

const collected = collectVehicleCategories(vehicleCategoryPacks, [
  unmappedChapterMap,
]);

/**
 * Merged vehicle name registry from category packs (call-site compatible with
 * the former Vehicles enum). Keys come from pack name enums via the collector.
 */
export const Vehicles = collected.Vehicles as {
  readonly [key: string]: string;
};

export type Vehicles = (typeof Vehicles)[keyof typeof Vehicles];

/** All vehicle icon entries, in registry order. */
export const vehicleIcons = collected.vehicleIcons;

/** All vehicle stuff entries, in registry order. */
export const availableVehicleMaterials = collected.availableVehicleMaterials;

/** All vehicle (and co-located) recipes from category packs. */
export const vehicleRecipes = collected.vehicleRecipes;

/** Wiki type → chapter path map collected from packs (+ unmapped). */
export const wikiTypeChapterMapFromPacks = collected.wikiTypeChapterMap;

export type { VehicleCategoryPack } from "./pack";
export {
  materialsFromNames,
  chapterMapFromPack,
  collectVehicleCategories,
} from "./pack";

// Category pack modules — import these paths for category-specific symbols.
// Registration for new categories lives only in `./packs`.
export {
  ArmouredFightingVehicles,
  armouredFightingVehiclesIcons,
  armouredFightingVehiclesChapterMap,
  armouredFightingVehicleRecipes,
  armouredFightingVehiclesPack,
} from "./armouredFightingVehicles";
export {
  FieldWeapons,
  fieldWeaponsIcons,
  fieldWeaponsChapterMap,
  fieldWeaponRecipes,
  fieldWeaponsPack,
} from "./fieldWeapons";
export {
  Tanks,
  tanksIcons,
  tanksChapterMap,
  tankRecipes,
  tanksPack,
} from "./tanks";
export {
  LightTanks,
  lightTanksIcons,
  lightTanksChapterMap,
  lightTankRecipes,
  lightTanksPack,
} from "./lightTanks";
export {
  AssaultTanks,
  assaultTanksIcons,
  assaultTanksChapterMap,
  assaultTankRecipes,
  assaultTanksPack,
} from "./assaultTanks";
export {
  SiegeTanks,
  siegeTanksIcons,
  siegeTanksChapterMap,
  siegeTankRecipes,
  siegeTanksPack,
} from "./siegeTanks";
export {
  DestroyerTanks,
  destroyerTanksIcons,
  destroyerTanksChapterMap,
  destroyerTankRecipes,
  destroyerTanksPack,
} from "./destroyerTanks";
export {
  BattleTanks,
  battleTanksIcons,
  battleTanksChapterMap,
  battleTankRecipes,
  battleTanksPack,
} from "./battleTanks";
export {
  CruiserTanks,
  cruiserTanksIcons,
  cruiserTanksChapterMap,
  cruiserTankRecipes,
  cruiserTanksPack,
} from "./cruiserTanks";
export {
  SuperTanks,
  superTanksIcons,
  superTanksChapterMap,
  superTankRecipes,
  superTanksPack,
} from "./superTanks";
export {
  LogisticsVehicles,
  logisticsVehiclesIcons,
  logisticsVehiclesChapterMap,
  logisticsVehicleRecipes,
  logisticsVehiclesPack,
} from "./logisticsVehicles";
export {
  Trailers,
  trailersIcons,
  trailersChapterMap,
  trailerRecipes,
  trailersPack,
} from "./trailers";
export {
  Ambulances,
  ambulancesIcons,
  ambulancesChapterMap,
  ambulanceRecipes,
  ambulancesPack,
} from "./ambulances";
export {
  ConstructionVehicles,
  constructionVehiclesIcons,
  constructionVehiclesChapterMap,
  constructionVehicleRecipes,
  constructionVehiclesPack,
} from "./constructionVehicles";
export {
  LightUtilityVehicles,
  lightUtilityVehiclesIcons,
  lightUtilityVehiclesChapterMap,
  lightUtilityVehicleRecipes,
  lightUtilityVehiclesPack,
} from "./lightUtilityVehicles";
export {
  Motorcycles,
  motorcyclesIcons,
  motorcyclesChapterMap,
  motorcycleRecipes,
  motorcyclesPack,
} from "./motorcycles";
export {
  NavalVehicles,
  navalVehiclesIcons,
  navalVehiclesChapterMap,
  navalVehicleRecipes,
  navalVehiclesPack,
} from "./navalVehicles";
export {
  SmallTrains,
  smallTrainsIcons,
  smallTrainsChapterMap,
  smallTrainRecipes,
  smallTrainsPack,
} from "./trains/smallTrains";
export {
  LargeCranes,
  largeCranesIcons,
  largeCranesChapterMap,
  largeCraneRecipes,
  largeCranesPack,
} from "./trains/largeCranes";
export {
  InfantryCars,
  infantryCarsIcons,
  infantryCarsChapterMap,
  infantryCarRecipes,
  infantryCarsPack,
} from "./trains/infantryCars";
export {
  FlatbedCars,
  flatbedCarsIcons,
  flatbedCarsChapterMap,
  flatbedCarRecipes,
  flatbedCarsPack,
} from "./trains/flatbedCars";
export {
  AmphibiousScoutAircrafts,
  amphibiousScoutAircraftsIcons,
  amphibiousScoutAircraftsChapterMap,
  amphibiousScoutAircraftRecipes,
  amphibiousScoutAircraftsPack,
} from "./aircrafts/amphibiousScoutAircrafts";
export {
  FighterAircrafts,
  fighterAircraftsIcons,
  fighterAircraftsChapterMap,
  fighterAircraftRecipes,
  fighterAircraftsPack,
} from "./aircrafts/fighterAircrafts";
export {
  AmphibiousFighterAircrafts,
  amphibiousFighterAircraftsIcons,
  amphibiousFighterAircraftsChapterMap,
  amphibiousFighterAircraftRecipes,
  amphibiousFighterAircraftsPack,
} from "./aircrafts/amphibiousFighterAircrafts";
export {
  HeavyBomberAircrafts,
  heavyBomberAircraftsIcons,
  heavyBomberAircraftsChapterMap,
  heavyBomberAircraftRecipes,
  heavyBomberAircraftsPack,
} from "./aircrafts/heavyBomberAircrafts";
export {
  TorpedoBomberAircrafts,
  torpedoBomberAircraftsIcons,
  torpedoBomberAircraftsChapterMap,
  torpedoBomberAircraftRecipes,
  torpedoBomberAircraftsPack,
} from "./aircrafts/torpedoBomberAircrafts";
export {
  DiveBomberAircrafts,
  diveBomberAircraftsIcons,
  diveBomberAircraftsChapterMap,
  diveBomberAircraftRecipes,
  diveBomberAircraftsPack,
} from "./aircrafts/diveBomberAircrafts";
export {
  TransportAircrafts,
  transportAircraftsIcons,
  transportAircraftsChapterMap,
  transportAircraftRecipes,
  transportAircraftsPack,
} from "./aircrafts/transportAircrafts";
export {
  ScoutVehicles,
  scoutVehiclesIcons,
  scoutVehicleRecipes,
  scoutVehiclesPack,
} from "./scoutVehicles";
