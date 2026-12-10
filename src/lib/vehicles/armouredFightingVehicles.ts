/** Vehicle registry entries for `armouredFightingVehicles` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { VehicleCategoryPack } from "./pack";
import { ProductionSites } from "../productionSites";

export enum ArmouredFightingVehicles {
  Xiphos = 'T3 "Xiphos"',
  Percutio = 'T5 "Percutio"',
  Gemini = 'T8 "Gemini"',
  OBrienGravekeeper = "O'Brien v.113 Gravekeeper",
  OBrienHighlander = "O'Brien v.121 Highlander",
  OBrienFreeman = "O'Brien v.101 Freeman",
  OBrienV110 = "O'Brien v.110",
  OBrienWildJack = "O'Brien V.130 Wild Jack",
  OBrienKnave = "O'Brien V.190 Knave",
  OBrienSquire = "O'Brien V.200 Squire",
  Acheron = 'AB-8 "Acheron"',
  Doru = 'AB-11 "Doru"',
  MulloyLPC = "Mulloy LPC",
  Actaeon = 'T12 "Actaeon" Tankette',
  Vesta = 'T14 "Vesta" Tankette',
  Ixion = 'T20 "Ixion" Tankette',
  Deioneus = 'T13 "Deioneus" Rocket Battery',
  Javelin = 'HH-a "Javelin"',
  Hoplite = 'HH-b "Hoplite"',
  Peltast = 'HH-d "Peltast"',
  NiskaMkI = "Niska Mk. I Gun Motor Carriage",
  NiskaMkII = "Niska Mk. II Blinder",
  NiskaMkIII = "Niska Mk. III Scar Twin",
  NiskaRyckerMkIX = "Niska-Rycker Mk. IX Skycaller",
}

/** Icon map entries for armouredFightingVehicles vehicles. */
export const armouredFightingVehiclesIcons: ReadonlyArray<
  readonly [string, string]
> = [
  [ArmouredFightingVehicles.Xiphos, "ArmoredCarVehicleIcon"],
  [ArmouredFightingVehicles.Percutio, "ArmoredCarOffensiveCVehicleIcon"],
  [ArmouredFightingVehicles.Gemini, "ArmoredCarTwinCItemIcon"],
  [ArmouredFightingVehicles.OBrienGravekeeper, "ArmoredCarATWVehicleIcon"],
  [
    ArmouredFightingVehicles.OBrienHighlander,
    "ArmoredCarMobilityWarVehicleIcon",
  ],
  [ArmouredFightingVehicles.OBrienFreeman, "ArmoredCarOffensiveWVehicleIcon"],
  [ArmouredFightingVehicles.OBrienV110, "ArmoredCarWarVehicleIcon"],
  [ArmouredFightingVehicles.OBrienWildJack, "ArmoredCarWarVehicleIcon"],
  [ArmouredFightingVehicles.OBrienKnave, "ArmoredCarTwinWIcon"],
  [ArmouredFightingVehicles.OBrienSquire, "ArmoredCarWarVehicleIcon"],
  [ArmouredFightingVehicles.Acheron, "LandingCraftVehicleIcon"],
  [ArmouredFightingVehicles.Doru, "LandingCraftOffensiveVehicleIcon"],
  [ArmouredFightingVehicles.MulloyLPC, "LandingCraftWarVehicleIcon"],
  [ArmouredFightingVehicles.Actaeon, "TanketteCVehicleIcon"],
  [ArmouredFightingVehicles.Vesta, "TanketteFlameCIcon"],
  [ArmouredFightingVehicles.Ixion, "TanketteOffensiveCVehicleIcon"],
  [ArmouredFightingVehicles.Deioneus, "TanketteMultiCIcon"],
  [ArmouredFightingVehicles.Javelin, "HalfTrackColVehicleIcon"],
  [ArmouredFightingVehicles.Hoplite, "HalfTrackColHeavyArmorVehicleIcon"],
  [ArmouredFightingVehicles.Peltast, "HalfTrackArtilleryCIcon"],
  [ArmouredFightingVehicles.NiskaMkI, "HalfTrackWarVehicleIcon"],
  [ArmouredFightingVehicles.NiskaMkII, "HalfTrackOffensiveWarVehicleIcon"],
  [ArmouredFightingVehicles.NiskaMkIII, "HalftrackTwinW"],
  [ArmouredFightingVehicles.NiskaRyckerMkIX, "HalftrackMultiWIcon"],
];

// ===== ARMORED CARS =====

// T3 "Xiphos" vehicle recipes
const xiphosRecipes: IRecipe[] = [
  // Garage production: 25 x Refined Materials → 1 x T3 "Xiphos"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 25 }],
    [{ stuff: ArmouredFightingVehicles.Xiphos, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 179 x Refined Materials → 3 crates of 3 x T3 "Xiphos" (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 179 }],
    [{ stuff: ArmouredFightingVehicles.Xiphos, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 224 x Refined Materials → 4 crates of 3 x T3 "Xiphos" (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 224 }],
    [{ stuff: ArmouredFightingVehicles.Xiphos, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 261 x Refined Materials → 5 crates of 3 x T3 "Xiphos" (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 261 }],
    [{ stuff: ArmouredFightingVehicles.Xiphos, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// T5 "Percutio" vehicle recipes (Armored Car upgrade)
const percutioRecipes: IRecipe[] = [
  // Upgrade recipe: 10 x Construction Materials + 10 x Assembly Materials I + 1 x T3 "Xiphos" → 1 x T5 "Percutio"
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 10 },
      { stuff: Materials.AssemblyMaterialsI, count: 10 },
      { stuff: ArmouredFightingVehicles.Xiphos, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.Percutio, count: 1 }]
  ),
];

// T8 "Gemini" vehicle recipes (Armored Car upgrade)
const geminiRecipes: IRecipe[] = [
  // Upgrade recipe: 10 x Construction Materials + 10 x Assembly Materials I + 1 x T3 "Xiphos" → 1 x T8 "Gemini"
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 10 },
      { stuff: Materials.AssemblyMaterialsI, count: 10 },
      { stuff: ArmouredFightingVehicles.Xiphos, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.Gemini, count: 1 }]
  ),
];

// O'Brien v.113 Gravekeeper vehicle recipes (Armored Car upgrade)
const oBrienGravekeeperRecipes: IRecipe[] = [
  // Upgrade recipe: 10 x Processed Construction Materials + 10 x Assembly Materials I + 1 x O'Brien V.110 → 1 x O'Brien v.113 Gravekeeper
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 10 },
      { stuff: Materials.AssemblyMaterialsI, count: 10 },
      { stuff: ArmouredFightingVehicles.OBrienV110, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.OBrienGravekeeper, count: 1 }]
  ),
];

// O'Brien v.121 Highlander vehicle recipes (Armored Car upgrade)
const oBrienHighlanderRecipes: IRecipe[] = [
  // Upgrade recipe: 5 x Processed Construction Materials + 5 x Assembly Materials I + 1 x O'Brien V.190 Knave → 1 x O'Brien v.121 Highlander
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 5 },
      { stuff: Materials.AssemblyMaterialsI, count: 5 },
      { stuff: ArmouredFightingVehicles.OBrienKnave, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.OBrienHighlander, count: 1 }]
  ),
];

// O'Brien v.101 Freeman vehicle recipes (Armored Car upgrade)
const oBrienFreemanRecipes: IRecipe[] = [
  // Upgrade recipe: 15 x Construction Materials + 15 x Assembly Materials I + 1 x O'Brien V.190 Knave → 1 x O'Brien v.101 Freeman
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 15 },
      { stuff: Materials.AssemblyMaterialsI, count: 15 },
      { stuff: ArmouredFightingVehicles.OBrienKnave, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.OBrienFreeman, count: 1 }]
  ),
];

// O'Brien v.110 vehicle recipes (Base Armored Car)
const oBrienV110Recipes: IRecipe[] = [
  // Recipe 1: 25 x Refined Materials → 1 x O'Brien v.110
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 25 }],
    [{ stuff: ArmouredFightingVehicles.OBrienV110, count: 1 }]
  ),
  // Recipe 2: 179 x Refined Materials → 9 x O'Brien v.110
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 179 }],
    [{ stuff: ArmouredFightingVehicles.OBrienV110, count: 9 }]
  ),
  // Recipe 3: 224 x Refined Materials → 12 x O'Brien v.110
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 224 }],
    [{ stuff: ArmouredFightingVehicles.OBrienV110, count: 12 }]
  ),
  // Recipe 4: 261 x Refined Materials → 15 x O'Brien v.110
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 261 }],
    [{ stuff: ArmouredFightingVehicles.OBrienV110, count: 15 }]
  ),
];

// O'Brien V.130 Wild Jack vehicle recipes (Base Armored Car)
const oBrienWildJackRecipes: IRecipe[] = [
  // Recipe: 10 x Processed Construction Materials + 10 x Assembly Materials I → 1 x O'Brien V.130 Wild Jack
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 10 },
      { stuff: Materials.AssemblyMaterialsI, count: 10 },
    ],
    [{ stuff: ArmouredFightingVehicles.OBrienWildJack, count: 1 }]
  ),
];

// O'Brien V.190 Knave vehicle recipes (Base Armored Car)
const oBrienKnaveRecipes: IRecipe[] = [
  // Recipe 1: 40 x Refined Materials → 1 x O'Brien V.190 Knave
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 40 }],
    [{ stuff: ArmouredFightingVehicles.OBrienKnave, count: 1 }]
  ),
  // Recipe 2: 288 x Refined Materials → 9 x O'Brien V.190 Knave
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 288 }],
    [{ stuff: ArmouredFightingVehicles.OBrienKnave, count: 9 }]
  ),
  // Recipe 3: 360 x Refined Materials → 12 x O'Brien V.190 Knave
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 360 }],
    [{ stuff: ArmouredFightingVehicles.OBrienKnave, count: 12 }]
  ),
  // Recipe 4: 420 x Refined Materials → 15 x O'Brien V.190 Knave
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 420 }],
    [{ stuff: ArmouredFightingVehicles.OBrienKnave, count: 15 }]
  ),
];

// O'Brien V.200 Squire vehicle recipes (Advanced Armored Car upgrade)
const oBrienSquireRecipes: IRecipe[] = [
  // Complex upgrade recipe: 35 x Processed Construction Materials + 10 x Assembly Materials I + 8 x Assembly Materials III + 1 x O'Brien V.190 Knave → 1 x O'Brien V.200 Squire
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 35 },
      { stuff: Materials.AssemblyMaterialsI, count: 10 },
      { stuff: Materials.AssemblyMaterialsIII, count: 8 },
      { stuff: ArmouredFightingVehicles.OBrienKnave, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.OBrienSquire, count: 1 }]
  ),
];

// ===== LANDING APCS =====

// AB-8 "Acheron" Landing APC recipes
const acheronRecipes: IRecipe[] = [
  // Garage production: 20 x Refined Materials → 1 x AB-8 "Acheron"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 20 }],
    [{ stuff: ArmouredFightingVehicles.Acheron, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 144 x Refined Materials → 3 crates of 3 x AB-8 "Acheron" (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 144 }],
    [{ stuff: ArmouredFightingVehicles.Acheron, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 180 x Refined Materials → 4 crates of 3 x AB-8 "Acheron" (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 180 }],
    [{ stuff: ArmouredFightingVehicles.Acheron, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 210 x Refined Materials → 5 crates of 3 x AB-8 "Acheron" (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 210 }],
    [{ stuff: ArmouredFightingVehicles.Acheron, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// AB-11 "Doru" Landing APC recipes
const doruRecipes: IRecipe[] = [
  // Garage production: 5 x Processed Construction Materials + 3 x Assembly Materials III → 1 x AB-11 "Doru"
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 5 },
      { stuff: Materials.AssemblyMaterialsIII, count: 3 },
      { stuff: ArmouredFightingVehicles.Acheron, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.Doru, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
];

// Mulloy LPC Landing APC recipes
const mulloyLPCRecipes: IRecipe[] = [
  // Garage production: 20 x Refined Materials → 1 x Mulloy LPC
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 20 }],
    [{ stuff: ArmouredFightingVehicles.MulloyLPC, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 144 x Refined Materials → 3 crates of 3 x Mulloy LPC (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 144 }],
    [{ stuff: ArmouredFightingVehicles.MulloyLPC, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 180 x Refined Materials → 4 crates of 3 x Mulloy LPC (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 180 }],
    [{ stuff: ArmouredFightingVehicles.MulloyLPC, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 210 x Refined Materials → 5 crates of 3 x Mulloy LPC (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 210 }],
    [{ stuff: ArmouredFightingVehicles.MulloyLPC, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// ===== TANKETTES =====

// T12 "Actaeon" Tankette recipes
const actaeonRecipes: IRecipe[] = [
  // Garage production: 35 x Refined Materials → 1 x T12 "Actaeon" Tankette
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 35 }],
    [{ stuff: ArmouredFightingVehicles.Actaeon, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 251 x Refined Materials → 3 crates of 3 x T12 "Actaeon" Tankette (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 251 }],
    [{ stuff: ArmouredFightingVehicles.Actaeon, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 314 x Refined Materials → 4 crates of 3 x T12 "Actaeon" Tankette (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 314 }],
    [{ stuff: ArmouredFightingVehicles.Actaeon, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 366 x Refined Materials → 5 crates of 3 x T12 "Actaeon" Tankette (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 366 }],
    [{ stuff: ArmouredFightingVehicles.Actaeon, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// T14 "Vesta" Tankette recipes
const vestaRecipes: IRecipe[] = [
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 10 },
      { stuff: Materials.AssemblyMaterialsI, count: 15 },
      { stuff: ArmouredFightingVehicles.Actaeon, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.Vesta, count: 1 }]
  ),
];

// T20 "Ixion" Tankette recipes
const ixionRecipes: IRecipe[] = [
  createRecipe(
    [
      { stuff: Materials.ConcreteMaterials, count: 10 },
      { stuff: Materials.AssemblyMaterialsI, count: 15 },
      { stuff: ArmouredFightingVehicles.Actaeon, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.Ixion, count: 1 }]
  ),
];

// T13 "Deioneus" Rocket Battery recipes
const deioneusRecipes: IRecipe[] = [
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 20 },
      { stuff: Materials.AssemblyMaterialsI, count: 15 },
      { stuff: Materials.AssemblyMaterialsIII, count: 3 },
      { stuff: ArmouredFightingVehicles.Actaeon, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.Deioneus, count: 1 }]
  ),
  // Mass Production Factory: 198 x Refined Materials → 3 crates of 3 x T13 "Deioneus" Rocket Battery (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 198 }],
    [{ stuff: ArmouredFightingVehicles.Deioneus, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 247 x Refined Materials → 4 crates of 3 x T13 "Deioneus" Rocket Battery (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 247 }],
    [{ stuff: ArmouredFightingVehicles.Deioneus, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 286 x Refined Materials → 5 crates of 3 x T13 "Deioneus" Rocket Battery (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 286 }],
    [{ stuff: ArmouredFightingVehicles.Deioneus, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// ===== HALF-TRACKS =====

// HH-a "Javelin" half-truck recipes (based on wiki feedback)
const javelinRecipes: IRecipe[] = [
  // Garage production: 55 x Refined Materials → 1 x HH-a "Javelin"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 55 }],
    [{ stuff: ArmouredFightingVehicles.Javelin, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 395 x Refined Materials → 3 crates of 3 x HH-a "Javelin" (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 395 }],
    [{ stuff: ArmouredFightingVehicles.Javelin, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 494 x Refined Materials → 4 crates of 3 x HH-a "Javelin" (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 494 }],
    [{ stuff: ArmouredFightingVehicles.Javelin, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 576 x Refined Materials → 5 crates of 3 x HH-a "Javelin" (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 576 }],
    [{ stuff: ArmouredFightingVehicles.Javelin, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// HH-b "Hoplite" half-truck recipes (based on wiki feedback)
const hopliteRecipes: IRecipe[] = [
  // Only one recipe as per wiki: requires Javelin + materials
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 3 },
      { stuff: Materials.AssemblyMaterialsIV, count: 3 },
      { stuff: ArmouredFightingVehicles.Javelin, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.Hoplite, count: 1 }]
  ),
];

// HH-d "Peltast" half-truck recipes (based on wiki feedback)
const peltastRecipes: IRecipe[] = [
  // Only one recipe as per wiki: requires Javelin + materials
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 5 },
      { stuff: Materials.AssemblyMaterialsII, count: 5 },
      { stuff: Materials.AssemblyMaterialsIV, count: 3 },
      { stuff: ArmouredFightingVehicles.Javelin, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.Peltast, count: 1 }]
  ),
];

// Niska Mk. I Gun Motor Carriage recipes (based on wiki feedback)
const niskaMkIRecipes: IRecipe[] = [
  // Garage production: 60 x Refined Materials → 1 x Niska Mk. I Gun Motor Carriage
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 60 }],
    [{ stuff: ArmouredFightingVehicles.NiskaMkI, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 432 x Refined Materials → 3 crates of 3 x Niska Mk. I Gun Motor Carriage (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 432 }],
    [{ stuff: ArmouredFightingVehicles.NiskaMkI, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 540 x Refined Materials → 4 crates of 3 x Niska Mk. I Gun Motor Carriage (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 540 }],
    [{ stuff: ArmouredFightingVehicles.NiskaMkI, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 630 x Refined Materials → 5 crates of 3 x Niska Mk. I Gun Motor Carriage (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 630 }],
    [{ stuff: ArmouredFightingVehicles.NiskaMkI, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Niska Mk. II Blinder recipes (based on wiki feedback)
const niskaMkIIRecipes: IRecipe[] = [
  // Only one recipe as per wiki: requires Niska Mk. I + materials
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 5 },
      { stuff: Materials.AssemblyMaterialsII, count: 10 },
      { stuff: Materials.AssemblyMaterialsIV, count: 3 },
      { stuff: ArmouredFightingVehicles.NiskaMkI, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.NiskaMkII, count: 1 }]
  ),
];

// Niska Mk. III Scar Twin recipes (based on wiki feedback)
const niskaMkIIIRecipes: IRecipe[] = [
  // Only one recipe as per wiki: requires Niska Mk. I + materials
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 5 },
      { stuff: Materials.AssemblyMaterialsIV, count: 5 },
      { stuff: ArmouredFightingVehicles.NiskaMkI, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.NiskaMkIII, count: 1 }]
  ),
];

// Niska-Rycker Mk. IX Skycaller recipes (based on wiki feedback)
const niskaRyckerMkIXRecipes: IRecipe[] = [
  // Only one recipe as per wiki: requires Niska Mk. I + materials
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 10 },
      { stuff: Materials.AssemblyMaterialsI, count: 10 },
      { stuff: Materials.AssemblyMaterialsIII, count: 8 },
      { stuff: ArmouredFightingVehicles.NiskaMkI, count: 1 },
    ],
    [{ stuff: ArmouredFightingVehicles.NiskaRyckerMkIX, count: 1 }]
  ),
];

export const armouredFightingVehicleRecipes = new Map<string, IRecipe[]>([
  // Armored Cars
  [ArmouredFightingVehicles.Xiphos, xiphosRecipes],
  [ArmouredFightingVehicles.Percutio, percutioRecipes],
  [ArmouredFightingVehicles.Gemini, geminiRecipes],
  [ArmouredFightingVehicles.OBrienGravekeeper, oBrienGravekeeperRecipes],
  [ArmouredFightingVehicles.OBrienHighlander, oBrienHighlanderRecipes],
  [ArmouredFightingVehicles.OBrienFreeman, oBrienFreemanRecipes],
  [ArmouredFightingVehicles.OBrienV110, oBrienV110Recipes],
  [ArmouredFightingVehicles.OBrienWildJack, oBrienWildJackRecipes],
  [ArmouredFightingVehicles.OBrienKnave, oBrienKnaveRecipes],
  [ArmouredFightingVehicles.OBrienSquire, oBrienSquireRecipes],
  // Landing APCs
  [ArmouredFightingVehicles.Acheron, acheronRecipes],
  [ArmouredFightingVehicles.Doru, doruRecipes],
  [ArmouredFightingVehicles.MulloyLPC, mulloyLPCRecipes],
  // Tankettes
  [ArmouredFightingVehicles.Actaeon, actaeonRecipes],
  [ArmouredFightingVehicles.Vesta, vestaRecipes],
  [ArmouredFightingVehicles.Ixion, ixionRecipes],
  [ArmouredFightingVehicles.Deioneus, deioneusRecipes],
  // Half-Tracks
  [ArmouredFightingVehicles.Javelin, javelinRecipes],
  [ArmouredFightingVehicles.Hoplite, hopliteRecipes],
  [ArmouredFightingVehicles.Peltast, peltastRecipes],
  [ArmouredFightingVehicles.NiskaMkI, niskaMkIRecipes],
  [ArmouredFightingVehicles.NiskaMkII, niskaMkIIRecipes],
  [ArmouredFightingVehicles.NiskaMkIII, niskaMkIIIRecipes],
  [ArmouredFightingVehicles.NiskaRyckerMkIX, niskaRyckerMkIXRecipes],
]);

/** Wiki types owned by this category pack. */
export const armouredFightingVehiclesWikiTypes = [
  "Armoured Car",
  "Tankette",
  "Landing APC",
  "Half-Track",
  "Relic Armoured Car",
] as const;

export const armouredFightingVehiclesPack: VehicleCategoryPack = {
  id: "armouredFightingVehicles",
  names: ArmouredFightingVehicles,
  icons: armouredFightingVehiclesIcons,
  recipes: armouredFightingVehicleRecipes,
  wikiTypes: armouredFightingVehiclesWikiTypes,
};
