/** Vehicle registry entries for `aircrafts/fighterAircrafts` recipes. */
export enum FighterAircrafts {
  LuminaryMkIIHarbinger = "Luminary Mk. II Harbinger",
  DaimonAK5Harpy = 'Daimon aK-5 "Harpy"',
  Toxot902BlindSilver = 'Toxot-902 "Blind Silver"',
}

/** Icon map entries for aircrafts/fighterAircrafts vehicles. */
export const fighterAircraftsIcons: ReadonlyArray<readonly [string, string]> = [
  [FighterAircrafts.LuminaryMkIIHarbinger, "AircraftFighterWIcon"],
  [FighterAircrafts.DaimonAK5Harpy, "AircraftFighter2CIcon"],
  [FighterAircrafts.Toxot902BlindSilver, "AircraftFigtherCIcon"],
];

/** Stuff list entries for aircrafts/fighterAircrafts vehicles. */
export const fighterAircraftsMaterials: { name: string }[] = [
  { name: FighterAircrafts.LuminaryMkIIHarbinger },
  { name: FighterAircrafts.DaimonAK5Harpy },
  { name: FighterAircrafts.Toxot902BlindSilver },
];
