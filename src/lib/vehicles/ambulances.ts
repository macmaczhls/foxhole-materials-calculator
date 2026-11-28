/** Vehicle registry entries for `ambulances` recipes. */
export enum Ambulances {
  DunneResponder3e = "Dunne Responder 3e",
}

/** Icon map entries for ambulances vehicles. */
export const ambulancesIcons: ReadonlyArray<readonly [string, string]> = [
  [Ambulances.DunneResponder3e, "AmbulanceWar"],
];

/** Stuff list entries for ambulances vehicles. */
export const ambulancesMaterials: { name: string }[] = [
  { name: Ambulances.DunneResponder3e },
];
