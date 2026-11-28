/** Vehicle registry entries for `lightTanks` recipes. */
export enum LightTanks {
  H5Hatchet = 'H-5 "Hatchet"',
  H8Kranesca = 'H-8 "Kranesca"',
  H10Pelekys = 'H-10 "Pelekys"',
  H19Vulcan = 'H-19 "Vulcan"',
  DevittMkIII = "Devitt Mk. III",
  DevittIronhideMkIV = "Devitt Ironhide Mk. IV",
  DevittCaineMkIVMMR = "Devitt-Caine Mk. IV MMR",
  HC2Scorpion = 'HC-2 "Scorpion"',
}

/** Icon map entries for lightTanks vehicles. */
export const lightTanksIcons: ReadonlyArray<readonly [string, string]> = [
  [LightTanks.H5Hatchet, "LightTankColVehicleIcon"],
  [LightTanks.H8Kranesca, "LightTankColMobilityVehicleIcon"],
  [LightTanks.H10Pelekys, "LightTankOffensiveCVehicleIcon"],
  [LightTanks.H19Vulcan, "LightTankFlameCIcon"],
  [LightTanks.DevittMkIII, "LightTankWarVehicleIcon"],
  [LightTanks.DevittIronhideMkIV, "LightTankWarDefensiveVehicleIcon"],
  [LightTanks.DevittCaineMkIVMMR, "LightTankArtilleryWar"],
  [LightTanks.HC2Scorpion, "LightTank2InfantryCVehicleIcon"],
];

/** Stuff list entries for lightTanks vehicles. */
export const lightTanksMaterials: { name: string }[] = [
  { name: LightTanks.H5Hatchet },
  { name: LightTanks.H8Kranesca },
  { name: LightTanks.H10Pelekys },
  { name: LightTanks.H19Vulcan },
  { name: LightTanks.DevittMkIII },
  { name: LightTanks.DevittIronhideMkIV },
  { name: LightTanks.DevittCaineMkIVMMR },
  { name: LightTanks.HC2Scorpion },
];
