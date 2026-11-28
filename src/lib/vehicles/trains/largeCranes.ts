/** Vehicle registry entries for `trains/largeCranes` recipes. */
export enum LargeCranes {
  BMSOverseerSkyHauler = "BMS - Overseer Sky-Hauler",
}

/** Icon map entries for trains/largeCranes vehicles. */
export const largeCranesIcons: ReadonlyArray<readonly [string, string]> = [
  [LargeCranes.BMSOverseerSkyHauler, "LargeCraneItemIcon"],
];

/** Stuff list entries for trains/largeCranes vehicles. */
export const largeCranesMaterials: { name: string }[] = [
  { name: LargeCranes.BMSOverseerSkyHauler },
];
