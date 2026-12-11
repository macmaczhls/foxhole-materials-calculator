import { Materials, RawResources, IRecipe } from "../models";
import { ProductionSites } from "../productionSites";
import { createRecipe } from "./base";

const assemblyMaterialsIRecipes: IRecipe[] = [
  // Materials Factory [Forge]: Salvage + Coke → AM I (2 MW)
  createRecipe(
    [
      { stuff: RawResources.Salvage, count: 15 },
      { stuff: RawResources.Coke, count: 75 },
    ],
    [{ stuff: Materials.AssemblyMaterialsI, count: 1 }],
    { productionSite: ProductionSites.MaterialsFactory, powerMw: 2 }
  ),
];

const assemblyMaterialsIIRecipes: IRecipe[] = [
  // Materials Factory [Forge]: Salvage + Petrol → AM II (2 MW)
  createRecipe(
    [
      { stuff: RawResources.Salvage, count: 15 },
      { stuff: "Petrol", count: 50 },
    ],
    [{ stuff: Materials.AssemblyMaterialsII, count: 1 }],
    { productionSite: ProductionSites.MaterialsFactory, powerMw: 2 }
  ),
];

const assemblyMaterialsIIIRecipes: IRecipe[] = [
  // Metalworks Factory [Blast Furnace]: CM + Sulfur → AM III (5 MW)
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 3 },
      { stuff: RawResources.Sulfur, count: 20 },
    ],
    [{ stuff: Materials.AssemblyMaterialsIII, count: 1 }],
    { productionSite: ProductionSites.MetalworksFactory, powerMw: 5 }
  ),
];

const assemblyMaterialsIVRecipes: IRecipe[] = [
  // Metalworks Factory [Blast Furnace]: PCM + Heavy Oil → AM IV (5 MW)
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 1 },
      { stuff: "Heavy Oil", count: 66 },
    ],
    [{ stuff: Materials.AssemblyMaterialsIV, count: 1 }],
    { productionSite: ProductionSites.MetalworksFactory, powerMw: 5 }
  ),
];

const assemblyMaterialsVRecipes: IRecipe[] = [
  // Metalworks Factory [Engineering Station]: Steel CM + Coke + AM I/II (8 MW)
  createRecipe(
    [
      { stuff: Materials.SteelConstructionMaterials, count: 3 },
      { stuff: RawResources.Coke, count: 245 },
      { stuff: Materials.AssemblyMaterialsI, count: 10 },
      { stuff: Materials.AssemblyMaterialsII, count: 10 },
    ],
    [{ stuff: Materials.AssemblyMaterialsV, count: 1 }],
    { productionSite: ProductionSites.MetalworksFactory, powerMw: 8 }
  ),
];

export const assemblyMaterialRecipes = new Map<string, IRecipe[]>([
  [Materials.AssemblyMaterialsI, assemblyMaterialsIRecipes],
  [Materials.AssemblyMaterialsII, assemblyMaterialsIIRecipes],
  [Materials.AssemblyMaterialsIII, assemblyMaterialsIIIRecipes],
  [Materials.AssemblyMaterialsIV, assemblyMaterialsIVRecipes],
  [Materials.AssemblyMaterialsV, assemblyMaterialsVRecipes],
]);
