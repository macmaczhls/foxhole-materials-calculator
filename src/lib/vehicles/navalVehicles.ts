/** Vehicle registry entries for `navalVehicles` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { VehicleCategoryPack } from "./pack";
import { ProductionSites } from "../productionSites";

export enum NavalVehicles {
  BMSLonghook = "BMS - Longhook",
  BMSAquatipper = "BMS - Aquatipper",
  BMSIronship = "BMS - Ironship",
  InterceptorPA12 = "Interceptor PA-12",
  MacConmaraShorerunner = "MacConmara Shorerunner",
  RonanGunship74b1 = "74b-1 Ronan Gunship",
  TypeCCharon = 'Type C - "Charon"',
  BMSWhiteWhale = "BMS - White Whale",
  DasKrokodilByVAC = "Das Krokodil by VAC",
  BellweatherByVAC = "Bellweather by VAC",
  Titan = "Titan",
  TypeBLucian = 'Type B - "Lucian"',
  Callahan = "Callahan",
  Strider = "Strider",
  K81eSombre = 'K-81e "Sombre"',
  RinnspeirOrnitierClassGunship = "Rinnspeir Ornitier-Class Gunship",
  BMSGrouper = "BMS - Grouper",
  RonanBlackguard81ff = "81f-f Ronan Blackguard",
  Blacksteele = "Blacksteele",
  BMSBowhead = "BMS - Bowhead",
  BMSBluefin = "BMS - Bluefin",
  Nakki = "Nakki",
  TummlerByVAC = "Tümmler by VAC",
  Conqueror = "Conqueror",
  ACbTrident = 'AC-b "Trident"',
  Mercy = "Mercy",
  Poseidon = "Poseidon",
  RonanFathomer68A4 = "68A-4 Ronan Fathomer",
  TypeFAbyssTrawler = 'Type F - "Abyss Trawler"',
  AFePalaemon = 'AF-e "Palaemon"',
  Hodari = "Hodari",
  RinnspeirReefwardPatrolBoat = "Rinnspeir Reefward Patrol Boat",
}

/** Icon map entries for navalVehicles vehicles. */
export const navalVehiclesIcons: ReadonlyArray<readonly [string, string]> = [
  [NavalVehicles.BMSLonghook, "LargeShipBaseShipIcon"],
  [NavalVehicles.BMSAquatipper, "BargeVehicleIcon"],
  [NavalVehicles.BMSIronship, "Freighter02ItemIcon"],
  [NavalVehicles.InterceptorPA12, "LandingShipCIcon"],
  [NavalVehicles.MacConmaraShorerunner, "LandingShipWIcon"],
  [NavalVehicles.RonanGunship74b1, "GunboatWIcon"],
  [NavalVehicles.TypeCCharon, "GunBoatVehicleIcon"],
  [NavalVehicles.BMSWhiteWhale, "Cargoship"],
  [NavalVehicles.DasKrokodilByVAC, "LightFreighterVehicleIcon"],
  [NavalVehicles.BellweatherByVAC, "MineboatIcon"],
  [NavalVehicles.Titan, "LargeShipBattleshipCIcon"],
  [NavalVehicles.TypeBLucian, "GunBoat2CVehicleIcon"],
  [NavalVehicles.Callahan, "LargeShipBattleshipWIcon"],
  [NavalVehicles.Strider, "MediumBoatCIcon"],
  [NavalVehicles.K81eSombre, "LightBoatInfantryCIcon"],
  [NavalVehicles.RinnspeirOrnitierClassGunship, "MediumBoatWVehicleIcon"],
  [NavalVehicles.BMSGrouper, "Motorboat"],
  [NavalVehicles.RonanBlackguard81ff, "Gunboat2WIcon"],
  [NavalVehicles.Blacksteele, "LargeShipDestroyerWIcon"],
  [NavalVehicles.BMSBowhead, "LargeShipResourceIcon"],
  [NavalVehicles.BMSBluefin, "LargeShipStorageShipIcon"],
  [NavalVehicles.Nakki, "LargeShipSubmarineWIcon"],
  [NavalVehicles.TummlerByVAC, "LargeShipLiquidShipIcon"],
  [NavalVehicles.Conqueror, "LargeShipDestroyerCIcon"],
  [NavalVehicles.ACbTrident, "LargeShipSubmarineCIcon"],
  [NavalVehicles.Mercy, "LargeShipBattleshipAircraftWIcon"],
  [NavalVehicles.Poseidon, "LargeshipAircraftCIcon"],
  [NavalVehicles.RonanFathomer68A4, "LightBoatInfantryWVehicleIcon"],
  [NavalVehicles.TypeFAbyssTrawler, "LightBoatSonarCIcon"],
  [NavalVehicles.AFePalaemon, "SubmarineLightCItemIcon"],
  [NavalVehicles.Hodari, "SubmarineLightWItemIcon"],
  [NavalVehicles.RinnspeirReefwardPatrolBoat, "LightBoatSonarWIcon"],
];

// ===== NAVAL MATERIALS =====

// Naval Hull Segments recipes
const navalHullSegmentsRecipes: IRecipe[] = [
  // Small Assembly Station (Naval Works): 60 x Processed Construction Materials + 2 x Assembly Materials I + 2 x Assembly Materials II + 10 x Assembly Materials IV + 4 x Rare Alloys + 4 x Thermal Shielding → 1 x Naval Hull Segments
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 60 },
      { stuff: Materials.AssemblyMaterialsI, count: 2 },
      { stuff: Materials.AssemblyMaterialsII, count: 2 },
      { stuff: Materials.AssemblyMaterialsIV, count: 10 },
      { stuff: Materials.RareAlloys, count: 4 },
      { stuff: Materials.ThermalShielding, count: 4 },
    ],
    [{ stuff: Materials.NavalHullSegments, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Naval Shell Plating recipes
const navalShellPlatingRecipes: IRecipe[] = [
  // Small Assembly Station (Naval Works): 2 x Construction Materials + 1 x Thermal Shielding → 1 x Naval Shell Plating
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 2 },
      { stuff: Materials.ThermalShielding, count: 1 },
    ],
    [{ stuff: Materials.NavalShellPlating, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Naval Turbine Components recipes
const navalTurbineComponentsRecipes: IRecipe[] = [
  // Small Assembly Station (Naval Works): 20 x Assembly Materials V + 20 x Rare Alloys → 1 x Naval Turbine Components
  createRecipe(
    [
      { stuff: Materials.AssemblyMaterialsV, count: 20 },
      { stuff: Materials.RareAlloys, count: 20 },
    ],
    [{ stuff: Materials.NavalTurbineComponents, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// ===== NAVAL VEHICLES =====

// BMS - Longhook (Base Ship) recipes
const bmsLonghookRecipes: IRecipe[] = [
  // Dry Dock production: 8 x Naval Hull Segments + 15 x Naval Shell Plating → 1 x BMS - Longhook
  createRecipe(
    [
      { stuff: Materials.NavalHullSegments, count: 8 },
      { stuff: Materials.NavalShellPlating, count: 15 },
    ],
    [{ stuff: NavalVehicles.BMSLonghook, count: 1 }],
    { productionSite: ProductionSites.DryDock, powerMw: 10 }
  ),
];

// BMS - Aquatipper (Barge) recipes
const bmsAquatipperRecipes: IRecipe[] = [
  // Shipyard production: 150 x Basic Materials → 1 x BMS - Aquatipper
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 150 }],
    [{ stuff: NavalVehicles.BMSAquatipper, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 1080 x Basic Materials → 3 crates of 3 x BMS - Aquatipper (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1080 }],
    [{ stuff: NavalVehicles.BMSAquatipper, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1350 x Basic Materials → 4 crates of 3 x BMS - Aquatipper (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1350 }],
    [{ stuff: NavalVehicles.BMSAquatipper, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1575 x Basic Materials → 5 crates of 3 x BMS - Aquatipper (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1575 }],
    [{ stuff: NavalVehicles.BMSAquatipper, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// BMS - Ironship (Freighter) recipes
const bmsIronshipRecipes: IRecipe[] = [
  // Shipyard production: 500 x Basic Materials → 1 x BMS - Ironship
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 500 }],
    [{ stuff: NavalVehicles.BMSIronship, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 3600 x Basic Materials → 3 crates of 3 x BMS - Ironship (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 3600 }],
    [{ stuff: NavalVehicles.BMSIronship, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 4500 x Basic Materials → 4 crates of 3 x BMS - Ironship (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 4500 }],
    [{ stuff: NavalVehicles.BMSIronship, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 5250 x Basic Materials → 5 crates of 3 x BMS - Ironship (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 5250 }],
    [{ stuff: NavalVehicles.BMSIronship, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Interceptor PA-12 (Landing Ship) recipes
const interceptorPA12Recipes: IRecipe[] = [
  // BMS - Longhook production: 10 x Basic Materials → 1 x Interceptor PA-12
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 10 }],
    [{ stuff: NavalVehicles.InterceptorPA12, count: 1 }]
  ),
];

// MacConmara Shorerunner (Landing Ship) recipes
const macConmaraShorerunnerRecipes: IRecipe[] = [
  // Base Ship production: 10 x Basic Materials → 1 x MacConmara Shorerunner
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 10 }],
    [{ stuff: NavalVehicles.MacConmaraShorerunner, count: 1 }]
  ),
];

// 74b-1 Ronan Gunship (Gunboat) recipes
const ronanGunship74b1Recipes: IRecipe[] = [
  // Shipyard production: 140 x Refined Materials → 1 x 74b-1 Ronan Gunship
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 140 }],
    [{ stuff: NavalVehicles.RonanGunship74b1, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 1008 x Refined Materials → 3 crates of 3 x 74b-1 Ronan Gunship (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1008 }],
    [{ stuff: NavalVehicles.RonanGunship74b1, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1260 x Refined Materials → 4 crates of 3 x 74b-1 Ronan Gunship (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1260 }],
    [{ stuff: NavalVehicles.RonanGunship74b1, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1470 x Refined Materials → 5 crates of 3 x 74b-1 Ronan Gunship (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1470 }],
    [{ stuff: NavalVehicles.RonanGunship74b1, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Type C - "Charon" (Gunboat) recipes
const typeCCharonRecipes: IRecipe[] = [
  // Shipyard production: 140 x Refined Materials → 1 x Type C - "Charon"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 140 }],
    [{ stuff: NavalVehicles.TypeCCharon, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 1008 x Refined Materials → 3 crates of 3 x Type C - "Charon" (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1008 }],
    [{ stuff: NavalVehicles.TypeCCharon, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1260 x Refined Materials → 4 crates of 3 x Type C - "Charon" (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1260 }],
    [{ stuff: NavalVehicles.TypeCCharon, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1470 x Refined Materials → 5 crates of 3 x Type C - "Charon" (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1470 }],
    [{ stuff: NavalVehicles.TypeCCharon, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// BMS - White Whale (Landing Ship) recipes
const bmsWhiteWhaleRecipes: IRecipe[] = [
  // Shipyard production: 100 x Refined Materials → 1 x BMS - White Whale
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 100 }],
    [{ stuff: NavalVehicles.BMSWhiteWhale, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
];

// Das Krokodil by VAC (Light Freighter) recipes
const dasKrokodilByVACRecipes: IRecipe[] = [
  // Shipyard production: 100 x Basic Materials → 1 x Das Krokodil by VAC
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 100 }],
    [{ stuff: NavalVehicles.DasKrokodilByVAC, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 720 x Basic Materials → 3 crates of 3 x Das Krokodil by VAC (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 720 }],
    [{ stuff: NavalVehicles.DasKrokodilByVAC, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 900 x Basic Materials → 4 crates of 3 x Das Krokodil by VAC (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 900 }],
    [{ stuff: NavalVehicles.DasKrokodilByVAC, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1050 x Basic Materials → 5 crates of 3 x Das Krokodil by VAC (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1050 }],
    [{ stuff: NavalVehicles.DasKrokodilByVAC, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Bellweather by VAC (Mine Boat) recipes
const bellweatherByVACRecipes: IRecipe[] = [
  // Shipyard production: 150 x Basic Materials → 1 x Bellweather by VAC
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 150 }],
    [{ stuff: NavalVehicles.BellweatherByVAC, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 1080 x Basic Materials → 3 crates of 3 x Bellweather by VAC (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1080 }],
    [{ stuff: NavalVehicles.BellweatherByVAC, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1350 x Basic Materials → 4 crates of 3 x Bellweather by VAC (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1350 }],
    [{ stuff: NavalVehicles.BellweatherByVAC, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1575 x Basic Materials → 5 crates of 3 x Bellweather by VAC (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1575 }],
    [{ stuff: NavalVehicles.BellweatherByVAC, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Titan (Battleship) recipes
const titanRecipes: IRecipe[] = [
  // Dry Dock production: 20 x Naval Hull Segments + 20 x Naval Shell Plating + 4 x Naval Turbine Components → 1 x Titan
  createRecipe(
    [
      { stuff: Materials.NavalHullSegments, count: 20 },
      { stuff: Materials.NavalShellPlating, count: 20 },
      { stuff: Materials.NavalTurbineComponents, count: 4 },
    ],
    [{ stuff: NavalVehicles.Titan, count: 1 }],
    { productionSite: ProductionSites.DryDock, powerMw: 10 }
  ),
];

// Type B - "Lucian" (Siege Boat) recipes
const typeBLucianRecipes: IRecipe[] = [
  // Shipyard production: 100 x Refined Materials → 1 x Type B - "Lucian"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 100 }],
    [{ stuff: NavalVehicles.TypeBLucian, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 720 x Refined Materials → 3 crates of 3 x Type B - "Lucian" (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 720 }],
    [{ stuff: NavalVehicles.TypeBLucian, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 900 x Refined Materials → 4 crates of 3 x Type B - "Lucian" (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 900 }],
    [{ stuff: NavalVehicles.TypeBLucian, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1050 x Refined Materials → 5 crates of 3 x Type B - "Lucian" (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1050 }],
    [{ stuff: NavalVehicles.TypeBLucian, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Callahan (Battleship) recipes
const callahanRecipes: IRecipe[] = [
  // Dry Dock production: 20 x Naval Hull Segments + 20 x Naval Shell Plating + 4 x Naval Turbine Components → 1 x Callahan
  createRecipe(
    [
      { stuff: Materials.NavalHullSegments, count: 20 },
      { stuff: Materials.NavalShellPlating, count: 20 },
      { stuff: Materials.NavalTurbineComponents, count: 4 },
    ],
    [{ stuff: NavalVehicles.Callahan, count: 1 }],
    { productionSite: ProductionSites.DryDock, powerMw: 10 }
  ),
];

// ===== STRIDER =====

// Strider (Colonial Gunship) recipes
const striderRecipes: IRecipe[] = [
  // Shipyard production: 500 x Basic Materials → 1 x Strider
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 500 }],
    [{ stuff: NavalVehicles.Strider, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 3600 x Basic Materials → 3 crates of 3 x Strider (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 3600 }],
    [{ stuff: NavalVehicles.Strider, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 4500 x Basic Materials → 4 crates of 3 x Strider (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 4500 }],
    [{ stuff: NavalVehicles.Strider, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 5250 x Basic Materials → 5 crates of 3 x Strider (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 5250 }],
    [{ stuff: NavalVehicles.Strider, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// K-81e "Sombre" (Colonial Infantry Boat) recipes
const k81eSombreRecipes: IRecipe[] = [
  // Shipyard production: 200 x Basic Materials → 1 x K-81e "Sombre"
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 200 }],
    [{ stuff: NavalVehicles.K81eSombre, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 1440 x Basic Materials → 3 crates of 3 x K-81e "Sombre" (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1440 }],
    [{ stuff: NavalVehicles.K81eSombre, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1800 x Basic Materials → 4 crates of 3 x K-81e "Sombre" (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1800 }],
    [{ stuff: NavalVehicles.K81eSombre, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 2100 x Basic Materials → 5 crates of 3 x K-81e "Sombre" (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 2100 }],
    [{ stuff: NavalVehicles.K81eSombre, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// 68A-4 Ronan Fathomer (Warden Infantry Boat) recipes
const ronanFathomer68A4Recipes: IRecipe[] = [
  // Shipyard production: 250 x Basic Materials → 1 x 68A-4 Ronan Fathomer
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 250 }],
    [{ stuff: NavalVehicles.RonanFathomer68A4, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 1800 x Basic Materials → 3 crates of 3 x 68A-4 Ronan Fathomer (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1800 }],
    [{ stuff: NavalVehicles.RonanFathomer68A4, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 2250 x Basic Materials → 4 crates of 3 x 68A-4 Ronan Fathomer (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 2250 }],
    [{ stuff: NavalVehicles.RonanFathomer68A4, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 2625 x Basic Materials → 5 crates of 3 x 68A-4 Ronan Fathomer (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 2625 }],
    [{ stuff: NavalVehicles.RonanFathomer68A4, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Type F - "Abyss Trawler" (Colonial Light Boat) recipes
const typeFAbyssTrawlerRecipes: IRecipe[] = [
  // Shipyard production: 300 x Basic Materials → 1 x Type F - "Abyss Trawler"
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 300 }],
    [{ stuff: NavalVehicles.TypeFAbyssTrawler, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 2160 x Basic Materials → 3 crates of 3 x Type F - "Abyss Trawler" (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 2160 }],
    [{ stuff: NavalVehicles.TypeFAbyssTrawler, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 2700 x Basic Materials → 4 crates of 3 x Type F - "Abyss Trawler" (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 2700 }],
    [{ stuff: NavalVehicles.TypeFAbyssTrawler, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 3150 x Basic Materials → 5 crates of 3 x Type F - "Abyss Trawler" (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 3150 }],
    [{ stuff: NavalVehicles.TypeFAbyssTrawler, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// AF-e "Palaemon" (Colonial Light Submarine) recipes
const afePalaemonRecipes: IRecipe[] = [
  // Shipyard production: 125 x Refined Materials → 1 x AF-e "Palaemon"
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 125 }],
    [{ stuff: NavalVehicles.AFePalaemon, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 899 x Refined Materials → 3 crates of 3 x AF-e "Palaemon" (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 899 }],
    [{ stuff: NavalVehicles.AFePalaemon, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1124 x Refined Materials → 4 crates of 3 x AF-e "Palaemon" (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1124 }],
    [{ stuff: NavalVehicles.AFePalaemon, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1311 x Refined Materials → 5 crates of 3 x AF-e "Palaemon" (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1311 }],
    [{ stuff: NavalVehicles.AFePalaemon, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Hodari (Warden Light Submarine) recipes
const hodariRecipes: IRecipe[] = [
  // Shipyard production: 125 x Refined Materials → 1 x Hodari
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 125 }],
    [{ stuff: NavalVehicles.Hodari, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 899 x Refined Materials → 3 crates of 3 x Hodari (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 899 }],
    [{ stuff: NavalVehicles.Hodari, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1124 x Refined Materials → 4 crates of 3 x Hodari (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1124 }],
    [{ stuff: NavalVehicles.Hodari, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1311 x Refined Materials → 5 crates of 3 x Hodari (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1311 }],
    [{ stuff: NavalVehicles.Hodari, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Rinnspeir Reefward Patrol Boat (Warden Light Boat) recipes
const rinnspeirReefwardPatrolBoatRecipes: IRecipe[] = [
  // Shipyard production: 300 x Basic Materials → 1 x Rinnspeir Reefward Patrol Boat
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 300 }],
    [{ stuff: NavalVehicles.RinnspeirReefwardPatrolBoat, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 2160 x Basic Materials → 3 crates of 3 x Rinnspeir Reefward Patrol Boat (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 2160 }],
    [{ stuff: NavalVehicles.RinnspeirReefwardPatrolBoat, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 2700 x Basic Materials → 4 crates of 3 x Rinnspeir Reefward Patrol Boat (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 2700 }],
    [{ stuff: NavalVehicles.RinnspeirReefwardPatrolBoat, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 3150 x Basic Materials → 5 crates of 3 x Rinnspeir Reefward Patrol Boat (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 3150 }],
    [{ stuff: NavalVehicles.RinnspeirReefwardPatrolBoat, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Rinnspeir Ornitier-Class Gunship (Warden Gunship) recipes
const rinnspeirOrnitierRecipes: IRecipe[] = [
  // Shipyard production: 450 x Basic Materials → 1 x Rinnspeir Ornitier-Class Gunship
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 450 }],
    [{ stuff: NavalVehicles.RinnspeirOrnitierClassGunship, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 3240 x Basic Materials → 3 crates of 3 x Rinnspeir Ornitier-Class Gunship (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 3240 }],
    [{ stuff: NavalVehicles.RinnspeirOrnitierClassGunship, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 4050 x Basic Materials → 4 crates of 3 x Rinnspeir Ornitier-Class Gunship (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 4050 }],
    [{ stuff: NavalVehicles.RinnspeirOrnitierClassGunship, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 4725 x Basic Materials → 5 crates of 3 x Rinnspeir Ornitier-Class Gunship (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 4725 }],
    [{ stuff: NavalVehicles.RinnspeirOrnitierClassGunship, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// BMS - Grouper (Motorboat) recipes
const bmsGrouperRecipes: IRecipe[] = [
  // Beach production: 60 x Basic Materials → 1 x BMS - Grouper
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 60 }],
    [{ stuff: NavalVehicles.BMSGrouper, count: 1 }]
  ),
];

// 81f-f Ronan Blackguard (Siege Boat) recipes
const ronanBlackguard81ffRecipes: IRecipe[] = [
  // Shipyard production: 100 x Refined Materials → 1 x 81f-f Ronan Blackguard
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 100 }],
    [{ stuff: NavalVehicles.RonanBlackguard81ff, count: 1 }],
    { productionSite: ProductionSites.Shipyard }
  ),
  // Mass Production Factory: 720 x Refined Materials → 3 crates of 3 x 81f-f Ronan Blackguard (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 720 }],
    [{ stuff: NavalVehicles.RonanBlackguard81ff, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 900 x Refined Materials → 4 crates of 3 x 81f-f Ronan Blackguard (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 900 }],
    [{ stuff: NavalVehicles.RonanBlackguard81ff, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1050 x Refined Materials → 5 crates of 3 x 81f-f Ronan Blackguard (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 1050 }],
    [{ stuff: NavalVehicles.RonanBlackguard81ff, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Blacksteele (Light Frigate) recipes
const blacksteeleRecipes: IRecipe[] = [
  // Dry Dock production: 12 x Naval Hull Segments + 12 x Naval Shell Plating → 1 x Blacksteele
  createRecipe(
    [
      { stuff: Materials.NavalHullSegments, count: 12 },
      { stuff: Materials.NavalShellPlating, count: 12 },
    ],
    [{ stuff: NavalVehicles.Blacksteele, count: 1 }],
    { productionSite: ProductionSites.DryDock, powerMw: 10 }
  ),
];

// BMS - Bowhead (Resource Ship) recipes
const bmsBowheadRecipes: IRecipe[] = [
  // Dry Dock production: 8 x Naval Hull Segments + 15 x Naval Shell Plating → 1 x BMS - Bowhead
  createRecipe(
    [
      { stuff: Materials.NavalHullSegments, count: 8 },
      { stuff: Materials.NavalShellPlating, count: 15 },
    ],
    [{ stuff: NavalVehicles.BMSBowhead, count: 1 }],
    { productionSite: ProductionSites.DryDock, powerMw: 10 }
  ),
];

// BMS - Bluefin (Storage Ship) recipes
const bmsBluefinRecipes: IRecipe[] = [
  // Dry Dock production: 25 x Naval Hull Segments + 25 x Naval Shell Plating → 1 x BMS - Bluefin
  createRecipe(
    [
      { stuff: Materials.NavalHullSegments, count: 25 },
      { stuff: Materials.NavalShellPlating, count: 25 },
    ],
    [{ stuff: NavalVehicles.BMSBluefin, count: 1 }],
    { productionSite: ProductionSites.DryDock, powerMw: 10 }
  ),
];

// Nakki (Submarine) recipes
const nakkiRecipes: IRecipe[] = [
  // Dry Dock production: 15 x Naval Hull Segments + 15 x Naval Shell Plating → 1 x Nakki
  createRecipe(
    [
      { stuff: Materials.NavalHullSegments, count: 15 },
      { stuff: Materials.NavalShellPlating, count: 15 },
    ],
    [{ stuff: NavalVehicles.Nakki, count: 1 }],
    { productionSite: ProductionSites.DryDock, powerMw: 10 }
  ),
];

// Tümmler by VAC (Liquid Transport Ship) recipes
const tummlerByVACRecipes: IRecipe[] = [
  // Dry Dock production: 8 x Naval Hull Segments + 15 x Naval Shell Plating → 1 x Tümmler by VAC
  createRecipe(
    [
      { stuff: Materials.NavalHullSegments, count: 8 },
      { stuff: Materials.NavalShellPlating, count: 15 },
    ],
    [{ stuff: NavalVehicles.TummlerByVAC, count: 1 }],
    { productionSite: ProductionSites.DryDock, powerMw: 10 }
  ),
];

// Conqueror (Destroyer) recipes
const conquerorRecipes: IRecipe[] = [
  // Dry Dock production: 12 x Naval Hull Segments + 12 x Naval Shell Plating → 1 x Conqueror
  createRecipe(
    [
      { stuff: Materials.NavalHullSegments, count: 12 },
      { stuff: Materials.NavalShellPlating, count: 12 },
    ],
    [{ stuff: NavalVehicles.Conqueror, count: 1 }],
    { productionSite: ProductionSites.DryDock, powerMw: 10 }
  ),
];

// AC-b "Trident" (Submarine) recipes
const acbTridentRecipes: IRecipe[] = [
  // Dry Dock production: 15 x Naval Hull Segments + 15 x Naval Shell Plating → 1 x AC-b "Trident"
  createRecipe(
    [
      { stuff: Materials.NavalHullSegments, count: 15 },
      { stuff: Materials.NavalShellPlating, count: 15 },
    ],
    [{ stuff: NavalVehicles.ACbTrident, count: 1 }],
    { productionSite: ProductionSites.DryDock, powerMw: 10 }
  ),
];

// Mercy (Aircraft Carrier) recipes
const mercyRecipes: IRecipe[] = [
  // Dry Dock production: 16 x Naval Hull Segments + 20 x Naval Shell Plating → 1 x Mercy
  createRecipe(
    [
      { stuff: Materials.NavalHullSegments, count: 16 },
      { stuff: Materials.NavalShellPlating, count: 20 },
    ],
    [{ stuff: NavalVehicles.Mercy, count: 1 }],
    { productionSite: ProductionSites.DryDock, powerMw: 10 }
  ),
];

// Poseidon (Aircraft Carrier) recipes
const poseidonRecipes: IRecipe[] = [
  // Dry Dock production: 16 x Naval Hull Segments + 20 x Naval Shell Plating → 1 x Poseidon
  createRecipe(
    [
      { stuff: Materials.NavalHullSegments, count: 16 },
      { stuff: Materials.NavalShellPlating, count: 20 },
    ],
    [{ stuff: NavalVehicles.Poseidon, count: 1 }],
    { productionSite: ProductionSites.DryDock, powerMw: 10 }
  ),
];

export const navalVehicleRecipes = new Map<string, IRecipe[]>([
  [Materials.NavalHullSegments, navalHullSegmentsRecipes],
  [Materials.NavalShellPlating, navalShellPlatingRecipes],
  [Materials.NavalTurbineComponents, navalTurbineComponentsRecipes],
  [NavalVehicles.BMSLonghook, bmsLonghookRecipes],
  [NavalVehicles.BMSAquatipper, bmsAquatipperRecipes],
  [NavalVehicles.BMSIronship, bmsIronshipRecipes],
  [NavalVehicles.InterceptorPA12, interceptorPA12Recipes],
  [NavalVehicles.MacConmaraShorerunner, macConmaraShorerunnerRecipes],
  [NavalVehicles.RonanGunship74b1, ronanGunship74b1Recipes],
  [NavalVehicles.TypeCCharon, typeCCharonRecipes],
  [NavalVehicles.BMSWhiteWhale, bmsWhiteWhaleRecipes],
  [NavalVehicles.DasKrokodilByVAC, dasKrokodilByVACRecipes],
  [NavalVehicles.BellweatherByVAC, bellweatherByVACRecipes],
  [NavalVehicles.Titan, titanRecipes],
  [NavalVehicles.TypeBLucian, typeBLucianRecipes],
  [NavalVehicles.Callahan, callahanRecipes],
  [NavalVehicles.Strider, striderRecipes],
  [NavalVehicles.K81eSombre, k81eSombreRecipes],
  [NavalVehicles.RinnspeirOrnitierClassGunship, rinnspeirOrnitierRecipes],
  [NavalVehicles.BMSGrouper, bmsGrouperRecipes],
  [NavalVehicles.RonanBlackguard81ff, ronanBlackguard81ffRecipes],
  [NavalVehicles.Blacksteele, blacksteeleRecipes],
  [NavalVehicles.BMSBowhead, bmsBowheadRecipes],
  [NavalVehicles.BMSBluefin, bmsBluefinRecipes],
  [NavalVehicles.Nakki, nakkiRecipes],
  [NavalVehicles.TummlerByVAC, tummlerByVACRecipes],
  [NavalVehicles.Conqueror, conquerorRecipes],
  [NavalVehicles.ACbTrident, acbTridentRecipes],
  [NavalVehicles.Mercy, mercyRecipes],
  [NavalVehicles.Poseidon, poseidonRecipes],
  [NavalVehicles.RonanFathomer68A4, ronanFathomer68A4Recipes],
  [NavalVehicles.TypeFAbyssTrawler, typeFAbyssTrawlerRecipes],
  [NavalVehicles.AFePalaemon, afePalaemonRecipes],
  [NavalVehicles.Hodari, hodariRecipes],
  [
    NavalVehicles.RinnspeirReefwardPatrolBoat,
    rinnspeirReefwardPatrolBoatRecipes,
  ],
]);

/** Wiki types owned by this category pack. */
export const navalVehiclesWikiTypes = [
  "Barge",
  "Freighter",
  "Gunboat",
  "Destroyer",
  "Battleship",
  "Submarine",
  "Light Submarine",
  "Landing Ship",
  "Base Ship",
  "Infantry Boat",
  "Siege Boat",
  "Light Boat",
  "Motorboat",
  "Mine Boat",
  "Light Freighter",
  "Light Frigate",
  "Liquid Transport Ship",
  "Resource Ship",
  "Storage Ship",
  "Gunship",
  "Aircraft Carrier",
] as const;

export const navalVehiclesPack: VehicleCategoryPack = {
  id: "navalVehicles",
  names: NavalVehicles,
  icons: navalVehiclesIcons,
  recipes: navalVehicleRecipes,
  wikiTypes: navalVehiclesWikiTypes,
};
