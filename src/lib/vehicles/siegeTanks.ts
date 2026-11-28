/** Vehicle registry entries for `siegeTanks` recipes. */
export enum SiegeTanks {
  HC7Ballista = 'HC-7 "Ballista"',
}

/** Icon map entries for siegeTanks vehicles. */
export const siegeTanksIcons: ReadonlyArray<readonly [string, string]> = [
  [SiegeTanks.HC7Ballista, "MortarTankVehicleIcon"],
];

/** Stuff list entries for siegeTanks vehicles. */
export const siegeTanksMaterials: { name: string }[] = [
  { name: SiegeTanks.HC7Ballista },
];
