import { Materials, RawResources, IRecipe } from "../models";
import { ProductionSites } from "../productionSites";
import { createRecipe } from "./base";

const basicMaterialsRecipes: IRecipe[] = [
  // Refinery: 2 x Salvage → 1 x Basic Materials (no facility power)
  createRecipe(
    [{ stuff: RawResources.Salvage, count: 2 }],
    [{ stuff: Materials.BasicMaterials, count: 1 }],
    { productionSite: ProductionSites.Refinery }
  ),
];

const constructionMaterialsRecipes: IRecipe[] = [
  // Materials Factory: 10 x Salvage → 1 x Construction Materials (2 MW)
  createRecipe(
    [{ stuff: RawResources.Salvage, count: 10 }],
    [{ stuff: Materials.ConstructionMaterials, count: 1 }],
    { productionSite: ProductionSites.MaterialsFactory, powerMw: 2 }
  ),
  // Materials Factory [Assembly Bay]: 25 x Salvage → CM + Barbed Wire (2 MW)
  createRecipe(
    [{ stuff: RawResources.Salvage, count: 25 }],
    [
      { stuff: Materials.ConstructionMaterials, count: 1 },
      { stuff: Materials.BarbedWire, count: 5 },
    ],
    { productionSite: ProductionSites.MaterialsFactory, powerMw: 2 }
  ),
  // Materials Factory [Metal Press]: Petrol + Salvage → 3 x CM (4 MW)
  createRecipe(
    [
      { stuff: "Petrol", count: 25 },
      { stuff: RawResources.Salvage, count: 10 },
    ],
    [{ stuff: Materials.ConstructionMaterials, count: 3 }],
    { productionSite: ProductionSites.MaterialsFactory, powerMw: 4 }
  ),
  // Materials Factory [Assembly Bay]: 25 x Salvage → CM + Metal Beam (2 MW)
  createRecipe(
    [{ stuff: RawResources.Salvage, count: 25 }],
    [
      { stuff: Materials.ConstructionMaterials, count: 1 },
      { stuff: Materials.MetalBeam, count: 1 },
    ],
    { productionSite: ProductionSites.MaterialsFactory, powerMw: 2 }
  ),
  // Materials Factory [Assembly Bay]: 25 x Salvage → CM + Sandbag (2 MW)
  createRecipe(
    [{ stuff: RawResources.Salvage, count: 25 }],
    [
      { stuff: Materials.ConstructionMaterials, count: 1 },
      { stuff: Materials.Sandbag, count: 1 },
    ],
    { productionSite: ProductionSites.MaterialsFactory, powerMw: 2 }
  ),
  // Materials Factory [Smelter]: Salvage + Coke → 3 x CM (4 MW)
  createRecipe(
    [
      { stuff: RawResources.Salvage, count: 15 },
      { stuff: RawResources.Coke, count: 25 },
    ],
    [{ stuff: Materials.ConstructionMaterials, count: 3 }],
    { productionSite: ProductionSites.MaterialsFactory, powerMw: 4 }
  ),
];

const processedConstructionMaterialsRecipes: IRecipe[] = [
  // Metalworks Factory: CM + Components → 1 x PCM (5 MW)
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 3 },
      { stuff: RawResources.Components, count: 20 },
    ],
    [{ stuff: Materials.ProcessedConstructionMaterials, count: 1 }],
    { productionSite: ProductionSites.MetalworksFactory, powerMw: 5 }
  ),
  // Metalworks Factory [Blast Furnace]: CM + Components + Heavy Oil → 3 x PCM (8 MW)
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 3 },
      { stuff: RawResources.Components, count: 55 },
      { stuff: "Heavy Oil", count: 55 },
    ],
    [{ stuff: Materials.ProcessedConstructionMaterials, count: 3 }],
    { productionSite: ProductionSites.MetalworksFactory, powerMw: 8 }
  ),
  // Metalworks Factory [Recycler]: CM + Metal Beam + Heavy Oil → 1 x PCM (8 MW)
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 15 },
      { stuff: Materials.MetalBeam, count: 1 },
      { stuff: "Heavy Oil", count: 10 },
    ],
    [{ stuff: Materials.ProcessedConstructionMaterials, count: 1 }],
    { productionSite: ProductionSites.MetalworksFactory, powerMw: 8 }
  ),
];

const refinedMaterialsRecipes: IRecipe[] = [
  // Local inputs (PCM + Components) do not match a single Cargo Production row;
  // leave site/power unset until reconciled with wiki.
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 3 },
      { stuff: RawResources.Components, count: 20 },
    ],
    [{ stuff: Materials.RefinedMaterials, count: 1 }]
  ),
];

const metalBeamsRecipes: IRecipe[] = [
  // Materials Factory [Assembly Bay]: Salvage → Metal Beam + CM (2 MW)
  createRecipe(
    [{ stuff: RawResources.Salvage, count: 25 }],
    [
      { stuff: Materials.MetalBeam, count: 1 },
      { stuff: Materials.ConstructionMaterials, count: 1 },
    ],
    { productionSite: ProductionSites.MaterialsFactory, powerMw: 2 }
  ),
];

const barbedWireRecipes: IRecipe[] = [
  // Materials Factory [Assembly Bay]: Salvage → Barbed Wire + CM (2 MW)
  createRecipe(
    [{ stuff: RawResources.Salvage, count: 25 }],
    [
      { stuff: Materials.BarbedWire, count: 5 },
      { stuff: Materials.ConstructionMaterials, count: 1 },
    ],
    { productionSite: ProductionSites.MaterialsFactory, powerMw: 2 }
  ),
];

const sandbagRecipes: IRecipe[] = [
  // Materials Factory [Assembly Bay]: Salvage → Sandbag + CM (2 MW)
  createRecipe(
    [{ stuff: RawResources.Salvage, count: 15 }],
    [
      { stuff: Materials.Sandbag, count: 5 },
      { stuff: Materials.ConstructionMaterials, count: 1 },
    ],
    { productionSite: ProductionSites.MaterialsFactory, powerMw: 2 }
  ),
];

const steelConstructionMaterialsRecipes: IRecipe[] = [
  // Metalworks Factory [Engineering Station]: PCM + Coke + Sulfur + Heavy Oil (9 MW)
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 3 },
      { stuff: RawResources.Coke, count: 200 },
      { stuff: RawResources.Sulfur, count: 65 },
      { stuff: "Heavy Oil", count: 35 },
    ],
    [{ stuff: Materials.SteelConstructionMaterials, count: 1 }],
    { productionSite: ProductionSites.MetalworksFactory, powerMw: 9 }
  ),
  // Metalworks Factory [Engineering Station]: PCM + Coke + Enriched Oil + Water (12 MW)
  createRecipe(
    [
      { stuff: Materials.ProcessedConstructionMaterials, count: 9 },
      { stuff: RawResources.Coke, count: 375 },
      { stuff: "Enriched Oil", count: 90 },
      { stuff: "Water", count: 100 },
    ],
    [{ stuff: Materials.SteelConstructionMaterials, count: 3 }],
    { productionSite: ProductionSites.MetalworksFactory, powerMw: 12 }
  ),
];

const concreteMaterialsRecipes: IRecipe[] = [
  // Coal Refinery [Advanced Coal Liquefier]: Coal + Water → Concrete + Sulfur + Oil (6 MW)
  createRecipe(
    [
      { stuff: RawResources.Coal, count: 300 },
      { stuff: "Water", count: 100 },
    ],
    [
      { stuff: Materials.ConcreteMaterials, count: 1 },
      { stuff: RawResources.Sulfur, count: 15 },
      { stuff: "Oil", count: 100 },
    ],
    { productionSite: ProductionSites.CoalRefinery, powerMw: 6 }
  ),
  // Coal Refinery [Coal Liquefier]: Coal + Water → Concrete + Sulfur + Oil (6 MW)
  createRecipe(
    [
      { stuff: RawResources.Coal, count: 300 },
      { stuff: "Water", count: 50 },
    ],
    [
      { stuff: Materials.ConcreteMaterials, count: 1 },
      { stuff: RawResources.Sulfur, count: 10 },
      { stuff: "Oil", count: 50 },
    ],
    { productionSite: ProductionSites.CoalRefinery, powerMw: 6 }
  ),
  // Concrete Mixer: Components → Concrete (no facility power; mixer not in ProductionSites)
  createRecipe(
    [{ stuff: RawResources.Components, count: 20 }],
    [{ stuff: Materials.ConcreteMaterials, count: 1 }]
  ),
];

const pipeRecipes: IRecipe[] = [
  // Metalworks Factory: PCM → Pipe (5 MW)
  createRecipe(
    [{ stuff: Materials.ProcessedConstructionMaterials, count: 3 }],
    [{ stuff: Materials.Pipe, count: 1 }],
    { productionSite: ProductionSites.MetalworksFactory, powerMw: 5 }
  ),
];

const rareAlloysRecipes: IRecipe[] = [
  // Metalworks Factory [Blast Furnace]: Rare Metal + PCM + Coke (10 MW)
  createRecipe(
    [
      { stuff: RawResources.RareMetal, count: 20 },
      { stuff: Materials.ProcessedConstructionMaterials, count: 5 },
      { stuff: RawResources.Coke, count: 60 },
    ],
    [{ stuff: Materials.RareAlloys, count: 1 }],
    { productionSite: ProductionSites.MetalworksFactory, powerMw: 10 }
  ),
];

const thermalShieldingRecipes: IRecipe[] = [
  // Ammunition Factory: CM + AM IV → Thermal Shielding (4 MW)
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 2 },
      { stuff: Materials.AssemblyMaterialsIV, count: 5 },
    ],
    [{ stuff: Materials.ThermalShielding, count: 1 }],
    { productionSite: ProductionSites.AmmunitionFactory, powerMw: 4 }
  ),
];

const unstableSubstancesRecipes: IRecipe[] = [
  // Ammunition Factory [Rocket Battery Workshop]: Flame Ammo + HEP (5 MW)
  createRecipe(
    [
      { stuff: Materials.FlameAmmo, count: 3 },
      { stuff: RawResources.HeavyExplosivePowder, count: 8 },
    ],
    [{ stuff: Materials.UnstableSubstances, count: 1 }],
    { productionSite: ProductionSites.AmmunitionFactory, powerMw: 5 }
  ),
];

const flameAmmoRecipes: IRecipe[] = [
  // Ammunition Factory: CM + HEP → Flame Ammo (4 MW)
  createRecipe(
    [
      { stuff: Materials.ConstructionMaterials, count: 1 },
      { stuff: RawResources.HeavyExplosivePowder, count: 4 },
    ],
    [{ stuff: Materials.FlameAmmo, count: 1 }],
    { productionSite: ProductionSites.AmmunitionFactory, powerMw: 4 }
  ),
];

export const constructionMaterialRecipes = new Map<string, IRecipe[]>([
  [Materials.BasicMaterials, basicMaterialsRecipes],
  [Materials.ConstructionMaterials, constructionMaterialsRecipes],
  [
    Materials.ProcessedConstructionMaterials,
    processedConstructionMaterialsRecipes,
  ],
  [Materials.RefinedMaterials, refinedMaterialsRecipes],
  [Materials.BarbedWire, barbedWireRecipes],
  [Materials.MetalBeam, metalBeamsRecipes],
  [Materials.Sandbag, sandbagRecipes],
  [Materials.SteelConstructionMaterials, steelConstructionMaterialsRecipes],
  [Materials.ConcreteMaterials, concreteMaterialsRecipes],
  [Materials.Pipe, pipeRecipes],
  [Materials.RareAlloys, rareAlloysRecipes],
  [Materials.ThermalShielding, thermalShieldingRecipes],
  [Materials.UnstableSubstances, unstableSubstancesRecipes],
  [Materials.FlameAmmo, flameAmmoRecipes],
]);
