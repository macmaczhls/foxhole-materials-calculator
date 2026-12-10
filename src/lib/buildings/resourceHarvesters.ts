/** Building registry entries for player-built resource harvesters. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { BuildingCategoryPack } from "./pack";

export enum ResourceHarvesterBuildings {
  OilWell = "Oil Well",
  WaterPump = "Water Pump",
  StationaryHarvesterCoal = "Stationary Harvester (Coal)",
  StationaryHarvesterComponents = "Stationary Harvester (Components)",
  StationaryHarvesterSalvage = "Stationary Harvester (Salvage)",
  StationaryHarvesterSulfur = "Stationary Harvester (Sulfur)",
}

/** Icon map entries for resource harvester buildings. */
export const resourceHarvesterBuildingsIcons: ReadonlyArray<
  readonly [string, string]
> = [
  [ResourceHarvesterBuildings.OilWell, "OilWellMineIcon"],
  [ResourceHarvesterBuildings.WaterPump, "FacilityMineWaterIcon"],
  [
    ResourceHarvesterBuildings.StationaryHarvesterCoal,
    "FacilityMineResource4Icon",
  ],
  [
    ResourceHarvesterBuildings.StationaryHarvesterComponents,
    "FacilityMineResource2Icon",
  ],
  [
    ResourceHarvesterBuildings.StationaryHarvesterSalvage,
    "FacilityMineResource1Icon",
  ],
  [
    ResourceHarvesterBuildings.StationaryHarvesterSulfur,
    "FacilityMineResource3Icon",
  ],
];

function constructionRecipe(
  building: ResourceHarvesterBuildings,
  material: Materials,
  count: number
): IRecipe[] {
  return [
    createRecipe(
      [{ stuff: material, count }],
      [{ stuff: building, count: 1 }]
    ),
  ];
}

export const resourceHarvesterBuildingRecipes = new Map<string, IRecipe[]>([
  // Construction Vehicle: 35 x Construction Materials → 1 x Oil Well
  [
    ResourceHarvesterBuildings.OilWell,
    constructionRecipe(
      ResourceHarvesterBuildings.OilWell,
      Materials.ConstructionMaterials,
      35
    ),
  ],
  // Construction Vehicle: 35 x Construction Materials → 1 x Water Pump
  [
    ResourceHarvesterBuildings.WaterPump,
    constructionRecipe(
      ResourceHarvesterBuildings.WaterPump,
      Materials.ConstructionMaterials,
      35
    ),
  ],
  // Construction Vehicle: 175 x Construction Materials → 1 x Stationary Harvester (Coal)
  [
    ResourceHarvesterBuildings.StationaryHarvesterCoal,
    constructionRecipe(
      ResourceHarvesterBuildings.StationaryHarvesterCoal,
      Materials.ConstructionMaterials,
      175
    ),
  ],
  // Construction Vehicle: 45 x Processed Construction Materials → 1 x Stationary Harvester (Components)
  [
    ResourceHarvesterBuildings.StationaryHarvesterComponents,
    constructionRecipe(
      ResourceHarvesterBuildings.StationaryHarvesterComponents,
      Materials.ProcessedConstructionMaterials,
      45
    ),
  ],
  // Construction Vehicle: 150 x Construction Materials → 1 x Stationary Harvester (Salvage)
  [
    ResourceHarvesterBuildings.StationaryHarvesterSalvage,
    constructionRecipe(
      ResourceHarvesterBuildings.StationaryHarvesterSalvage,
      Materials.ConstructionMaterials,
      150
    ),
  ],
  // Construction Vehicle: 45 x Processed Construction Materials → 1 x Stationary Harvester (Sulfur)
  [
    ResourceHarvesterBuildings.StationaryHarvesterSulfur,
    constructionRecipe(
      ResourceHarvesterBuildings.StationaryHarvesterSulfur,
      Materials.ProcessedConstructionMaterials,
      45
    ),
  ],
]);

/** Wiki types owned by this category pack. */
export const resourceHarvesterBuildingsWikiTypes = [
  "Resource Harvester",
] as const;

export const resourceHarvesterBuildingsPack: BuildingCategoryPack = {
  id: "resourceHarvesters",
  names: ResourceHarvesterBuildings,
  icons: resourceHarvesterBuildingsIcons,
  recipes: resourceHarvesterBuildingRecipes,
  wikiTypes: resourceHarvesterBuildingsWikiTypes,
};
