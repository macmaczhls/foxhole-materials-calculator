/** Vehicle registry entries for `trains/smallTrains` recipes. */
import { IRecipe, Materials } from "../../domain";
import { createRecipe } from "../../recipes/base";
import { VehicleCategoryPack } from "../pack";
import { ProductionSites } from "../../productionSites";

export enum SmallTrains {
  BMSLinerunner = "BMS Linerunner",
  BMSMineseeker = "BMS Mineseeker",
  BMSRailtruck = "BMS Railtruck",
  BMSTinderbox = "BMS Tinderbox",
  BMSStowheel = "BMS Stowheel",
}

/** Icon map entries for trains/smallTrains vehicles. */
export const smallTrainsIcons: ReadonlyArray<readonly [string, string]> = [
  [SmallTrains.BMSLinerunner, "SmallGaugeFlatbedCarVehicleIcon"],
  [SmallTrains.BMSMineseeker, "SmallGaugeEngineVehicleIcon"],
  [SmallTrains.BMSRailtruck, "SmallGaugeResourceCarVehicleIcon"],
  [SmallTrains.BMSTinderbox, "SmallTrainFuelContainerIcon"],
  [SmallTrains.BMSStowheel, "SmallTrainShippingContainerIcon"],
];

// BMS Linerunner (Small Flatbed Car) recipes
const bmsLinerunnerRecipes: IRecipe[] = [
  // Small Assembly Station: 35 x Construction Materials + 15 x Assembly Materials I + 5 x Assembly Materials II → 1 x BMS Linerunner
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 35 },
      { stuff: Materials.AssemblyMaterialsI, count: 15 },
      { stuff: Materials.AssemblyMaterialsII, count: 5 },
    ],
    [{ stuff: SmallTrains.BMSLinerunner, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// BMS Mineseeker (Small Train Locomotive) recipes
const bmsMineseeker: IRecipe[] = [
  // Small Assembly Station: 125 x Construction Materials + 10 x Assembly Materials I + 20 x Assembly Materials II → 1 x BMS Mineseeker
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 125 },
      { stuff: Materials.AssemblyMaterialsI, count: 10 },
      { stuff: Materials.AssemblyMaterialsII, count: 20 },
    ],
    [{ stuff: SmallTrains.BMSMineseeker, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// BMS Railtruck (Small Container Car) recipes
const bmsRailtruckRecipes: IRecipe[] = [
  // Small Assembly Station: 35 x Construction Materials + 15 x Assembly Materials I + 5 x Assembly Materials II → 1 x BMS Railtruck
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 35 },
      { stuff: Materials.AssemblyMaterialsI, count: 15 },
      { stuff: Materials.AssemblyMaterialsII, count: 5 },
    ],
    [{ stuff: SmallTrains.BMSRailtruck, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// BMS Tinderbox (Small Liquid Container Car) recipes
const bmsTinderboxRecipes: IRecipe[] = [
  // Small Assembly Station: 35 x Construction Materials + 5 x Assembly Materials I + 15 x Assembly Materials II → 1 x BMS Tinderbox
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 35 },
      { stuff: Materials.AssemblyMaterialsI, count: 5 },
      { stuff: Materials.AssemblyMaterialsII, count: 15 },
    ],
    [{ stuff: SmallTrains.BMSTinderbox, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

// BMS Stowheel (Small Box Car) recipes
const bmsStowheel: IRecipe[] = [
  // Small Assembly Station: 35 x Construction Materials + 5 x Assembly Materials I + 15 x Assembly Materials II → 1 x BMS Stowheel
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 35 },
      { stuff: Materials.AssemblyMaterialsI, count: 5 },
      { stuff: Materials.AssemblyMaterialsII, count: 15 },
    ],
    [{ stuff: SmallTrains.BMSStowheel, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

export const smallTrainRecipes = new Map<string, IRecipe[]>([
  [SmallTrains.BMSLinerunner, bmsLinerunnerRecipes],
  [SmallTrains.BMSMineseeker, bmsMineseeker],
  [SmallTrains.BMSRailtruck, bmsRailtruckRecipes],
  [SmallTrains.BMSTinderbox, bmsTinderboxRecipes],
  [SmallTrains.BMSStowheel, bmsStowheel],
]);

/** Wiki types owned by this category pack. */
export const smallTrainsWikiTypes = [
  "Small Train Locomotive",
  "Small Flatbed Car",
  "Small Box Car",
  "Small Container Car",
  "Small Liquid Container Car",
] as const;

export const smallTrainsPack: VehicleCategoryPack = {
  id: "trains/smallTrains",
  names: SmallTrains,
  icons: smallTrainsIcons,
  recipes: smallTrainRecipes,
  wikiTypes: smallTrainsWikiTypes,
};
