/** Vehicle registry entries for `trains/smallTrains` recipes. */
export enum SmallTrains {
  BMSLinerunner = "BMS Linerunner",
  BMSMineseeker = "BMS Mineseeker",
  BMSRailtruck = "BMS Railtruck",
  BMSTinderbox = "BMS Tinderbox",
  BMSStowheel = "BMS Stowheel",
}

/** Icon map entries for trains/smallTrains vehicles. */
export const smallTrainsIcons: ReadonlyArray<readonly [string, string]> = [
  [SmallTrains.BMSLinerunner, "SmallGaugeFlatbedCarVehicleIcon"],
  [SmallTrains.BMSMineseeker, "SmallGaugeEngineVehicleIcon"],
  [SmallTrains.BMSRailtruck, "SmallGaugeResourceCarVehicleIcon"],
  [SmallTrains.BMSTinderbox, "SmallTrainFuelContainerIcon"],
  [SmallTrains.BMSStowheel, "SmallTrainShippingContainerIcon"],
];

/** Stuff list entries for trains/smallTrains vehicles. */
export const smallTrainsMaterials: { name: string }[] = [
  { name: SmallTrains.BMSLinerunner },
  { name: SmallTrains.BMSMineseeker },
  { name: SmallTrains.BMSRailtruck },
  { name: SmallTrains.BMSTinderbox },
  { name: SmallTrains.BMSStowheel },
];
