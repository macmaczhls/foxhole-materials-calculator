/** Vehicle registry entries for `cruiserTanks` recipes. */
export enum CruiserTanks {
  GallagherBrigandMkI = "Gallagher Brigand Mk. I",
  GallagherHighwaymanMkIII = "Gallagher Highwayman Mk. III",
  GallagherThornfallMkVI = "Gallagher Thornfall Mk. VI",
  GallagherOutlawMkII = "Gallagher Outlaw Mk. II",
}

/** Icon map entries for cruiserTanks vehicles. */
export const cruiserTanksIcons: ReadonlyArray<readonly [string, string]> = [
  [CruiserTanks.GallagherBrigandMkI, "MediumTank2WIcon"],
  [CruiserTanks.GallagherHighwaymanMkIII, "MediumTank2MultiWIcon"],
  [CruiserTanks.GallagherThornfallMkVI, "MediumTank2IndirectWIcon"],
  [CruiserTanks.GallagherOutlawMkII, "MediumTank2RangeWIcon"],
];

/** Stuff list entries for cruiserTanks vehicles. */
export const cruiserTanksMaterials: { name: string }[] = [
  { name: CruiserTanks.GallagherBrigandMkI },
  { name: CruiserTanks.GallagherHighwaymanMkIII },
  { name: CruiserTanks.GallagherThornfallMkVI },
  { name: CruiserTanks.GallagherOutlawMkII },
];
