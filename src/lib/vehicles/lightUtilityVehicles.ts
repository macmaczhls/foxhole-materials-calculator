/** Vehicle registry entries for `lightUtilityVehicles` recipes. */
export enum LightUtilityVehicles {
  UV05aArgonaut = 'UV-05a "Argonaut"',
  UV24Icarus = 'UV-24 "Icarus"',
  UV5cOdyssey = 'UV-5c "Odyssey"',
  Drummond100a = "Drummond 100a",
  DrummondLoscann55c = "Drummond Loscann 55c",
  DrummondSpitfire100d = "Drummond Spitfire 100d",
}

/** Icon map entries for lightUtilityVehicles vehicles. */
export const lightUtilityVehiclesIcons: ReadonlyArray<
  readonly [string, string]
> = [
  [LightUtilityVehicles.UV05aArgonaut, "ScoutVehicleMobilityVehicleIcon"],
  [LightUtilityVehicles.UV24Icarus, "ScoutVehicleOffensiveVehicleIcon"],
  [LightUtilityVehicles.UV5cOdyssey, "ScoutVehicleUtilityCVehicleIcon"],
  [LightUtilityVehicles.Drummond100a, "ScoutVehicleWarVehicleIcon"],
  [
    LightUtilityVehicles.DrummondLoscann55c,
    "ScoutVehicleAmphibiousWarVehicleIcon",
  ],
  [
    LightUtilityVehicles.DrummondSpitfire100d,
    "ScoutVehicleOffensiveWarVehicleIcon",
  ],
];

/** Stuff list entries for lightUtilityVehicles vehicles. */
export const lightUtilityVehiclesMaterials: { name: string }[] = [
  { name: LightUtilityVehicles.UV05aArgonaut },
  { name: LightUtilityVehicles.UV24Icarus },
  { name: LightUtilityVehicles.UV5cOdyssey },
  { name: LightUtilityVehicles.Drummond100a },
  { name: LightUtilityVehicles.DrummondLoscann55c },
  { name: LightUtilityVehicles.DrummondSpitfire100d },
];
