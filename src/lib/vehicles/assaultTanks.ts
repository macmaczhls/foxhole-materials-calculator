/** Vehicle registry entries for `assaultTanks` recipes. */
export enum AssaultTanks {
  Falchion = '85K-b "Falchion"',
  Spatha = '85K-a "Spatha"',
  Talos = '85V-g "Talos"',
  SilverhandMkIV = "Silverhand - Mk. IV",
  SilverhandChieftainMkVI = "Silverhand Chieftain - Mk. VI",
  SilverhandLordscarMkX = "Silverhand Lordscar - Mk. X",
  Bardiche = '86K-a "Bardiche"',
  Ranseur = '86K-c "Ranseur"',
  Nemesis = '90T-v "Nemesis"',
}

/** Icon map entries for assaultTanks vehicles. */
export const assaultTanksIcons: ReadonlyArray<readonly [string, string]> = [
  [AssaultTanks.Falchion, "ColonialMediumTankIcon"],
  [AssaultTanks.Spatha, "ColonialMediumTankOffensive"],
  [AssaultTanks.Talos, "MediumTankLargeCIcon"],
  [AssaultTanks.SilverhandMkIV, "WardenMediumTankIcon"],
  [AssaultTanks.SilverhandChieftainMkVI, "MediumTankSiegeWVehicleIcon"],
  [AssaultTanks.SilverhandLordscarMkX, "MediumTankATWIcon"],
  [AssaultTanks.Bardiche, "MediumTank2CIcon"],
  [AssaultTanks.Ranseur, "MediumTank2TwinCVehicleIcon"],
  [AssaultTanks.Nemesis, "MediumTank3CItemIcon"],
];

/** Stuff list entries for assaultTanks vehicles. */
export const assaultTanksMaterials: { name: string }[] = [
  { name: AssaultTanks.Falchion },
  { name: AssaultTanks.Spatha },
  { name: AssaultTanks.Talos },
  { name: AssaultTanks.SilverhandMkIV },
  { name: AssaultTanks.SilverhandChieftainMkVI },
  { name: AssaultTanks.SilverhandLordscarMkX },
  { name: AssaultTanks.Bardiche },
  { name: AssaultTanks.Ranseur },
  { name: AssaultTanks.Nemesis },
];
