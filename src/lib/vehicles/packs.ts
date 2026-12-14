/**
 * Single vehicle-category registration seam.
 *
 * Adding a category: create the pack module, then append its pack here.
 * Do not also teach recipes/vehicles.ts or wikiVehicleSync/chapters barrels —
 * those read collector outputs from `./index`.
 */
import type { VehicleCategoryPack } from "./pack";

import { armouredFightingVehiclesPack } from "./armouredFightingVehicles";
import { fieldWeaponsPack } from "./fieldWeapons";
import { tanksPack } from "./tanks";
import { lightTanksPack } from "./lightTanks";
import { assaultTanksPack } from "./assaultTanks";
import { siegeTanksPack } from "./siegeTanks";
import { destroyerTanksPack } from "./destroyerTanks";
import { battleTanksPack } from "./battleTanks";
import { cruiserTanksPack } from "./cruiserTanks";
import { superTanksPack } from "./superTanks";
import { logisticsVehiclesPack } from "./logisticsVehicles";
import { trailersPack } from "./trailers";
import { ambulancesPack } from "./ambulances";
import { constructionVehiclesPack } from "./constructionVehicles";
import { lightUtilityVehiclesPack } from "./lightUtilityVehicles";
import { motorcyclesPack } from "./motorcycles";
import { navalVehiclesPack } from "./navalVehicles";
import { smallTrainsPack } from "./trains/smallTrains";
import { largeCranesPack } from "./trains/largeCranes";
import { infantryCarsPack } from "./trains/infantryCars";
import { flatbedCarsPack } from "./trains/flatbedCars";
import { amphibiousScoutAircraftsPack } from "./aircrafts/amphibiousScoutAircrafts";
import { scoutAircraftsPack } from "./aircrafts/scoutAircrafts";
import { fighterAircraftsPack } from "./aircrafts/fighterAircrafts";
import { amphibiousFighterAircraftsPack } from "./aircrafts/amphibiousFighterAircrafts";
import { heavyBomberAircraftsPack } from "./aircrafts/heavyBomberAircrafts";
import { torpedoBomberAircraftsPack } from "./aircrafts/torpedoBomberAircrafts";
import { diveBomberAircraftsPack } from "./aircrafts/diveBomberAircrafts";
import { rocketArmedAircraftsPack } from "./aircrafts/rocketArmedAircrafts";
import { transportAircraftsPack } from "./aircrafts/transportAircrafts";
import { scoutVehiclesPack } from "./scoutVehicles";

/** Ordered list of deep vehicle category packs (the registration seam). */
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
  scoutAircraftsPack,
  fighterAircraftsPack,
  amphibiousFighterAircraftsPack,
  heavyBomberAircraftsPack,
  torpedoBomberAircraftsPack,
  diveBomberAircraftsPack,
  rocketArmedAircraftsPack,
  transportAircraftsPack,
  scoutVehiclesPack,
];
