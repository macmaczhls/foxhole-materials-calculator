/**
 * Building registry entries for Construction Yard / Small Assembly Station
 * shippable structures (emplaced weapons, containers, engineering shippables).
 */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { BuildingCategoryPack } from "./pack";
import { ProductionBuildings } from "./production";

export enum ShippableBuildings {
  // Emplaced machine guns (Construction Yard)
  LearySnareTrap20 = "Leary Snare Trap 20",
  DAE1b2Serra = 'DAE 1b-2 "Serra"',
  // Emplaced cannons (Construction Yard)
  LearyShellbore68mm = "Leary Shellbore 68mm",
  DAE1o3Polybolos = 'DAE 1o-3 "Polybolos"',
  // Emplaced artilleries (Construction Yard)
  HuberLariat120mm = "Huber Lariat 120mm",
  HuberExalt150mm = "Huber Exalt 150mm",
  ThunderboltCannon = '50-500 "Thunderbolt" Cannon',
  // Emplaced anti-aircraft (Construction Yard + Small Assembly Station)
  LearyAA70Bolas = "Leary AA-70 Bolas",
  DAE5bZeal = 'DAE 5b "Zeal"',
  // Advanced emplacements (Small Assembly Station only)
  HuberStarbreaker945mm = "Huber Starbreaker 94.5mm",
  DAE2a1Ruptura = 'DAE 2a-1 "Ruptura"',
  DAE3b2HadesNet = 'DAE 3b-2 "Hades\' Net"',
  // Engineering shippables (Construction Yard)
  ConcreteMixer = "Concrete Mixer",
  ConstructionEquipment = "Construction Equipment",
  // Shippable containers (Construction Yard)
  LiquidContainer = "Liquid Container",
  MaterialPallet = "Material Pallet",
  ResourceContainer = "Resource Container",
  ShippingContainer = "Shipping Container",
}

/** Icon map entries for shippable buildings. */
export const shippableBuildingsIcons: ReadonlyArray<readonly [string, string]> =
  [
    [ShippableBuildings.LearySnareTrap20, "EmplacedMGIcon"],
    [ShippableBuildings.DAE1b2Serra, "EmplacedInfantryCIcon"],
    [ShippableBuildings.LearyShellbore68mm, "EmplacedATIcon"],
    [ShippableBuildings.DAE1o3Polybolos, "EmplacedIndirectCIcon"],
    [ShippableBuildings.HuberLariat120mm, "EmplacedHowitzerIcon"],
    [ShippableBuildings.HuberExalt150mm, "HeavyArtilleryW"],
    [ShippableBuildings.ThunderboltCannon, "HeavyArtilleryCIcon"],
    [ShippableBuildings.LearyAA70Bolas, "EmplacedAircraftWIcon"],
    [ShippableBuildings.DAE5bZeal, "EmplacedAircraftCIcon"],
    [ShippableBuildings.HuberStarbreaker945mm, "EmplacedATLargeWIcon"],
    [ShippableBuildings.DAE2a1Ruptura, "EmplacedCannonLargeC"],
    [ShippableBuildings.DAE3b2HadesNet, "EmplacedMultiCStructureIcon"],
    [ShippableBuildings.ConcreteMixer, "ConcreteMixerIcon"],
    [ShippableBuildings.ConstructionEquipment, "ConstructionEquipment"],
    [ShippableBuildings.LiquidContainer, "FuelTankIcon"],
    [ShippableBuildings.MaterialPallet, "MaterialPlatformItemIcon"],
    [ShippableBuildings.ResourceContainer, "ResourceContainerIcon"],
    [ShippableBuildings.ShippingContainer, "ShippingContainerStructureIcon"],
  ];

function yardRecipe(
  building: ShippableBuildings,
  material: Materials,
  count: number
): IRecipe {
  return createRecipe(
    [{ stuff: material, count }],
    [{ stuff: building, count: 1 }],
    { productionSite: ProductionBuildings.ConstructionYard }
  );
}

export const shippableBuildingRecipes = new Map<string, IRecipe[]>([
  // Construction Yard: 75 x Basic Materials → 1 x Leary Snare Trap 20
  [
    ShippableBuildings.LearySnareTrap20,
    [
      yardRecipe(
        ShippableBuildings.LearySnareTrap20,
        Materials.BasicMaterials,
        75
      ),
    ],
  ],
  // Construction Yard: 100 x Basic Materials → 1 x DAE 1b-2 "Serra"
  [
    ShippableBuildings.DAE1b2Serra,
    [yardRecipe(ShippableBuildings.DAE1b2Serra, Materials.BasicMaterials, 100)],
  ],
  // Construction Yard: 150 x Basic Materials → 1 x Leary Shellbore 68mm
  [
    ShippableBuildings.LearyShellbore68mm,
    [
      yardRecipe(
        ShippableBuildings.LearyShellbore68mm,
        Materials.BasicMaterials,
        150
      ),
    ],
  ],
  // Construction Yard: 125 x Basic Materials → 1 x DAE 1o-3 "Polybolos"
  [
    ShippableBuildings.DAE1o3Polybolos,
    [
      yardRecipe(
        ShippableBuildings.DAE1o3Polybolos,
        Materials.BasicMaterials,
        125
      ),
    ],
  ],
  // Construction Yard: 35 x Refined Materials → 1 x Huber Lariat 120mm
  [
    ShippableBuildings.HuberLariat120mm,
    [
      yardRecipe(
        ShippableBuildings.HuberLariat120mm,
        Materials.RefinedMaterials,
        35
      ),
    ],
  ],
  // Construction Yard: 175 x Refined Materials → 1 x Huber Exalt 150mm
  [
    ShippableBuildings.HuberExalt150mm,
    [
      yardRecipe(
        ShippableBuildings.HuberExalt150mm,
        Materials.RefinedMaterials,
        175
      ),
    ],
  ],
  // Construction Yard: 195 x Refined Materials → 1 x 50-500 "Thunderbolt" Cannon
  [
    ShippableBuildings.ThunderboltCannon,
    [
      yardRecipe(
        ShippableBuildings.ThunderboltCannon,
        Materials.RefinedMaterials,
        195
      ),
    ],
  ],
  // Construction Yard + Small Assembly Station (Battery Line)
  [
    ShippableBuildings.LearyAA70Bolas,
    [
      yardRecipe(
        ShippableBuildings.LearyAA70Bolas,
        Materials.RefinedMaterials,
        175
      ),
      createRecipe(
        [
          { stuff: Materials.ProcessedConstructionMaterials, count: 30 },
          { stuff: Materials.AssemblyMaterialsI, count: 10 },
          { stuff: Materials.AssemblyMaterialsIV, count: 20 },
        ],
        [{ stuff: ShippableBuildings.LearyAA70Bolas, count: 1 }],
        {
          productionSite: ProductionBuildings.SmallAssemblyStation,
          powerMw: 2,
        }
      ),
    ],
  ],
  [
    ShippableBuildings.DAE5bZeal,
    [
      yardRecipe(ShippableBuildings.DAE5bZeal, Materials.RefinedMaterials, 175),
      createRecipe(
        [
          { stuff: Materials.ProcessedConstructionMaterials, count: 30 },
          { stuff: Materials.AssemblyMaterialsI, count: 10 },
          { stuff: Materials.AssemblyMaterialsIV, count: 20 },
        ],
        [{ stuff: ShippableBuildings.DAE5bZeal, count: 1 }],
        {
          productionSite: ProductionBuildings.SmallAssemblyStation,
          powerMw: 2,
        }
      ),
    ],
  ],
  // Small Assembly Station [Tank Factory]: 135 pcmats + 10 AMI + 15 AMIV → Starbreaker
  [
    ShippableBuildings.HuberStarbreaker945mm,
    [
      createRecipe(
        [
          { stuff: Materials.ProcessedConstructionMaterials, count: 135 },
          { stuff: Materials.AssemblyMaterialsI, count: 10 },
          { stuff: Materials.AssemblyMaterialsIV, count: 15 },
        ],
        [{ stuff: ShippableBuildings.HuberStarbreaker945mm, count: 1 }],
        {
          productionSite: ProductionBuildings.SmallAssemblyStation,
          powerMw: 2,
        }
      ),
    ],
  ],
  // Small Assembly Station [Tank Factory]: 135 pcmats + 10 AMI + 15 AMIV → Ruptura
  [
    ShippableBuildings.DAE2a1Ruptura,
    [
      createRecipe(
        [
          { stuff: Materials.ProcessedConstructionMaterials, count: 135 },
          { stuff: Materials.AssemblyMaterialsI, count: 10 },
          { stuff: Materials.AssemblyMaterialsIV, count: 15 },
        ],
        [{ stuff: ShippableBuildings.DAE2a1Ruptura, count: 1 }],
        {
          productionSite: ProductionBuildings.SmallAssemblyStation,
          powerMw: 2,
        }
      ),
    ],
  ],
  // Small Assembly Station [Battery Line]: 20 pcmats + 15 AMII + 3 AMIV → Hades' Net
  [
    ShippableBuildings.DAE3b2HadesNet,
    [
      createRecipe(
        [
          { stuff: Materials.ProcessedConstructionMaterials, count: 20 },
          { stuff: Materials.AssemblyMaterialsII, count: 15 },
          { stuff: Materials.AssemblyMaterialsIV, count: 3 },
        ],
        [{ stuff: ShippableBuildings.DAE3b2HadesNet, count: 1 }],
        {
          productionSite: ProductionBuildings.SmallAssemblyStation,
          powerMw: 2,
        }
      ),
    ],
  ],
  // Construction Yard: 75 x Refined Materials → 1 x Concrete Mixer
  [
    ShippableBuildings.ConcreteMixer,
    [
      yardRecipe(
        ShippableBuildings.ConcreteMixer,
        Materials.RefinedMaterials,
        75
      ),
    ],
  ],
  // Construction Yard: 50 x Refined Materials → 1 x Construction Equipment
  [
    ShippableBuildings.ConstructionEquipment,
    [
      yardRecipe(
        ShippableBuildings.ConstructionEquipment,
        Materials.RefinedMaterials,
        50
      ),
    ],
  ],
  // Construction Yard: 100 x Basic Materials → 1 x Liquid Container
  [
    ShippableBuildings.LiquidContainer,
    [
      yardRecipe(
        ShippableBuildings.LiquidContainer,
        Materials.BasicMaterials,
        100
      ),
    ],
  ],
  // Construction Yard: 25 x Basic Materials → 1 x Material Pallet
  [
    ShippableBuildings.MaterialPallet,
    [
      yardRecipe(
        ShippableBuildings.MaterialPallet,
        Materials.BasicMaterials,
        25
      ),
    ],
  ],
  // Construction Yard: 50 x Basic Materials → 1 x Resource Container
  [
    ShippableBuildings.ResourceContainer,
    [
      yardRecipe(
        ShippableBuildings.ResourceContainer,
        Materials.BasicMaterials,
        50
      ),
    ],
  ],
  // Construction Yard: 100 x Basic Materials → 1 x Shipping Container
  [
    ShippableBuildings.ShippingContainer,
    [
      yardRecipe(
        ShippableBuildings.ShippingContainer,
        Materials.BasicMaterials,
        100
      ),
    ],
  ],
]);

/** Wiki types owned by this category pack. */
export const shippableBuildingsWikiTypes = ["Player Manned Defense"] as const;

export const shippableBuildingsPack: BuildingCategoryPack = {
  id: "shippables",
  names: ShippableBuildings,
  icons: shippableBuildingsIcons,
  recipes: shippableBuildingRecipes,
  wikiTypes: shippableBuildingsWikiTypes,
};
