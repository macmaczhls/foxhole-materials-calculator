/** Vehicle registry entries for `aircrafts/amphibiousFighterAircrafts` recipes. */
export enum AmphibiousFighterAircrafts {
  TulkaI19WhiteRaven = "Tulka I1.9 White Raven",
}

/** Icon map entries for aircrafts/amphibiousFighterAircrafts vehicles. */
export const amphibiousFighterAircraftsIcons: ReadonlyArray<
  readonly [string, string]
> = [[AmphibiousFighterAircrafts.TulkaI19WhiteRaven, "AircraftWaterWIcon"]];

/** Stuff list entries for aircrafts/amphibiousFighterAircrafts vehicles. */
export const amphibiousFighterAircraftsMaterials: { name: string }[] = [
  { name: AmphibiousFighterAircrafts.TulkaI19WhiteRaven },
];
