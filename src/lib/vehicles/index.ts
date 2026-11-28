/**
 * Per-category vehicle registries merged into a stable Vehicles surface.
 * Leaf PRs should edit the matching category module, not this barrel.
 */
import {
  ArmouredFightingVehicles,
  armouredFightingVehiclesIcons,
  armouredFightingVehiclesMaterials,
} from "./armouredFightingVehicles";
import {
  FieldWeapons,
  fieldWeaponsIcons,
  fieldWeaponsMaterials,
} from "./fieldWeapons";
import { Tanks, tanksIcons, tanksMaterials } from "./tanks";
import { LightTanks, lightTanksIcons, lightTanksMaterials } from "./lightTanks";
import {
  AssaultTanks,
  assaultTanksIcons,
  assaultTanksMaterials,
} from "./assaultTanks";
import { SiegeTanks, siegeTanksIcons, siegeTanksMaterials } from "./siegeTanks";
import {
  DestroyerTanks,
  destroyerTanksIcons,
  destroyerTanksMaterials,
} from "./destroyerTanks";
import {
  BattleTanks,
  battleTanksIcons,
  battleTanksMaterials,
} from "./battleTanks";
import {
  CruiserTanks,
  cruiserTanksIcons,
  cruiserTanksMaterials,
} from "./cruiserTanks";
import { SuperTanks, superTanksIcons, superTanksMaterials } from "./superTanks";
import {
  LogisticsVehicles,
  logisticsVehiclesIcons,
  logisticsVehiclesMaterials,
} from "./logisticsVehicles";
import { Trailers, trailersIcons, trailersMaterials } from "./trailers";
import { Ambulances, ambulancesIcons, ambulancesMaterials } from "./ambulances";
import {
  ConstructionVehicles,
  constructionVehiclesIcons,
  constructionVehiclesMaterials,
} from "./constructionVehicles";
import {
  LightUtilityVehicles,
  lightUtilityVehiclesIcons,
  lightUtilityVehiclesMaterials,
} from "./lightUtilityVehicles";
import {
  Motorcycles,
  motorcyclesIcons,
  motorcyclesMaterials,
} from "./motorcycles";
import {
  NavalVehicles,
  navalVehiclesIcons,
  navalVehiclesMaterials,
} from "./navalVehicles";
import {
  SmallTrains,
  smallTrainsIcons,
  smallTrainsMaterials,
} from "./trains/smallTrains";
import {
  LargeCranes,
  largeCranesIcons,
  largeCranesMaterials,
} from "./trains/largeCranes";
import {
  InfantryCars,
  infantryCarsIcons,
  infantryCarsMaterials,
} from "./trains/infantryCars";
import {
  FlatbedCars,
  flatbedCarsIcons,
  flatbedCarsMaterials,
} from "./trains/flatbedCars";
import {
  AmphibiousScoutAircrafts,
  amphibiousScoutAircraftsIcons,
  amphibiousScoutAircraftsMaterials,
} from "./aircrafts/amphibiousScoutAircrafts";
import {
  FighterAircrafts,
  fighterAircraftsIcons,
  fighterAircraftsMaterials,
} from "./aircrafts/fighterAircrafts";
import {
  AmphibiousFighterAircrafts,
  amphibiousFighterAircraftsIcons,
  amphibiousFighterAircraftsMaterials,
} from "./aircrafts/amphibiousFighterAircrafts";
import {
  HeavyBomberAircrafts,
  heavyBomberAircraftsIcons,
  heavyBomberAircraftsMaterials,
} from "./aircrafts/heavyBomberAircrafts";

export {
  ArmouredFightingVehicles,
  armouredFightingVehiclesIcons,
  armouredFightingVehiclesMaterials,
  FieldWeapons,
  fieldWeaponsIcons,
  fieldWeaponsMaterials,
  Tanks,
  tanksIcons,
  tanksMaterials,
  LightTanks,
  lightTanksIcons,
  lightTanksMaterials,
  AssaultTanks,
  assaultTanksIcons,
  assaultTanksMaterials,
  SiegeTanks,
  siegeTanksIcons,
  siegeTanksMaterials,
  DestroyerTanks,
  destroyerTanksIcons,
  destroyerTanksMaterials,
  BattleTanks,
  battleTanksIcons,
  battleTanksMaterials,
  CruiserTanks,
  cruiserTanksIcons,
  cruiserTanksMaterials,
  SuperTanks,
  superTanksIcons,
  superTanksMaterials,
  LogisticsVehicles,
  logisticsVehiclesIcons,
  logisticsVehiclesMaterials,
  Trailers,
  trailersIcons,
  trailersMaterials,
  Ambulances,
  ambulancesIcons,
  ambulancesMaterials,
  ConstructionVehicles,
  constructionVehiclesIcons,
  constructionVehiclesMaterials,
  LightUtilityVehicles,
  lightUtilityVehiclesIcons,
  lightUtilityVehiclesMaterials,
  Motorcycles,
  motorcyclesIcons,
  motorcyclesMaterials,
  NavalVehicles,
  navalVehiclesIcons,
  navalVehiclesMaterials,
  SmallTrains,
  smallTrainsIcons,
  smallTrainsMaterials,
  LargeCranes,
  largeCranesIcons,
  largeCranesMaterials,
  InfantryCars,
  infantryCarsIcons,
  infantryCarsMaterials,
  FlatbedCars,
  flatbedCarsIcons,
  flatbedCarsMaterials,
  AmphibiousScoutAircrafts,
  amphibiousScoutAircraftsIcons,
  amphibiousScoutAircraftsMaterials,
  FighterAircrafts,
  fighterAircraftsIcons,
  fighterAircraftsMaterials,
  AmphibiousFighterAircrafts,
  amphibiousFighterAircraftsIcons,
  amphibiousFighterAircraftsMaterials,
  HeavyBomberAircrafts,
  heavyBomberAircraftsIcons,
  heavyBomberAircraftsMaterials,
};

/** Merged vehicle name registry (call-site compatible with former Vehicles enum). */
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
export const vehicleIcons: ReadonlyArray<readonly [string, string]> = [
  ...armouredFightingVehiclesIcons,
  ...fieldWeaponsIcons,
  ...tanksIcons,
  ...lightTanksIcons,
  ...assaultTanksIcons,
  ...siegeTanksIcons,
  ...destroyerTanksIcons,
  ...battleTanksIcons,
  ...cruiserTanksIcons,
  ...superTanksIcons,
  ...logisticsVehiclesIcons,
  ...trailersIcons,
  ...ambulancesIcons,
  ...constructionVehiclesIcons,
  ...lightUtilityVehiclesIcons,
  ...motorcyclesIcons,
  ...navalVehiclesIcons,
  ...smallTrainsIcons,
  ...largeCranesIcons,
  ...infantryCarsIcons,
  ...flatbedCarsIcons,
  ...amphibiousScoutAircraftsIcons,
  ...fighterAircraftsIcons,
  ...amphibiousFighterAircraftsIcons,
  ...heavyBomberAircraftsIcons,
];

/** All vehicle stuff entries, in registry order. */
export const availableVehicleMaterials: { name: string }[] = [
  ...armouredFightingVehiclesMaterials,
  ...fieldWeaponsMaterials,
  ...tanksMaterials,
  ...lightTanksMaterials,
  ...assaultTanksMaterials,
  ...siegeTanksMaterials,
  ...destroyerTanksMaterials,
  ...battleTanksMaterials,
  ...cruiserTanksMaterials,
  ...superTanksMaterials,
  ...logisticsVehiclesMaterials,
  ...trailersMaterials,
  ...ambulancesMaterials,
  ...constructionVehiclesMaterials,
  ...lightUtilityVehiclesMaterials,
  ...motorcyclesMaterials,
  ...navalVehiclesMaterials,
  ...smallTrainsMaterials,
  ...largeCranesMaterials,
  ...infantryCarsMaterials,
  ...flatbedCarsMaterials,
  ...amphibiousScoutAircraftsMaterials,
  ...fighterAircraftsMaterials,
  ...amphibiousFighterAircraftsMaterials,
  ...heavyBomberAircraftsMaterials,
];
