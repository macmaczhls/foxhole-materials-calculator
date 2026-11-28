/** Vehicle registry entries for `tanks` recipes. */
export enum Tanks {
  KingSpireMkI = "King Spire Mk. I",
  KingJesterMkI1 = "King Jester - Mk. I-1",
  KingGallantMkII = "King Gallant Mk. II",
}

/** Icon map entries for tanks vehicles. */
export const tanksIcons: ReadonlyArray<readonly [string, string]> = [
  [Tanks.KingSpireMkI, "ScoutTankWIcon"],
  [Tanks.KingJesterMkI1, "ScoutTankMultiWIcon"],
  [Tanks.KingGallantMkII, "ScoutTankOffensiveWIcon"],
];

/** Stuff list entries for tanks vehicles. */
export const tanksMaterials: { name: string }[] = [
  { name: Tanks.KingSpireMkI },
  { name: Tanks.KingJesterMkI1 },
  { name: Tanks.KingGallantMkII },
];
