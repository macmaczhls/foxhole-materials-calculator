/** Vehicle registry entries for `aircrafts/amphibiousScoutAircrafts` recipes. */
export enum AmphibiousScoutAircrafts {
  LuminaryMkIVHerald = "Luminary Mk. IV Herald",
  A51VentiDaedalus = 'A51 Venti "Daedalus"',
}

/** Icon map entries for aircrafts/amphibiousScoutAircrafts vehicles. */
export const amphibiousScoutAircraftsIcons: ReadonlyArray<
  readonly [string, string]
> = [
  [AmphibiousScoutAircrafts.LuminaryMkIVHerald, "AircraftScoutWIcon"],
  [AmphibiousScoutAircrafts.A51VentiDaedalus, "AircraftScoutCIcon"],
];

/** Stuff list entries for aircrafts/amphibiousScoutAircrafts vehicles. */
export const amphibiousScoutAircraftsMaterials: { name: string }[] = [
  { name: AmphibiousScoutAircrafts.LuminaryMkIVHerald },
  { name: AmphibiousScoutAircrafts.A51VentiDaedalus },
];
