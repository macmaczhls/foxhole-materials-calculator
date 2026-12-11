/** Vehicle registry entries for `constructionVehicles` recipes. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { VehicleCategoryPack } from "./pack";
import { ProductionSites } from "../productionSites";

export enum ConstructionVehicles {
  BMSUniversalAssemblyRig = "BMS - Universal Assembly Rig",
  BMSFabricator = "BMS - Fabricator",
}

/** Icon map entries for constructionVehicles vehicles. */
export const constructionVehiclesIcons: ReadonlyArray<
  readonly [string, string]
> = [
  [ConstructionVehicles.BMSUniversalAssemblyRig, "ConstructionVehicleIcon"],
  [ConstructionVehicles.BMSFabricator, "AdvancedConstructionVehicleIcon"],
];

// ===== CONSTRUCTION VEHICLES =====

// BMS - Universal Assembly Rig (Construction Vehicle) recipes
const bmsUniversalAssemblyRigRecipes: IRecipe[] = [
  // Home Base/Garage production: 100 x Basic Materials → 1 x BMS - Universal Assembly Rig
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 100 }],
    [{ stuff: ConstructionVehicles.BMSUniversalAssemblyRig, count: 1 }],
    { productionSite: ProductionSites.Garage }
  ),
  // Mass Production Factory: 720 x Basic Materials → 3 crates (9 total vehicles, 3 per crate)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 720 }],
    [{ stuff: ConstructionVehicles.BMSUniversalAssemblyRig, count: 9 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 900 x Basic Materials → 4 crates (12 total vehicles, 3 per crate)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 900 }],
    [{ stuff: ConstructionVehicles.BMSUniversalAssemblyRig, count: 12 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
  // Mass Production Factory: 1050 x Basic Materials → 5 crates (15 total vehicles, 3 per crate)
  createRecipe(
    [{ stuff: Materials.BasicMaterials, count: 1050 }],
    [{ stuff: ConstructionVehicles.BMSUniversalAssemblyRig, count: 15 }],
    { productionSite: ProductionSites.MassProductionFactory }
  ),
];

// BMS - Fabricator (Advanced Construction Vehicle) recipes
const bmsFabricatorRecipes: IRecipe[] = [
  // Small Assembly Station: 10 x Processed Construction Materials + 1 x BMS - Universal Assembly Rig → 1 x BMS - Fabricator
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 10 },
      { stuff: ConstructionVehicles.BMSUniversalAssemblyRig, count: 1 },
    ],
    [{ stuff: ConstructionVehicles.BMSFabricator, count: 1 }],
    { productionSite: ProductionSites.SmallAssemblyStation, powerMw: 2 }
  ),
];

export const constructionVehicleRecipes = new Map<string, IRecipe[]>([
  [
    ConstructionVehicles.BMSUniversalAssemblyRig,
    bmsUniversalAssemblyRigRecipes,
  ],
  [ConstructionVehicles.BMSFabricator, bmsFabricatorRecipes],
]);

/** Wiki types owned by this category pack. */
export const constructionVehiclesWikiTypes = [
  "Construction Vehicle",
  "Advanced Construction Vehicle",
] as const;

export const constructionVehiclesPack: VehicleCategoryPack = {
  id: "constructionVehicles",
  names: ConstructionVehicles,
  icons: constructionVehiclesIcons,
  recipes: constructionVehicleRecipes,
  wikiTypes: constructionVehiclesWikiTypes,
};
