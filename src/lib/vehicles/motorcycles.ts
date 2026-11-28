/** Vehicle registry entries for `motorcycles` recipes. */
export enum Motorcycles {
  O3MMCaster = '03MM "Caster"',
  O0MSStinger = '00MS "Stinger"',
  KivelaPowerWheel801 = "Kivela Power Wheel 80-1",
}

/** Icon map entries for motorcycles vehicles. */
export const motorcyclesIcons: ReadonlyArray<readonly [string, string]> = [
  [Motorcycles.O3MMCaster, "MotorcycleVehicleIcon"],
  [Motorcycles.O0MSStinger, "MotorcycleOffensiveVehicleIcon"],
  [Motorcycles.KivelaPowerWheel801, "MotorcycleWIcon"],
];

/** Stuff list entries for motorcycles vehicles. */
export const motorcyclesMaterials: { name: string }[] = [
  { name: Motorcycles.O3MMCaster },
  { name: Motorcycles.O0MSStinger },
  { name: Motorcycles.KivelaPowerWheel801 },
];
