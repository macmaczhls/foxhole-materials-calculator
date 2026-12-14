/**
 * Wiki `structures.type` values without a dedicated local building pack.
 * Deferred slices (utilities, bunker mods, …) stay here until a pack claims
 * them via `wikiTypes` — then remove the entry from this map. Do not list
 * types already owned by a building pack (e.g. Player Manned Defense →
 * shippables, Passive Defense → defence).
 */
export const unmappedChapterMap: Record<string, string> = {
  Utility: "unmapped",
  Bridge: "unmapped",
  Storage: "unmapped",
  "Forward Base": "unmapped",
  "Home Base": "unmapped",
  Spawn: "unmapped",
  "Spawn & Storage": "unmapped",
  "Spawn and Storage": "unmapped",
  "Medical Base": "unmapped",
  "World Structure": "unmapped",
  "Resource Field": "unmapped",
  "Rocket Part": "unmapped",
  "Ship Part": "unmapped",
  "Large Structure Part": "unmapped",
  "Shippable Construction Equipment": "unmapped",
  "Deployed Charge": "unmapped",
  "Relic Stockpile": "unmapped",
  "Neutral structure": "unmapped",
  "Neutral structures": "unmapped",
  "Production Building": "unmapped",
  Defense: "unmapped",
  Defenses: "unmapped",
};
