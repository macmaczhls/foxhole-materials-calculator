/**
 * Hard-defence foundational segments (bunker / trench tiers).
 *
 * Flat construction costs only — each tier is standalone Stuff.
 * No T1→T2 upgrade recipes and no garrison / modification upgrade graph.
 *
 * Wiki costs (Cargo `structures`, v1.68): T1 dug with Shovel (no materials);
 * T2 Hammer + Basic Materials; T3 Concrete Materials.
 */
import { IRecipe, Materials } from "../domain";
import { createEmptyRecipe, createRecipe } from "../recipes/base";
import { BuildingCategoryPack } from "./pack";

export enum HardDefenceBuildings {
  BunkerTier1 = "Bunker (Tier 1)",
  BunkerTier2 = "Bunker (Tier 2)",
  BunkerTier3 = "Bunker (Tier 3)",
  BunkerCornerTier1 = "Bunker Corner (Tier 1)",
  BunkerCornerTier2 = "Bunker Corner (Tier 2)",
  BunkerCornerTier3 = "Bunker Corner (Tier 3)",
  TrenchTier1 = "Trench (Tier 1)",
  TrenchTier2 = "Trench (Tier 2)",
  TrenchTier3 = "Trench (Tier 3)",
  TrenchConnectorTier1 = "Trench Connector (Tier 1)",
  TrenchConnectorTier2 = "Trench Connector (Tier 2)",
  TrenchConnectorTier3 = "Trench Connector (Tier 3)",
  TrenchEmplacementTier1 = "Trench Emplacement (Tier 1)",
  TrenchEmplacementTier2 = "Trench Emplacement (Tier 2)",
  TrenchEmplacementTier3 = "Trench Emplacement (Tier 3)",
  TrenchIntersectionTier1 = "Trench Intersection (Tier 1)",
  TrenchIntersectionTier2 = "Trench Intersection (Tier 2)",
  TrenchIntersectionTier3 = "Trench Intersection (Tier 3)",
}

/** Icon map entries for hard-defence buildings (wiki Cargo `image` basename). */
export const hardDefenceBuildingsIcons: ReadonlyArray<
  readonly [string, string]
> = [
  [HardDefenceBuildings.BunkerTier1, "FortT1Icon"],
  [HardDefenceBuildings.BunkerTier2, "FortT2Icon"],
  [HardDefenceBuildings.BunkerTier3, "FortT3Icon"],
  [HardDefenceBuildings.BunkerCornerTier1, "FortT1CornerIcon"],
  [HardDefenceBuildings.BunkerCornerTier2, "FortT2CornerIcon"],
  [HardDefenceBuildings.BunkerCornerTier3, "FortT3CornerIcon"],
  [HardDefenceBuildings.TrenchTier1, "TrenchT1Icon"],
  [HardDefenceBuildings.TrenchTier2, "TrenchT2Icon"],
  [HardDefenceBuildings.TrenchTier3, "TrenchT3Icon"],
  [HardDefenceBuildings.TrenchConnectorTier1, "TrenchT1ConnectorIcon"],
  [HardDefenceBuildings.TrenchConnectorTier2, "TrenchT2ConnectorIcon"],
  [HardDefenceBuildings.TrenchConnectorTier3, "TrenchT3ConnectorIcon"],
  [HardDefenceBuildings.TrenchEmplacementTier1, "TrenchT1EmplacementIcon"],
  [HardDefenceBuildings.TrenchEmplacementTier2, "TrenchT2EmplacementIcon"],
  [HardDefenceBuildings.TrenchEmplacementTier3, "TrenchT3EmplacementIcon"],
  [HardDefenceBuildings.TrenchIntersectionTier1, "TrenchT1IntIcon"],
  [HardDefenceBuildings.TrenchIntersectionTier2, "TrenchT2IntIcon"],
  [HardDefenceBuildings.TrenchIntersectionTier3, "TrenchT3IntIcon"],
];

function constructionRecipe(
  building: HardDefenceBuildings,
  material: string,
  count: number
): IRecipe[] {
  return [
    createRecipe([{ stuff: material, count }], [{ stuff: building, count: 1 }]),
  ];
}

function shovelRecipe(building: HardDefenceBuildings): IRecipe[] {
  return [createEmptyRecipe(building)];
}

export const hardDefenceBuildingRecipes = new Map<string, IRecipe[]>([
  // Shovel dig — no materials
  [
    HardDefenceBuildings.BunkerTier1,
    shovelRecipe(HardDefenceBuildings.BunkerTier1),
  ],
  // Hammer: 75 × Basic Materials → 1 × Bunker (Tier 2)
  [
    HardDefenceBuildings.BunkerTier2,
    constructionRecipe(
      HardDefenceBuildings.BunkerTier2,
      Materials.BasicMaterials,
      75
    ),
  ],
  // Concrete: 15 × Concrete Materials → 1 × Bunker (Tier 3)
  [
    HardDefenceBuildings.BunkerTier3,
    constructionRecipe(
      HardDefenceBuildings.BunkerTier3,
      Materials.ConcreteMaterials,
      15
    ),
  ],
  [
    HardDefenceBuildings.BunkerCornerTier1,
    shovelRecipe(HardDefenceBuildings.BunkerCornerTier1),
  ],
  [
    HardDefenceBuildings.BunkerCornerTier2,
    constructionRecipe(
      HardDefenceBuildings.BunkerCornerTier2,
      Materials.BasicMaterials,
      75
    ),
  ],
  [
    HardDefenceBuildings.BunkerCornerTier3,
    constructionRecipe(
      HardDefenceBuildings.BunkerCornerTier3,
      Materials.ConcreteMaterials,
      15
    ),
  ],
  [
    HardDefenceBuildings.TrenchTier1,
    shovelRecipe(HardDefenceBuildings.TrenchTier1),
  ],
  [
    HardDefenceBuildings.TrenchTier2,
    constructionRecipe(
      HardDefenceBuildings.TrenchTier2,
      Materials.BasicMaterials,
      50
    ),
  ],
  [
    HardDefenceBuildings.TrenchTier3,
    constructionRecipe(
      HardDefenceBuildings.TrenchTier3,
      Materials.ConcreteMaterials,
      10
    ),
  ],
  [
    HardDefenceBuildings.TrenchConnectorTier1,
    shovelRecipe(HardDefenceBuildings.TrenchConnectorTier1),
  ],
  [
    HardDefenceBuildings.TrenchConnectorTier2,
    constructionRecipe(
      HardDefenceBuildings.TrenchConnectorTier2,
      Materials.BasicMaterials,
      60
    ),
  ],
  [
    HardDefenceBuildings.TrenchConnectorTier3,
    constructionRecipe(
      HardDefenceBuildings.TrenchConnectorTier3,
      Materials.ConcreteMaterials,
      15
    ),
  ],
  [
    HardDefenceBuildings.TrenchEmplacementTier1,
    shovelRecipe(HardDefenceBuildings.TrenchEmplacementTier1),
  ],
  [
    HardDefenceBuildings.TrenchEmplacementTier2,
    constructionRecipe(
      HardDefenceBuildings.TrenchEmplacementTier2,
      Materials.BasicMaterials,
      50
    ),
  ],
  [
    HardDefenceBuildings.TrenchEmplacementTier3,
    constructionRecipe(
      HardDefenceBuildings.TrenchEmplacementTier3,
      Materials.ConcreteMaterials,
      10
    ),
  ],
  [
    HardDefenceBuildings.TrenchIntersectionTier1,
    shovelRecipe(HardDefenceBuildings.TrenchIntersectionTier1),
  ],
  [
    HardDefenceBuildings.TrenchIntersectionTier2,
    constructionRecipe(
      HardDefenceBuildings.TrenchIntersectionTier2,
      Materials.BasicMaterials,
      50
    ),
  ],
  [
    HardDefenceBuildings.TrenchIntersectionTier3,
    constructionRecipe(
      HardDefenceBuildings.TrenchIntersectionTier3,
      Materials.ConcreteMaterials,
      10
    ),
  ],
]);

/**
 * Hard defence is Cargo `Passive Defense` like field defence. Leave wikiTypes
 * empty so the collector keeps that type mapped to `defence.ts` (field pack).
 */
export const hardDefenceBuildingsWikiTypes = [] as const;

export const hardDefenceBuildingsPack: BuildingCategoryPack = {
  id: "hardDefence",
  names: HardDefenceBuildings,
  icons: hardDefenceBuildingsIcons,
  recipes: hardDefenceBuildingRecipes,
  wikiTypes: hardDefenceBuildingsWikiTypes,
};
