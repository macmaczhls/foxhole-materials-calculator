/** Vehicle registry entries for `fieldWeapons` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { VehicleCategoryPack } from "./pack";
import { ProductionSites } from "../productionSites";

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

// ===== FIELD AT RIFLES AND MACHINE GUNS =====

// Duncan's Coin 20mm Field AT Rifle recipes
const duncansCoin20mmRecipes: IRecipe[] = [
  // Small Assembly Station (Motor Pool): 30 x Construction Materials + 20 x Assembly Materials II + 1 x Swallowtail 988/127-2 → 1 x Duncan's Coin 20mm
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 30 },
      { stuff: Materials.AssemblyMaterialsII, count: 20 },
      { stuff: FieldWeapons.Swallowtail, count: 1 },
    ],
    [{ stuff: FieldWeapons.DuncansCoin20mm, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// GA6 "Cestus" Field AT Rifle recipes
const ga6CestusRecipes: IRecipe[] = [
  // Small Assembly Station (Motor Pool): 30 x Construction Materials + 20 x Assembly Materials II + 1 x G40 "Sagittarii" → 1 x GA6 "Cestus"
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 30 },
      { stuff: Materials.AssemblyMaterialsII, count: 20 },
      { stuff: FieldWeapons.Sagittarii, count: 1 },
    ],
    [{ stuff: FieldWeapons.GA6Cestus, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Swallowtail 988/127-2 field machine gun recipes
const swallowtailRecipes: IRecipe[] = [
  // Garrison: 15 x Refined Materials → 1 x Swallowtail 988/127-2
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 15 }],
    [{ stuff: FieldWeapons.Swallowtail, count: 1 }]
  ),
  // Mass Production Factory: 120 x Refined Materials → 3 crates of 3 x Swallowtail (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 120 }],
    [{ stuff: FieldWeapons.Swallowtail, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 150 x Refined Materials → 4 crates of 3 x Swallowtail (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 150 }],
    [{ stuff: FieldWeapons.Swallowtail, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// G40 "Sagittarii" field machine gun recipes
const sagittariiRecipes: IRecipe[] = [
  // Garrison: 15 x Refined Materials → 1 x G40 "Sagittarii"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 15 }],
    [{ stuff: FieldWeapons.Sagittarii, count: 1 }]
  ),
  // Mass Production Factory: 120 x Refined Materials → 3 crates of 3 x Sagittarii (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 120 }],
    [{ stuff: FieldWeapons.Sagittarii, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 150 x Refined Materials → 4 crates of 3 x Sagittarii (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 150 }],
    [{ stuff: FieldWeapons.Sagittarii, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// ===== FIELD GUNS AND ARTILLERY =====

// Rycker 4/3-F Wasp Nest recipes (Bunker-building vehicle)
const waspNestRecipes: IRecipe[] = [
  // Field Bunker production: 20 x Processed Construction Materials + 15 x Assembly Materials II + 3 x Assembly Materials IV → 1 x Wasp Nest
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 20 },
      { stuff: Materials.AssemblyMaterialsII, count: 15 },
      { stuff: Materials.AssemblyMaterialsIV, count: 3 },
    ],
    [{ stuff: FieldWeapons.WaspNest, count: 1 }],
    { productionSite: ProductionSites.FieldBunker }
  ),
];

// 120-68 "Koronides" Field Gun recipes (Heavy Artillery)
const koronidesRecipes: IRecipe[] = [
  // Garage production: 50 x Refined Materials → 1 x Koronides Field Gun
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 50 }],
    [{ stuff: FieldWeapons.Koronides, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 360 x Refined Materials → 3 crates of 3 x Koronides Field Gun (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 360 }],
    [{ stuff: FieldWeapons.Koronides, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 450 x Refined Materials → 4 crates of 3 x Koronides Field Gun (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 450 }],
    [{ stuff: FieldWeapons.Koronides, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 525 x Refined Materials → 5 crates of 3 x Koronides Field Gun (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 525 }],
    [{ stuff: FieldWeapons.Koronides, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Balfour Wolfhound 40mm recipes (Anti-Tank)
const wolfhoundRecipes: IRecipe[] = [
  // Garage production: 20 x Refined Materials → 1 x Wolfhound 40mm
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 20 }],
    [{ stuff: FieldWeapons.Wolfhound, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 144 x Refined Materials → 3 crates of 3 x Wolfhound 40mm (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 144 }],
    [{ stuff: FieldWeapons.Wolfhound, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 180 x Refined Materials → 4 crates of 3 x Wolfhound 40mm (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 180 }],
    [{ stuff: FieldWeapons.Wolfhound, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 210 x Refined Materials → 5 crates of 3 x Wolfhound 40mm (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 210 }],
    [{ stuff: FieldWeapons.Wolfhound, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Collins Cannon 68mm recipes (Anti-Tank Field Gun)
const collinsCannonRecipes: IRecipe[] = [
  // Garage production: 20 x Refined Materials → 1 x Collins Cannon 68mm
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 20 }],
    [{ stuff: FieldWeapons.CollinsCannon, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 144 x Refined Materials → 3 crates of 3 x Collins Cannon 68mm (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 144 }],
    [{ stuff: FieldWeapons.CollinsCannon, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 180 x Refined Materials → 4 crates of 3 x Collins Cannon 68mm (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 180 }],
    [{ stuff: FieldWeapons.CollinsCannon, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 210 x Refined Materials → 5 crates of 3 x Collins Cannon 68mm (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 210 }],
    [{ stuff: FieldWeapons.CollinsCannon, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// AA-2 Battering Ram recipes (Siege Vehicle)
const batteringRamRecipes: IRecipe[] = [
  // Garage production: 20 x Refined Materials → 1 x AA-2 Battering Ram
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 20 }],
    [{ stuff: FieldWeapons.BatteringRam, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 144 x Refined Materials → 3 crates of 3 x AA-2 Battering Ram (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 144 }],
    [{ stuff: FieldWeapons.BatteringRam, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 180 x Refined Materials → 4 crates of 3 x AA-2 Battering Ram (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 180 }],
    [{ stuff: FieldWeapons.BatteringRam, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 210 x Refined Materials → 5 crates of 3 x AA-2 Battering Ram (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 210 }],
    [{ stuff: FieldWeapons.BatteringRam, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Balfour Falconer 250mm recipes (Heavy Artillery)
const falconerRecipes: IRecipe[] = [
  // Garage production: 35 x Refined Materials → 1 x Falconer 250mm
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 35 }],
    [{ stuff: FieldWeapons.Falconer, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 251 x Refined Materials → 3 crates of 3 x Falconer 250mm (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 251 }],
    [{ stuff: FieldWeapons.Falconer, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 314 x Refined Materials → 4 crates of 3 x Falconer 250mm (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 314 }],
    [{ stuff: FieldWeapons.Falconer, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 366 x Refined Materials → 5 crates of 3 x Falconer 250mm (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 366 }],
    [{ stuff: FieldWeapons.Falconer, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// 30-250 "Tisiphone" Field Cannon recipes (Field Artillery)
const tisiphoneRecipes: IRecipe[] = [
  // Garage production: 35 x Refined Materials → 1 x Tisiphone Field Cannon
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 35 }],
    [{ stuff: FieldWeapons.Tisiphone, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 251 x Refined Materials → 3 crates of 3 x Tisiphone Field Cannon (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 251 }],
    [{ stuff: FieldWeapons.Tisiphone, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 314 x Refined Materials → 4 crates of 3 x Tisiphone Field Cannon (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 314 }],
    [{ stuff: FieldWeapons.Tisiphone, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 366 x Refined Materials → 5 crates of 3 x Tisiphone Field Cannon (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 366 }],
    [{ stuff: FieldWeapons.Tisiphone, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// 40-250 "Alekto" Heavy Cannon vehicle recipes
const alektoRecipes: IRecipe[] = [
  // Single recipe as per wiki requirements
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 10 },
      { stuff: Materials.AssemblyMaterialsII, count: 20 },
      { stuff: Materials.AssemblyMaterialsIII, count: 15 },
      { stuff: Materials.RareAlloys, count: 1 },
      { stuff: FieldWeapons.Tisiphone, count: 1 },
    ],
    [{ stuff: FieldWeapons.Alekto, count: 1 }]
  ),
];

// Balfour Rampart 68mm recipes (Anti-Tank)
const rampartRecipes: IRecipe[] = [
  // Production: 5 x Processed Construction Materials + 5 x Assembly Materials IV + 1 x Collins Cannon 68mm → 1 x Rampart 68mm
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 5 },
      { stuff: Materials.AssemblyMaterialsIV, count: 5 },
      { stuff: FieldWeapons.CollinsCannon, count: 1 },
    ],
    [{ stuff: FieldWeapons.Rampart, count: 1 }]
  ),
];

// 40-45 "Smelter" Heavy Field Gun recipes (Heavy Artillery)
const smelterRecipes: IRecipe[] = [
  // Production: 5 x Processed Construction Materials + 5 x Assembly Materials IV + 1 x AA-2 Battering Ram → 1 x Smelter Heavy Field Gun
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 5 },
      { stuff: Materials.AssemblyMaterialsIV, count: 5 },
      { stuff: FieldWeapons.BatteringRam, count: 1 },
    ],
    [{ stuff: FieldWeapons.Smelter, count: 1 }]
  ),
];

// Balfour Stockade 75mm recipes (Field Gun)
const stockadeRecipes: IRecipe[] = [
  // Production: 15 x Steel Construction Materials + 20 x Assembly Materials II + 15 x Assembly Materials III + 1 x Wolfhound 40mm → 1 x Stockade 75mm
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 15 },
      { stuff: Materials.AssemblyMaterialsII, count: 20 },
      { stuff: Materials.AssemblyMaterialsIII, count: 15 },
      { stuff: FieldWeapons.Wolfhound, count: 1 },
    ],
    [{ stuff: FieldWeapons.Stockade, count: 1 }]
  ),
];

// 945g "Stygian Bolt" recipes (Heavy Weapon/Launcher)
const stygianBoltRecipes: IRecipe[] = [
  // Production: 15 x Steel Construction Materials + 20 x Assembly Materials II + 15 x Assembly Materials III + 1 x AA-2 Battering Ram → 1 x Stygian Bolt
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 15 },
      { stuff: Materials.AssemblyMaterialsII, count: 20 },
      { stuff: Materials.AssemblyMaterialsIII, count: 15 },
      { stuff: FieldWeapons.BatteringRam, count: 1 },
    ],
    [{ stuff: FieldWeapons.StygianBolt, count: 1 }]
  ),
];

export const fieldWeaponRecipes = new Map<string, IRecipe[]>([
  // Field AT Rifles and Machine Guns
  [FieldWeapons.DuncansCoin20mm, duncansCoin20mmRecipes],
  [FieldWeapons.GA6Cestus, ga6CestusRecipes],
  [FieldWeapons.Swallowtail, swallowtailRecipes],
  [FieldWeapons.Sagittarii, sagittariiRecipes],
  // Field Guns and Artillery
  [FieldWeapons.WaspNest, waspNestRecipes],
  [FieldWeapons.Koronides, koronidesRecipes],
  [FieldWeapons.Wolfhound, wolfhoundRecipes],
  [FieldWeapons.CollinsCannon, collinsCannonRecipes],
  [FieldWeapons.BatteringRam, batteringRamRecipes],
  [FieldWeapons.Falconer, falconerRecipes],
  [FieldWeapons.Tisiphone, tisiphoneRecipes],
  [FieldWeapons.Alekto, alektoRecipes],
  [FieldWeapons.Rampart, rampartRecipes],
  [FieldWeapons.Smelter, smelterRecipes],
  [FieldWeapons.Stockade, stockadeRecipes],
  [FieldWeapons.StygianBolt, stygianBoltRecipes],
]);

/** Wiki types owned by this category pack. */
export const fieldWeaponsWikiTypes = [
  "Field AT Rifle",
  "Field Machine Gun",
  "Field AT Gun",
  "Field Cannon",
  "Field Artillery",
  "Field Mortar",
  "Field Launcher",
  "Heavy Field Cannon",
  "Heavy Field Gun",
  "Large Field Gun",
  "Large Field Mortar",
] as const;

export const fieldWeaponsPack: VehicleCategoryPack = {
  id: "fieldWeapons",
  names: FieldWeapons,
  icons: fieldWeaponsIcons,
  recipes: fieldWeaponRecipes,
  wikiTypes: fieldWeaponsWikiTypes,
};
