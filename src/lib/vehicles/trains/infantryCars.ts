/** Vehicle registry entries for `trains/infantryCars` recipes. */
export enum InfantryCars {
  BMSHoldout = "BMS Holdout",
  AegisSteelbreakerK5a = "Aegis Steelbreaker K5a",
  OBrienWarsmithV215 = "O'Brien Warsmith v.215",
}

/** Icon map entries for trains/infantryCars vehicles. */
export const infantryCarsIcons: ReadonlyArray<readonly [string, string]> = [
  [InfantryCars.BMSHoldout, "InfantryCarVehicleIcon"],
  [InfantryCars.AegisSteelbreakerK5a, "CombatCarCVehicleIcon"],
  [InfantryCars.OBrienWarsmithV215, "CombatCarWVehicleIcon"],
];

/** Stuff list entries for trains/infantryCars vehicles. */
export const infantryCarsMaterials: { name: string }[] = [
  { name: InfantryCars.BMSHoldout },
  { name: InfantryCars.AegisSteelbreakerK5a },
  { name: InfantryCars.OBrienWarsmithV215 },
];
