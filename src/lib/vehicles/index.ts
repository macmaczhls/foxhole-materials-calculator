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
  armouredFightingVehicleRecipes,
  armouredFightingVehiclesPack,
} from "./armouredFightingVehicles";
export {
  FieldWeapons,
  fieldWeaponsIcons,
  fieldWeaponRecipes,
  fieldWeaponsPack,
} from "./fieldWeapons";
export { Tanks, tanksIcons, tankRecipes, tanksPack } from "./tanks";
export {
  LightTanks,
  lightTanksIcons,
  lightTankRecipes,
  lightTanksPack,
} from "./lightTanks";
export {
  AssaultTanks,
  assaultTanksIcons,
  assaultTankRecipes,
  assaultTanksPack,
} from "./assaultTanks";
export {
  SiegeTanks,
  siegeTanksIcons,
  siegeTankRecipes,
  siegeTanksPack,
} from "./siegeTanks";
export {
  DestroyerTanks,
  destroyerTanksIcons,
  destroyerTankRecipes,
  destroyerTanksPack,
} from "./destroyerTanks";
export {
  BattleTanks,
  battleTanksIcons,
  battleTankRecipes,
  battleTanksPack,
} from "./battleTanks";
export {
  CruiserTanks,
  cruiserTanksIcons,
  cruiserTankRecipes,
  cruiserTanksPack,
} from "./cruiserTanks";
export {
  SuperTanks,
  superTanksIcons,
  superTankRecipes,
  superTanksPack,
} from "./superTanks";
export {
  LogisticsVehicles,
  logisticsVehiclesIcons,
  logisticsVehicleRecipes,
  logisticsVehiclesPack,
} from "./logisticsVehicles";
export {
  Trailers,
  trailersIcons,
  trailerRecipes,
  trailersPack,
} from "./trailers";
export {
  Ambulances,
  ambulancesIcons,
  ambulanceRecipes,
  ambulancesPack,
} from "./ambulances";
export {
  ConstructionVehicles,
  constructionVehiclesIcons,
  constructionVehicleRecipes,
  constructionVehiclesPack,
} from "./constructionVehicles";
export {
  LightUtilityVehicles,
  lightUtilityVehiclesIcons,
  lightUtilityVehicleRecipes,
  lightUtilityVehiclesPack,
} from "./lightUtilityVehicles";
export {
  Motorcycles,
  motorcyclesIcons,
  motorcycleRecipes,
  motorcyclesPack,
} from "./motorcycles";
export {
  NavalVehicles,
  navalVehiclesIcons,
  navalVehicleRecipes,
  navalVehiclesPack,
} from "./navalVehicles";
export {
  SmallTrains,
  smallTrainsIcons,
  smallTrainRecipes,
  smallTrainsPack,
} from "./trains/smallTrains";
export {
  LargeCranes,
  largeCranesIcons,
  largeCraneRecipes,
  largeCranesPack,
} from "./trains/largeCranes";
export {
  InfantryCars,
  infantryCarsIcons,
  infantryCarRecipes,
  infantryCarsPack,
} from "./trains/infantryCars";
export {
  FlatbedCars,
  flatbedCarsIcons,
  flatbedCarRecipes,
  flatbedCarsPack,
} from "./trains/flatbedCars";
export {
  AmphibiousScoutAircrafts,
  amphibiousScoutAircraftsIcons,
  amphibiousScoutAircraftRecipes,
  amphibiousScoutAircraftsPack,
} from "./aircrafts/amphibiousScoutAircrafts";
export {
  ScoutAircrafts,
  scoutAircraftsIcons,
  scoutAircraftRecipes,
  scoutAircraftsPack,
} from "./aircrafts/scoutAircrafts";
export {
  FighterAircrafts,
  fighterAircraftsIcons,
  fighterAircraftRecipes,
  fighterAircraftsPack,
} from "./aircrafts/fighterAircrafts";
export {
  AmphibiousFighterAircrafts,
  amphibiousFighterAircraftsIcons,
  amphibiousFighterAircraftRecipes,
  amphibiousFighterAircraftsPack,
} from "./aircrafts/amphibiousFighterAircrafts";
export {
  HeavyBomberAircrafts,
  heavyBomberAircraftsIcons,
  heavyBomberAircraftRecipes,
  heavyBomberAircraftsPack,
} from "./aircrafts/heavyBomberAircrafts";
export {
  TorpedoBomberAircrafts,
  torpedoBomberAircraftsIcons,
  torpedoBomberAircraftRecipes,
  torpedoBomberAircraftsPack,
} from "./aircrafts/torpedoBomberAircrafts";
export {
  DiveBomberAircrafts,
  diveBomberAircraftsIcons,
  diveBomberAircraftRecipes,
  diveBomberAircraftsPack,
} from "./aircrafts/diveBomberAircrafts";
export {
  RocketArmedAircrafts,
  rocketArmedAircraftsIcons,
  rocketArmedAircraftRecipes,
  rocketArmedAircraftsPack,
} from "./aircrafts/rocketArmedAircrafts";
export {
  TransportAircrafts,
  transportAircraftsIcons,
  transportAircraftRecipes,
  transportAircraftsPack,
} from "./aircrafts/transportAircrafts";
export {
  ScoutVehicles,
  scoutVehiclesIcons,
  scoutVehicleRecipes,
  scoutVehiclesPack,
} from "./scoutVehicles";
