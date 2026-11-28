/** Vehicle registry entries for `superTanks` recipes. */
export enum SuperTanks {
  CullenPredatorMkIII = "Cullen Predator Mk. III",
  O75bAres = 'O-75b "Ares"',
}

/** Icon map entries for superTanks vehicles. */
export const superTanksIcons: ReadonlyArray<readonly [string, string]> = [
  [SuperTanks.CullenPredatorMkIII, "SuperTankWVehicleIcon"],
  [SuperTanks.O75bAres, "SuperTankCtemIcon"],
];

/** Stuff list entries for superTanks vehicles. */
export const superTanksMaterials: { name: string }[] = [
  { name: SuperTanks.CullenPredatorMkIII },
  { name: SuperTanks.O75bAres },
];
