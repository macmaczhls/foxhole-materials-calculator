/** Vehicle registry entries for `trailers` recipes. */
export enum Trailers {
  RoosterJunkwagon = "Rooster - Junkwagon",
  RoosterLamploader = "Rooster - Lamploader",
  RoosterTumblebox = "Rooster - Tumblebox",
}

/** Icon map entries for trailers vehicles. */
export const trailersIcons: ReadonlyArray<readonly [string, string]> = [
  [Trailers.RoosterJunkwagon, "ResourceTrailerIcon"],
  [Trailers.RoosterLamploader, "FuelTrailerIcon"],
  [Trailers.RoosterTumblebox, "MaterialTrailerIcon"],
];

/** Stuff list entries for trailers vehicles. */
export const trailersMaterials: { name: string }[] = [
  { name: Trailers.RoosterJunkwagon },
  { name: Trailers.RoosterLamploader },
  { name: Trailers.RoosterTumblebox },
];
