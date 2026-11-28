/** Vehicle registry entries for `battleTanks` recipes. */
export enum BattleTanks {
  FloodMkI = "Flood Mk. I",
  FloodJuggernautMkVII = "Flood Juggernaut Mk. VII",
  FloodMkIXStain = "Flood Mk. IX Stain",
  Lance25Hasta = 'Lance-25 "Hasta"',
  Lance36 = "Lance-36",
  Lance46Sarissa = 'Lance-46 "Sarissa"',
}

/** Icon map entries for battleTanks vehicles. */
export const battleTanksIcons: ReadonlyArray<readonly [string, string]> = [
  [BattleTanks.FloodMkI, "BattleTankWar"],
  [BattleTanks.FloodJuggernautMkVII, "BattleTankWarDefensiveVehicleIcon"],
  [BattleTanks.FloodMkIXStain, "BattleTankHeavyArtilleryWIcon"],
  [BattleTanks.Lance25Hasta, "BattleTankATCIcon"],
  [BattleTanks.Lance36, "BattleTank"],
  [BattleTanks.Lance46Sarissa, "BattleTankHeavyArtilleryCIcon"],
];

/** Stuff list entries for battleTanks vehicles. */
export const battleTanksMaterials: { name: string }[] = [
  { name: BattleTanks.FloodMkI },
  { name: BattleTanks.FloodJuggernautMkVII },
  { name: BattleTanks.FloodMkIXStain },
  { name: BattleTanks.Lance25Hasta },
  { name: BattleTanks.Lance36 },
  { name: BattleTanks.Lance46Sarissa },
];
