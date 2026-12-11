import { availableVehicleMaterials, Vehicles } from "./vehicles";
import { availableBuildingMaterials, Buildings } from "./buildings";

export { availableVehicleMaterials, Vehicles };
export { availableBuildingMaterials, Buildings };

export type {
  Stuff,
  RecipeEntity,
  IRecipe,
  RecipeTree,
  CreateRecipeOptions,
} from "./domain";
export {
  Materials,
  Liquids,
  LIQUID_CAN_CAPACITIES,
  calculateCanCount,
  RawResources,
} from "./domain";

import { Stuff, Materials, Liquids, RawResources } from "./domain";

/**
 * Full stuff catalog for search / inventory UI.
 * Vehicle and building entries come from pack name registries via collectors
 * (derived once — no per-category materials arrays).
 */
export const availableMaterials: Stuff[] = [
  { name: RawResources.Salvage },
  { name: RawResources.Components },
  { name: RawResources.Coke },
  { name: Materials.ConstructionMaterials },
  { name: Materials.ProcessedConstructionMaterials },
  { name: Materials.RefinedMaterials },
  { name: Materials.BarbedWire },
  { name: Materials.MetalBeam },
  { name: Materials.Sandbag },
  { name: Materials.AssemblyMaterialsI },
  { name: Materials.AssemblyMaterialsII },
  { name: Materials.AssemblyMaterialsIII },
  { name: Materials.AssemblyMaterialsIV },
  { name: Materials.AssemblyMaterialsV },
  { name: Materials.SteelConstructionMaterials },
  { name: Materials.ConcreteMaterials },
  { name: Materials.Pipe },
  { name: Materials.RareAlloys },
  { name: Materials.ThermalShielding },
  { name: Materials.UnstableSubstances },
  { name: Materials.FlameAmmo },
  { name: Materials.NavalHullSegments },
  { name: Materials.NavalShellPlating },
  { name: Materials.NavalTurbineComponents },
  { name: Liquids.Diesel },
  { name: Liquids.Petrol },
  { name: Liquids.HeavyOil },
  { name: Liquids.Water },
  { name: Liquids.EnrichedOil },
  { name: Liquids.Oil },

  ...availableVehicleMaterials,
  ...availableBuildingMaterials,
];

export const stuffList: Stuff[] = availableMaterials;

// Item grouping for search panel
export enum ItemGroup {
  Vehicle = "Vehicle",
  Building = "Building",
  Components = "Components",
  RawResources = "Raw Resources",
}

export interface GroupedStuff {
  group: ItemGroup;
  items: Stuff[];
}

/** Categorize an item into its appropriate group. */
export function getItemGroup(itemName: string): ItemGroup {
  if (Object.values(Vehicles).includes(itemName as Vehicles)) {
    return ItemGroup.Vehicle;
  }

  if (Object.values(Buildings).includes(itemName as Buildings)) {
    return ItemGroup.Building;
  }

  if (itemName === RawResources.Components || itemName === RawResources.Coke) {
    return ItemGroup.RawResources;
  }

  return ItemGroup.Components;
}

/** Create grouped and ordered list of items. */
export function createGroupedStuffList(): GroupedStuff[] {
  const groups = new Map<ItemGroup, Stuff[]>();

  groups.set(ItemGroup.Vehicle, []);
  groups.set(ItemGroup.Building, []);
  groups.set(ItemGroup.Components, []);
  groups.set(ItemGroup.RawResources, []);

  availableMaterials.forEach((item) => {
    const group = getItemGroup(item.name);
    groups.get(group)!.push(item);
  });

  return [
    { group: ItemGroup.Vehicle, items: groups.get(ItemGroup.Vehicle)! },
    { group: ItemGroup.Building, items: groups.get(ItemGroup.Building)! },
    { group: ItemGroup.Components, items: groups.get(ItemGroup.Components)! },
    {
      group: ItemGroup.RawResources,
      items: groups.get(ItemGroup.RawResources)!,
    },
  ];
}

export const groupedStuffList: GroupedStuff[] = createGroupedStuffList();
