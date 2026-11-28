/** Vehicle registry entries for `aircrafts/heavyBomberAircrafts` recipes. */
export enum HeavyBomberAircrafts {
  TulkaP4Welkinrive = "Tulka P4 Welkinrive",
  V1Tzykalia = "V-1 Tzykalia",
}

/** Icon map entries for aircrafts/heavyBomberAircrafts vehicles. */
export const heavyBomberAircraftsIcons: ReadonlyArray<
  readonly [string, string]
> = [
  [HeavyBomberAircrafts.TulkaP4Welkinrive, "AircraftBomberWIcon"],
  [HeavyBomberAircrafts.V1Tzykalia, "AircraftBomberCIcon"],
];

/** Stuff list entries for aircrafts/heavyBomberAircrafts vehicles. */
export const heavyBomberAircraftsMaterials: { name: string }[] = [
  { name: HeavyBomberAircrafts.TulkaP4Welkinrive },
  { name: HeavyBomberAircrafts.V1Tzykalia },
];
