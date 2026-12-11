import { Liquids, Materials, RawResources } from "./models";
import { vehicleIcons } from "./vehicles";
import { buildingIcons } from "./buildings";

export { vehicleIcons, buildingIcons };

/**
 * Shared mapping of material/vehicle/building names to their icon names.
 * Icon names are used to generate Foxhole wiki URLs for consistent loading.
 * Vehicle icons live in per-category modules under `./vehicles/`.
 * Building icons live in per-category modules under `./buildings/`.
 */
export const ICONS_MAP = new Map<string, string>([
  // Materials
  [Materials.BasicMaterials, "BasicMaterialsIcon"],
  [Materials.ConstructionMaterials, "ConstructionMaterialsIcon"],
  [
    Materials.ProcessedConstructionMaterials,
    "ProcessedConstructionMaterialsIcon",
  ],
  [Materials.RefinedMaterials, "RefinedMaterialsIcon"],
  [Materials.BarbedWire, "BarbedWireMaterialItemIcon"],
  [Materials.MetalBeam, "MetalBeamMaterialItemIcon"],
  [Materials.Sandbag, "SandbagMaterialItemIcon"],
  [Materials.AssemblyMaterialsI, "AssemblyMaterials1Icon"],
  [Materials.AssemblyMaterialsII, "AssemblyMaterials2Icon"],
  [Materials.AssemblyMaterialsIII, "AssemblyMaterials3Icon"],
  [Materials.AssemblyMaterialsIV, "AssemblyMaterials4Icon"],
  [Materials.AssemblyMaterialsV, "AssemblyMaterials5Icon"],
  [Materials.SteelConstructionMaterials, "SteelConstructionMaterialsIcon"],
  [Materials.ConcreteMaterials, "ConcreteBagIcon"],
  [Materials.Pipe, "EngineRoomPipeIcon"],
  [Materials.RareAlloys, "FacilityMaterials09Icon"],
  [Materials.ThermalShielding, "FacilityMaterials11Icon"],
  [Materials.UnstableSubstances, "FacilityMaterials10Icon"],
  [Materials.FlameAmmo, "FlameAmmoIcon"],
  [Materials.NavalHullSegments, "ShipPart1"],
  [Materials.NavalShellPlating, "ShipPart2"],
  [Materials.NavalTurbineComponents, "ShipPart3"],

  // Liquids
  [Liquids.Diesel, "ResourceFuelIcon"],
  [Liquids.Petrol, "RefinedFuelIcon"],
  [Liquids.HeavyOil, "HeavyOilIcon"],
  [Liquids.Water, "WaterIcon"],
  [Liquids.EnrichedOil, "EnrichedOilIcon"],
  [Liquids.Oil, "OilIcon"],


  // Raw Resources
  [RawResources.Salvage, "SalvageIcon"],
  [RawResources.Components, "ComponentsIcon"],
  [RawResources.Coke, "CokeIcon"],
  [RawResources.DamagedComponents, "ComponentsDamagedIcon"],
  [RawResources.Coal, "CoalIcon"],
  [RawResources.Sulfur, "SulfurIcon"],
  [RawResources.RareMetal, "RareMaterialsIcon"],
  [RawResources.HeavyExplosivePowder, "HeavyExplosiveMaterialsIcon"],
  ...vehicleIcons,
  ...buildingIcons,
]);
