/** Vehicle registry entries for `logisticsVehicles` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { VehicleCategoryPack } from "./pack";
import { ProductionSites } from "../productionSites";

export enum LogisticsVehicles {
  R1Hauler = "R-1 Hauler",
  R5AtlasHauler = 'R-5 "Atlas" Hauler',
  DunneTransport = "Dunne Transport",
  DunneLeatherback2a = "Dunne Leatherback 2a",
  DunneLoadlugger3c = "Dunne Loadlugger 3c",
  DunneLandrunner12c = "Dunne Landrunner 12c",
  R5bSisyphusHauler = 'R-5b "Sisyphus" Hauler',
  R9SpeartipEscort = 'R-9 "Speartip" Escort',
  DunneFuelrunner2d = "Dunne Fuelrunner 2d",
  RR3StolonTanker = 'RR-3 "Stolon" Tanker',
  CnuteCliffwrest = "Cnute Cliffwrest",
  AUA150TaurineRigger = "AU-A150 Taurine Rigger",
  BMSClass2MobileAutoCrane = "BMS - Class 2 Mobile Auto-Crane",
  BMSPackmuleFlatbed = "BMS - Packmule Flatbed",
  BMSStoneCamel = "BMS - Stone Camel",
  DunneDousingEngine3r = "Dunne Dousing Engine 3r",
  R12bSalvaFlameTruck = 'R-12b - "Salva" Flame Truck',
  R12SalusAmbulance = 'R-12 - "Salus" Ambulance',
  DunneCaravaner2f = "Dunne Caravaner 2f",
  R15Chariot = 'R-15 - "Chariot"',
  BMSScrapHauler = "BMS - Scrap Hauler",
  R17RetiariusSkirmisher = 'R-17 "Retiarius" Skirmisher',
}

/** Icon map entries for logisticsVehicles vehicles. */
export const logisticsVehiclesIcons: ReadonlyArray<readonly [string, string]> =
  [
    [LogisticsVehicles.R1Hauler, "TruckVehicleIcon"],
    [LogisticsVehicles.R5AtlasHauler, "TruckUtilityVehicleIcon"],
    [LogisticsVehicles.DunneTransport, "TruckWarVehicleIcon"],
    [LogisticsVehicles.DunneLeatherback2a, "TruckDefensiveWIcon"],
    [LogisticsVehicles.DunneLoadlugger3c, "TruckUtilityWarVehicleIcon"],
    [LogisticsVehicles.DunneLandrunner12c, "TruckMobilityWarVehicleIcon"],
    [LogisticsVehicles.R5bSisyphusHauler, "TruckMobilityCVehicleIcon"],
    [LogisticsVehicles.R9SpeartipEscort, "TruckOffensiveVehicleIcon"],
    [LogisticsVehicles.DunneFuelrunner2d, "OilTankerWarIcon"],
    [LogisticsVehicles.RR3StolonTanker, "OilTankerIcon"],
    [LogisticsVehicles.CnuteCliffwrest, "HeavyTruckWItemIcon_copy"],
    [LogisticsVehicles.AUA150TaurineRigger, "HeavyTruckCVehicleIcon"],
    [LogisticsVehicles.BMSClass2MobileAutoCrane, "CraneVehicleIcon"],
    [LogisticsVehicles.BMSPackmuleFlatbed, "FlatbedTruckVehicleIcon"],
    [LogisticsVehicles.BMSStoneCamel, "FlatbedTruckConcreteItemIcon"],
    [LogisticsVehicles.DunneDousingEngine3r, "AmbulanceFlameW"],
    [LogisticsVehicles.R12bSalvaFlameTruck, "AmbulanceFlameC"],
    [LogisticsVehicles.R12SalusAmbulance, "Ambulance"],
    [LogisticsVehicles.DunneCaravaner2f, "BusWarIcon"],
    [LogisticsVehicles.R15Chariot, "BusIcon"],
    [LogisticsVehicles.BMSScrapHauler, "Harvester"],
    [LogisticsVehicles.R17RetiariusSkirmisher, "TruckMultiCIcon"],
  ];

// ===== TRUCKS =====

// R-1 Hauler (Colonial Truck) recipes
const r1HaulerRecipes: IRecipe[] = [
  // Garage production: 100 x Basic Materials → 1 x R-1 Hauler
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 100 }],
    [{ stuff: LogisticsVehicles.R1Hauler, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 720 x Basic Materials → 3 crates of 3 x R-1 Hauler (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 720 }],
    [{ stuff: LogisticsVehicles.R1Hauler, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 900 x Basic Materials → 4 crates of 3 x R-1 Hauler (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 900 }],
    [{ stuff: LogisticsVehicles.R1Hauler, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1050 x Basic Materials → 5 crates of 3 x R-1 Hauler (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1050 }],
    [{ stuff: LogisticsVehicles.R1Hauler, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// R-5 "Atlas" Hauler (Colonial Truck) recipes
const r5AtlasHaulerRecipes: IRecipe[] = [
  // Garage production: 120 x Basic Materials → 1 x R-5 "Atlas" Hauler
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 120 }],
    [{ stuff: LogisticsVehicles.R5AtlasHauler, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 864 x Basic Materials → 3 crates of 3 x R-5 "Atlas" Hauler (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 864 }],
    [{ stuff: LogisticsVehicles.R5AtlasHauler, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1080 x Basic Materials → 4 crates of 3 x R-5 "Atlas" Hauler (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1080 }],
    [{ stuff: LogisticsVehicles.R5AtlasHauler, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1260 x Basic Materials → 5 crates of 3 x R-5 "Atlas" Hauler (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1260 }],
    [{ stuff: LogisticsVehicles.R5AtlasHauler, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Dunne Transport (Warden Truck) recipes
const dunneTransportRecipes: IRecipe[] = [
  // Garage production: 100 x Basic Materials → 1 x Dunne Transport
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 100 }],
    [{ stuff: LogisticsVehicles.DunneTransport, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 720 x Basic Materials → 3 crates of 3 x Dunne Transport (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 720 }],
    [{ stuff: LogisticsVehicles.DunneTransport, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 900 x Basic Materials → 4 crates of 3 x Dunne Transport (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 900 }],
    [{ stuff: LogisticsVehicles.DunneTransport, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1050 x Basic Materials → 5 crates of 3 x Dunne Transport (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1050 }],
    [{ stuff: LogisticsVehicles.DunneTransport, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Dunne Leatherback 2a (Warden reinforced truck variant) recipes
const dunneLeatherback2aRecipes: IRecipe[] = [
  // Small Assembly Station production: 10 x Construction Materials + 1 x Dunne Transport → 1 x Dunne Leatherback 2a
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 10 },
      { stuff: LogisticsVehicles.DunneTransport, count: 1 },
    ],
    [{ stuff: LogisticsVehicles.DunneLeatherback2a, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// Dunne Loadlugger 3c (Warden resource hauler truck) recipes
const dunneLoadlugger3cRecipes: IRecipe[] = [
  // Garage production: 120 x Basic Materials → 1 x Dunne Loadlugger 3c
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 120 }],
    [{ stuff: LogisticsVehicles.DunneLoadlugger3c, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 864 x Basic Materials → 3 crates of 3 x Dunne Loadlugger 3c (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 864 }],
    [{ stuff: LogisticsVehicles.DunneLoadlugger3c, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1080 x Basic Materials → 4 crates of 3 x Dunne Loadlugger 3c (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1080 }],
    [{ stuff: LogisticsVehicles.DunneLoadlugger3c, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1260 x Basic Materials → 5 crates of 3 x Dunne Loadlugger 3c (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1260 }],
    [{ stuff: LogisticsVehicles.DunneLoadlugger3c, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// Dunne Landrunner 12c (Warden all-terrain truck variant) recipes
const dunneLandrunner12cRecipes: IRecipe[] = [
  // Small Assembly Station production: 10 x Construction Materials + 1 x Dunne Transport → 1 x Dunne Landrunner 12c
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 10 },
      { stuff: LogisticsVehicles.DunneTransport, count: 1 },
    ],
    [{ stuff: LogisticsVehicles.DunneLandrunner12c, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// R-5b "Sisyphus" Hauler (Colonial Truck variant) recipes
const r5bSisyphusHaulerRecipes: IRecipe[] = [
  // Small Assembly Station production: 10 x Construction Materials + 1 x R-1 Hauler → 1 x R-5b "Sisyphus" Hauler
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 10 },
      { stuff: LogisticsVehicles.R1Hauler, count: 1 },
    ],
    [{ stuff: LogisticsVehicles.R5bSisyphusHauler, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// R-9 "Speartip" Escort (Colonial armed Truck) recipes
const r9SpeartipEscortRecipes: IRecipe[] = [
  // Small Assembly Station production: 10 x Construction Materials + 1 x R-1 Hauler → 1 x R-9 "Speartip" Escort
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 10 },
      { stuff: LogisticsVehicles.R1Hauler, count: 1 },
    ],
    [{ stuff: LogisticsVehicles.R9SpeartipEscort, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// ===== FUEL TANKERS =====

// Dunne Fuelrunner 2d (Warden Fuel Tanker) recipes
const dunneFuelrunner2dRecipes: IRecipe[] = [
  // Garage production: 100 x Basic Materials → 1 x Dunne Fuelrunner 2d
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 100 }],
    [{ stuff: LogisticsVehicles.DunneFuelrunner2d, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 720 x Basic Materials → 3 crates of 3 x Dunne Fuelrunner 2d (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 720 }],
    [{ stuff: LogisticsVehicles.DunneFuelrunner2d, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 900 x Basic Materials → 4 crates of 3 x Dunne Fuelrunner 2d (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 900 }],
    [{ stuff: LogisticsVehicles.DunneFuelrunner2d, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1050 x Basic Materials → 5 crates of 3 x Dunne Fuelrunner 2d (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1050 }],
    [{ stuff: LogisticsVehicles.DunneFuelrunner2d, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// RR-3 "Stolon" Tanker (Colonial Fuel Tanker) recipes
const rr3StolonTankerRecipes: IRecipe[] = [
  // Garage production: 100 x Basic Materials → 1 x RR-3 "Stolon" Tanker
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 100 }],
    [{ stuff: LogisticsVehicles.RR3StolonTanker, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 720 x Basic Materials → 3 crates of 3 x RR-3 "Stolon" Tanker (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 720 }],
    [{ stuff: LogisticsVehicles.RR3StolonTanker, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 900 x Basic Materials → 4 crates of 3 x RR-3 "Stolon" Tanker (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 900 }],
    [{ stuff: LogisticsVehicles.RR3StolonTanker, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1050 x Basic Materials → 5 crates of 3 x RR-3 "Stolon" Tanker (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1050 }],
    [{ stuff: LogisticsVehicles.RR3StolonTanker, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// ===== CRANES =====

// BMS - Class 2 Mobile Auto-Crane recipes
const bmsClass2MobileAutoCraneRecipes: IRecipe[] = [
  // Garage production: 125 x Basic Materials → 1 x BMS - Class 2 Mobile Auto-Crane
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 125 }],
    [{ stuff: LogisticsVehicles.BMSClass2MobileAutoCrane, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 899 x Basic Materials → 3 crates of 3 x BMS - Class 2 Mobile Auto-Crane (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 899 }],
    [{ stuff: LogisticsVehicles.BMSClass2MobileAutoCrane, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1124 x Basic Materials → 4 crates of 3 x BMS - Class 2 Mobile Auto-Crane (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1124 }],
    [{ stuff: LogisticsVehicles.BMSClass2MobileAutoCrane, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1311 x Basic Materials → 5 crates of 3 x BMS - Class 2 Mobile Auto-Crane (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1311 }],
    [{ stuff: LogisticsVehicles.BMSClass2MobileAutoCrane, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// ===== HEAVY-DUTY TRUCKS =====

// Cnute Cliffwrest (Warden Heavy-Duty Truck) recipes
const cnuteCliffwrestRecipes: IRecipe[] = [
  // Small Assembly Station production: 40 x Processed Construction Materials → 1 x Cnute Cliffwrest
  createRecipe(
    [{ stuff: Materials.ProcessedConstructionMaterials, count: 40 }],
    [{ stuff: LogisticsVehicles.CnuteCliffwrest, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// AU-A150 Taurine Rigger (Colonial Heavy-Duty Truck) recipes
const auA150TaurineRiggerRecipes: IRecipe[] = [
  // Small Assembly Station production: 40 x Processed Construction Materials → 1 x AU-A150 Taurine Rigger
  createRecipe(
    [{ stuff: Materials.ProcessedConstructionMaterials, count: 40 }],
    [{ stuff: LogisticsVehicles.AUA150TaurineRigger, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// ===== FLATBED TRUCKS =====

// BMS - Packmule Flatbed recipes
const bmsPackmuleFlatbedRecipes: IRecipe[] = [
  // Garage production: 30 x Refined Materials → 1 x BMS - Packmule Flatbed
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 30 }],
    [{ stuff: LogisticsVehicles.BMSPackmuleFlatbed, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 216 x Refined Materials → 3 crates of 3 x BMS - Packmule Flatbed (9 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 216 }],
    [{ stuff: LogisticsVehicles.BMSPackmuleFlatbed, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 270 x Refined Materials → 4 crates of 3 x BMS - Packmule Flatbed (12 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 270 }],
    [{ stuff: LogisticsVehicles.BMSPackmuleFlatbed, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 315 x Refined Materials → 5 crates of 3 x BMS - Packmule Flatbed (15 total)
  createRecipe(
    [{ stuff: Materials.RefinedMaterials, count: 315 }],
    [{ stuff: LogisticsVehicles.BMSPackmuleFlatbed, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// BMS - Stone Camel (Flatbed Concrete Truck) recipes
const bmsStoneCamelRecipes: IRecipe[] = [
  // Small Assembly Station [Field Station]: 1 x BMS - Packmule Flatbed + 10 x Construction Materials → 1 x BMS - Stone Camel
  createRecipe(
    [
      { stuff: LogisticsVehicles.BMSPackmuleFlatbed, count: 1 },
      { stuff: Materials.ConstructionMaterials, count: 10 },
    ],
    [{ stuff: LogisticsVehicles.BMSStoneCamel, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// ===== FIRE ENGINES =====

// Dunne Dousing Engine 3r (Warden Fire Engine) recipes
const dunneDousingEngine3rRecipes: IRecipe[] = [
  // Small Assembly Station production: 15 x Construction Materials + 5 x Assembly Materials II → 1 x Dunne Dousing Engine 3r
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 15 },
      { stuff: Materials.AssemblyMaterialsII, count: 5 },
    ],
    [{ stuff: LogisticsVehicles.DunneDousingEngine3r, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// R-12b "Salva" Flame Truck (Colonial Fire Engine) recipes
const r12bSalvaFlameTruckRecipes: IRecipe[] = [
  // Garage production: 150 x Basic Materials → 1 x R-12b "Salva" Flame Truck
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 150 }],
    [{ stuff: LogisticsVehicles.R12bSalvaFlameTruck, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
];

// ===== AMBULANCES =====

// R-12 "Salus" Ambulance recipes
const r12SalusAmbulanceRecipes: IRecipe[] = [
  // Garage production: 150 x Basic Materials → 1 x R-12 "Salus" Ambulance
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 150 }],
    [{ stuff: LogisticsVehicles.R12SalusAmbulance, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 1080 x Basic Materials → 3 crates of 3 x R-12 "Salus" Ambulance (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1080 }],
    [{ stuff: LogisticsVehicles.R12SalusAmbulance, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1350 x Basic Materials → 4 crates of 3 x R-12 "Salus" Ambulance (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1350 }],
    [{ stuff: LogisticsVehicles.R12SalusAmbulance, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1575 x Basic Materials → 5 crates of 3 x R-12 "Salus" Ambulance (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1575 }],
    [{ stuff: LogisticsVehicles.R12SalusAmbulance, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// ===== TRANSPORT BUSES =====

// Dunne Caravaner 2f (Warden Transport Bus) recipes
const dunneCaravaner2fRecipes: IRecipe[] = [
  // Garage production: 100 x Basic Materials → 1 x Dunne Caravaner 2f
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 100 }],
    [{ stuff: LogisticsVehicles.DunneCaravaner2f, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 720 x Basic Materials → 3 crates of 3 x Dunne Caravaner 2f (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 720 }],
    [{ stuff: LogisticsVehicles.DunneCaravaner2f, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 900 x Basic Materials → 4 crates of 3 x Dunne Caravaner 2f (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 900 }],
    [{ stuff: LogisticsVehicles.DunneCaravaner2f, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1050 x Basic Materials → 5 crates of 3 x Dunne Caravaner 2f (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1050 }],
    [{ stuff: LogisticsVehicles.DunneCaravaner2f, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// R-15 - "Chariot" (Colonial Transport Bus) recipes
const r15ChariotRecipes: IRecipe[] = [
  // Garage production: 100 x Basic Materials → 1 x R-15 - "Chariot"
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 100 }],
    [{ stuff: LogisticsVehicles.R15Chariot, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 720 x Basic Materials → 3 crates of 3 x R-15 - "Chariot" (9 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 720 }],
    [{ stuff: LogisticsVehicles.R15Chariot, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 900 x Basic Materials → 4 crates of 3 x R-15 - "Chariot" (12 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 900 }],
    [{ stuff: LogisticsVehicles.R15Chariot, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1050 x Basic Materials → 5 crates of 3 x R-15 - "Chariot" (15 total)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1050 }],
    [{ stuff: LogisticsVehicles.R15Chariot, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// ===== HARVESTERS =====

// BMS - Scrap Hauler (Harvester) recipes
const bmsScrapHaulerRecipes: IRecipe[] = [
  // Small Assembly Station production: 90 x Processed Construction Materials + 25 x Assembly Materials IV → 1 x BMS - Scrap Hauler
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 90 },
      { stuff: Materials.AssemblyMaterialsIV, count: 25 },
    ],
    [{ stuff: LogisticsVehicles.BMSScrapHauler, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// ===== ROCKET ARTILLERY TRUCKS =====

// R-17 "Retiarius" Skirmisher (Colonial Rocket Artillery Truck) recipes
const r17RetiariusSkirmisherRecipes: IRecipe[] = [
  // Small Assembly Station (Battery Line) production: 70 x Processed Construction Materials + 10 x Assembly Materials I + 8 x Assembly Materials III + 1 x R-1 Hauler → 1 x R-17 "Retiarius" Skirmisher
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 70 },
      { stuff: Materials.AssemblyMaterialsI, count: 10 },
      { stuff: Materials.AssemblyMaterialsIII, count: 8 },
      { stuff: LogisticsVehicles.R1Hauler, count: 1 },
    ],
    [{ stuff: LogisticsVehicles.R17RetiariusSkirmisher, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

export const logisticsVehicleRecipes = new Map<string, IRecipe[]>([
  // Trucks
  [LogisticsVehicles.R1Hauler, r1HaulerRecipes],
  [LogisticsVehicles.R5AtlasHauler, r5AtlasHaulerRecipes],
  [LogisticsVehicles.DunneTransport, dunneTransportRecipes],
  [LogisticsVehicles.DunneLeatherback2a, dunneLeatherback2aRecipes],
  [LogisticsVehicles.DunneLoadlugger3c, dunneLoadlugger3cRecipes],
  [LogisticsVehicles.DunneLandrunner12c, dunneLandrunner12cRecipes],
  [LogisticsVehicles.R5bSisyphusHauler, r5bSisyphusHaulerRecipes],
  [LogisticsVehicles.R9SpeartipEscort, r9SpeartipEscortRecipes],
  // Fuel Tankers
  [LogisticsVehicles.DunneFuelrunner2d, dunneFuelrunner2dRecipes],
  [LogisticsVehicles.RR3StolonTanker, rr3StolonTankerRecipes],
  // Heavy-Duty Trucks
  [LogisticsVehicles.CnuteCliffwrest, cnuteCliffwrestRecipes],
  [LogisticsVehicles.AUA150TaurineRigger, auA150TaurineRiggerRecipes],
  // Cranes
  [LogisticsVehicles.BMSClass2MobileAutoCrane, bmsClass2MobileAutoCraneRecipes],
  // Flatbed Trucks
  [LogisticsVehicles.BMSPackmuleFlatbed, bmsPackmuleFlatbedRecipes],
  [LogisticsVehicles.BMSStoneCamel, bmsStoneCamelRecipes],
  // Fire Engines
  [LogisticsVehicles.DunneDousingEngine3r, dunneDousingEngine3rRecipes],
  [LogisticsVehicles.R12bSalvaFlameTruck, r12bSalvaFlameTruckRecipes],
  // Ambulances
  [LogisticsVehicles.R12SalusAmbulance, r12SalusAmbulanceRecipes],
  // Transport Buses
  [LogisticsVehicles.DunneCaravaner2f, dunneCaravaner2fRecipes],
  [LogisticsVehicles.R15Chariot, r15ChariotRecipes],
  // Harvesters
  [LogisticsVehicles.BMSScrapHauler, bmsScrapHaulerRecipes],
  // Rocket Artillery Trucks
  [LogisticsVehicles.R17RetiariusSkirmisher, r17RetiariusSkirmisherRecipes],
]);

/** Wiki types owned by this category pack. */
export const logisticsVehiclesWikiTypes = [
  "Truck",
  "Relic Truck",
  "Heavy-Duty Truck",
  "Fuel Tanker",
  "Flatbed Truck",
  "Crane",
  "Fire Engine",
  "Transport Bus",
  "Harvester",
  "Flatbed Concrete Truck",
] as const;

export const logisticsVehiclesPack: VehicleCategoryPack = {
  id: "logisticsVehicles",
  names: LogisticsVehicles,
  icons: logisticsVehiclesIcons,
  recipes: logisticsVehicleRecipes,
  wikiTypes: logisticsVehiclesWikiTypes,
};
