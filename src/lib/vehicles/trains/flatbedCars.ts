/** Vehicle registry entries for `trains/flatbedCars` recipes. */
import { IRecipe, Materials } from "../../domain";
import { createRecipe } from "../../recipes/base";
import { VehicleCategoryPack } from "../pack";
import { ProductionSites } from "../../productionSites";

export enum FlatbedCars {
  BMSLongrider = "BMS Longrider",
  BMSRockhold = "BMS Rockhold",
  BMSRoadhouse = "BMS Roadhouse",
  BMSBlackBolt = "BMS Black Bolt",
  BMSBloodtender = "BMS Bloodtender",
  TempestCannonRA2 = "Tempest Cannon RA-2",
}

/** Icon map entries for trains/flatbedCars vehicles. */
export const flatbedCarsIcons: ReadonlyArray<readonly [string, string]> = [
  [FlatbedCars.BMSLongrider, "TrainCarVehicleIcon"],
  [FlatbedCars.BMSRockhold, "TrainCoalCarVehicleIcon"],
  [FlatbedCars.BMSRoadhouse, "TrainCabooseItemIcon"],
  [FlatbedCars.BMSBlackBolt, "TrainEngineVehicleIcon"],
  [FlatbedCars.BMSBloodtender, "TrainHospitalItemIcon"],
  [FlatbedCars.TempestCannonRA2, "TrainLRArtilleryVehicleIcon"],
];

// BMS Longrider (Flatbed Car) recipes
const bmsLongriderRecipes: IRecipe[] = [
  // Large Assembly Station: 20 x Processed Construction Materials + 15 x Assembly Materials II + 10 x Assembly Materials III → 1 x BMS Longrider
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 20 },
      { stuff: Materials.AssemblyMaterialsII, count: 15 },
      { stuff: Materials.AssemblyMaterialsIII, count: 10 },
    ],
    [{ stuff: FlatbedCars.BMSLongrider, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

// BMS Rockhold (Container Car) recipes
const bmsRockholdRecipes: IRecipe[] = [
  // Large Assembly Station: 20 x Processed Construction Materials + 15 x Assembly Materials II + 5 x Assembly Materials III → 1 x BMS Rockhold
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 20 },
      { stuff: Materials.AssemblyMaterialsII, count: 15 },
      { stuff: Materials.AssemblyMaterialsIII, count: 5 },
    ],
    [{ stuff: FlatbedCars.BMSRockhold, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

// BMS Roadhouse (Caboose) recipes
const bmsRoadhouseRecipes: IRecipe[] = [
  // Large Assembly Station: 20 x Processed Construction Materials + 15 x Assembly Materials II + 5 x Assembly Materials III → 1 x BMS Roadhouse
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 20 },
      { stuff: Materials.AssemblyMaterialsII, count: 15 },
      { stuff: Materials.AssemblyMaterialsIII, count: 5 },
    ],
    [{ stuff: FlatbedCars.BMSRoadhouse, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

// BMS Black Bolt (Locomotive) recipes
const bmsBlackBoltRecipes: IRecipe[] = [
  // Large Assembly Station: 200 x Processed Construction Materials + 60 x Assembly Materials I + 50 x Assembly Materials IV → 1 x BMS Black Bolt
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 200 },
      { stuff: Materials.AssemblyMaterialsI, count: 60 },
      { stuff: Materials.AssemblyMaterialsIV, count: 50 },
    ],
    [{ stuff: FlatbedCars.BMSBlackBolt, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

// BMS Bloodtender (First Aid Car) recipes
const bmsBloodtenderRecipes: IRecipe[] = [
  // Large Assembly Station: 60 x Steel Construction Materials + 45 x Assembly Materials III + 55 x Assembly Materials IV + 40 x Assembly Materials V + 2 x Rare Alloys → 1 x BMS Bloodtender
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 60 },
      { stuff: Materials.AssemblyMaterialsIII, count: 45 },
      { stuff: Materials.AssemblyMaterialsIV, count: 55 },
      { stuff: Materials.AssemblyMaterialsV, count: 40 },
      { stuff: Materials.RareAlloys, count: 2 },
    ],
    [{ stuff: FlatbedCars.BMSBloodtender, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

// Tempest Cannon RA-2 (Long-Range Artillery Car) recipes
const tempestCannonRA2Recipes: IRecipe[] = [
  // Large Assembly Station: 285 x Steel Construction Materials + 95 x Assembly Materials III + 105 x Assembly Materials IV + 105 x Assembly Materials V + 35 x Rare Alloys + 45 x Thermal Shielding → 1 x Tempest Cannon RA-2
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 285 },
      { stuff: Materials.AssemblyMaterialsIII, count: 95 },
      { stuff: Materials.AssemblyMaterialsIV, count: 105 },
      { stuff: Materials.AssemblyMaterialsV, count: 105 },
      { stuff: Materials.RareAlloys, count: 35 },
      { stuff: Materials.ThermalShielding, count: 45 },
    ],
    [{ stuff: FlatbedCars.TempestCannonRA2, count: 1 }],
    { productionSite: ProductionSites.LargeAssemblyStation, powerMw: 8 }
  ),
];

export const flatbedCarRecipes = new Map<string, IRecipe[]>([
  [FlatbedCars.BMSLongrider, bmsLongriderRecipes],
  [FlatbedCars.BMSRockhold, bmsRockholdRecipes],
  [FlatbedCars.BMSRoadhouse, bmsRoadhouseRecipes],
  [FlatbedCars.BMSBlackBolt, bmsBlackBoltRecipes],
  [FlatbedCars.BMSBloodtender, bmsBloodtenderRecipes],
  [FlatbedCars.TempestCannonRA2, tempestCannonRA2Recipes],
]);

/** Wiki types owned by this category pack. */
export const flatbedCarsWikiTypes = [
  "Locomotive",
  "Flatbed Car",
  "Container Car",
  "Caboose",
  "First Aid Car",
  "Long-Range Artillery Car",
] as const;

export const flatbedCarsPack: VehicleCategoryPack = {
  id: "trains/flatbedCars",
  names: FlatbedCars,
  icons: flatbedCarsIcons,
  recipes: flatbedCarRecipes,
  wikiTypes: flatbedCarsWikiTypes,
};
