/** Vehicle registry entries for `fieldWeapons` recipes. */
export enum FieldWeapons {
  DuncansCoin20mm = "Duncan's Coin 20mm",
  GA6Cestus = 'GA6 "Cestus"',
  Swallowtail = "Swallowtail 988/127-2",
  Sagittarii = 'G40 "Sagittarii"',
  WaspNest = "Rycker 4/3-F Wasp Nest",
  Koronides = '120-68 "Koronides" Field Gun',
  Wolfhound = "Balfour Wolfhound 40mm",
  CollinsCannon = "Collins Cannon 68mm",
  BatteringRam = "AA-2 Battering Ram",
  Falconer = "Balfour Falconer 250mm",
  Tisiphone = '30-250 "Tisiphone" Field Cannon',
  Alekto = '40-250 "Alekto" Heavy Cannon',
  Rampart = "Balfour Rampart 68mm",
  Smelter = '40-45 "Smelter" Heavy Field Gun',
  Stockade = "Balfour Stockade 75mm",
  StygianBolt = '945g "Stygian Bolt"',
}

/** Icon map entries for fieldWeapons vehicles. */
export const fieldWeaponsIcons: ReadonlyArray<readonly [string, string]> = [
  [FieldWeapons.DuncansCoin20mm, "FieldAT2WIcon"],
  [FieldWeapons.GA6Cestus, "FieldAT2CIcon"],
  [FieldWeapons.Swallowtail, "FieldMachineGunWar"],
  [FieldWeapons.Sagittarii, "FieldMachineGun"],
  [FieldWeapons.WaspNest, "FieldMultiWItemIcon"],
  [FieldWeapons.Koronides, "FieldArtilleryColVehicleIcon"],
  [FieldWeapons.Wolfhound, "FieldCannonWVehicleIcon"],
  [FieldWeapons.CollinsCannon, "FieldAntiTankWarVehicleIcon"],
  [FieldWeapons.BatteringRam, "FieldAntiTankColVehicleIcon"],
  [FieldWeapons.Falconer, "FieldMortarWIcon"],
  [FieldWeapons.Tisiphone, "FieldMortarCIcon"],
  [FieldWeapons.Alekto, "LargeFieldMortarCIcon"],
  [FieldWeapons.Rampart, "FieldCannonOffensiveWIcon"],
  [FieldWeapons.Smelter, "FieldATOffensiveCIcon"],
  [FieldWeapons.Stockade, "FieldCannonHeavyWIcon"],
  [FieldWeapons.StygianBolt, "FieldATHeavyCIcon"],
];

/** Stuff list entries for fieldWeapons vehicles. */
export const fieldWeaponsMaterials: { name: string }[] = [
  { name: FieldWeapons.DuncansCoin20mm },
  { name: FieldWeapons.GA6Cestus },
  { name: FieldWeapons.Swallowtail },
  { name: FieldWeapons.Sagittarii },
  { name: FieldWeapons.WaspNest },
  { name: FieldWeapons.Koronides },
  { name: FieldWeapons.Wolfhound },
  { name: FieldWeapons.CollinsCannon },
  { name: FieldWeapons.BatteringRam },
  { name: FieldWeapons.Falconer },
  { name: FieldWeapons.Tisiphone },
  { name: FieldWeapons.Alekto },
  { name: FieldWeapons.Rampart },
  { name: FieldWeapons.Smelter },
  { name: FieldWeapons.Stockade },
  { name: FieldWeapons.StygianBolt },
];
