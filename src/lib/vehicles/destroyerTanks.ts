/** Vehicle registry entries for `destroyerTanks` recipes. */
export enum DestroyerTanks {
  NobleWidowMkXIV = "Noble Widow MK. XIV",
  NobleFirebrandMkXVII = "Noble Firebrand Mk. XVII",
}

/** Icon map entries for destroyerTanks vehicles. */
export const destroyerTanksIcons: ReadonlyArray<readonly [string, string]> = [
  [DestroyerTanks.NobleWidowMkXIV, "DestroyerTankWVehicleIcon"],
  [DestroyerTanks.NobleFirebrandMkXVII, "DestroyerTankFlameWIcon"],
];

/** Stuff list entries for destroyerTanks vehicles. */
export const destroyerTanksMaterials: { name: string }[] = [
  { name: DestroyerTanks.NobleWidowMkXIV },
  { name: DestroyerTanks.NobleFirebrandMkXVII },
];
