/** Vehicle registry entries for `trains/flatbedCars` recipes. */
export enum FlatbedCars {
  BMSLongrider = "BMS Longrider",
  BMSRockhold = "BMS Rockhold",
  BMSRoadhouse = "BMS Roadhouse",
  BMSBlackBolt = "BMS Black Bolt",
}

/** Icon map entries for trains/flatbedCars vehicles. */
export const flatbedCarsIcons: ReadonlyArray<readonly [string, string]> = [
  [FlatbedCars.BMSLongrider, "TrainCarVehicleIcon"],
  [FlatbedCars.BMSRockhold, "TrainCoalCarVehicleIcon"],
  [FlatbedCars.BMSRoadhouse, "TrainCabooseItemIcon"],
  [FlatbedCars.BMSBlackBolt, "TrainEngineVehicleIcon"],
];

/** Stuff list entries for trains/flatbedCars vehicles. */
export const flatbedCarsMaterials: { name: string }[] = [
  { name: FlatbedCars.BMSLongrider },
  { name: FlatbedCars.BMSRockhold },
  { name: FlatbedCars.BMSRoadhouse },
  { name: FlatbedCars.BMSBlackBolt },
];
