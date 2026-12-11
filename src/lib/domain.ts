/**
 * Core Stuff / Recipe domain types and non-vehicle material enums.
 * Kept free of vehicle category imports so vehicle packs can depend on this
 * module without cycling through models → vehicles.
 */

export interface Stuff {
  name: string;
}

export interface RecipeEntity {
  stuff: string;
  count: number;
}

export interface IRecipe {
  id: number;
  required: RecipeEntity[];
  produced: RecipeEntity[];
  /**
   * Building or facility where this craft runs (e.g. Garage, Mass Production
   * Factory). Optional — unset for gathering / construction / unannotated
   * recipes.
   */
  productionSite?: string;
  /**
   * Facility power draw in MW while this order runs (wiki `InputPower`).
   * Omit or 0 when the craft does not draw facility power.
   */
  powerMw?: number;
  /**
   * Facility power **generated** in MW while this order runs (generator fuel
   * recipes). Omit when the recipe does not supply power.
   */
  outputPowerMw?: number;
}

/** Optional metadata when creating a recipe (kept as a bag for future fields). */
export type CreateRecipeOptions = {
  productionSite?: string;
  /** MW drawn while this order runs (wiki InputPower). Omit/0 = none. */
  powerMw?: number;
  /** MW generated while this order runs (wiki power production). Omit/0 = none. */
  outputPowerMw?: number;
};

export interface RecipeTree {
  stuff: string;
  selectedRecipe: IRecipe;
  recipes: IRecipe[];
  required: RecipeTree[];
}

export enum Materials {
  BasicMaterials = "Basic Materials",
  ConstructionMaterials = "Construction Materials",
  ProcessedConstructionMaterials = "Processed Construction Materials",
  RefinedMaterials = "Refined Materials",
  BarbedWire = "Barbed Wire",
  MetalBeam = "Metal Beam Wire",
  Sandbag = "Sandbag",
  SteelConstructionMaterials = "Steel Construction Materials",
  ConcreteMaterials = "Concrete Materials",
  Pipe = "Pipe",
  RareAlloys = "Rare Alloys",
  ThermalShielding = "Thermal Shielding",
  UnstableSubstances = "Unstable Substances",
  FlameAmmo = "Flame Ammo",
  AssemblyMaterialsI = "Assembly Materials I",
  AssemblyMaterialsII = "Assembly Materials II",
  AssemblyMaterialsIII = "Assembly Materials III",
  AssemblyMaterialsIV = "Assembly Materials IV",
  AssemblyMaterialsV = "Assembly Materials V",
  NavalHullSegments = "Naval Hull Segments",
  NavalShellPlating = "Naval Shell Plating",
  NavalTurbineComponents = "Naval Turbine Components",
}

export enum Liquids {
  Diesel = "Diesel",
  Petrol = "Petrol",
  HeavyOil = "Heavy Oil",
  Water = "Water",
  EnrichedOil = "Enriched Oil",
  Oil = "Oil",
}

/** Liquid can capacities in liters. */
export const LIQUID_CAN_CAPACITIES: Record<string, number> = {
  [Liquids.Diesel]: 100,
  [Liquids.Petrol]: 50,
  [Liquids.HeavyOil]: 30,
  [Liquids.Water]: 50,
  [Liquids.EnrichedOil]: 30,
  [Liquids.Oil]: 50,
};

/** Calculate number of cans needed for a liquid volume. */
export function calculateCanCount(liquidName: string, liters: number): number {
  const capacity = LIQUID_CAN_CAPACITIES[liquidName];
  if (!capacity) {
    return 0;
  }
  return Math.ceil(liters / capacity);
}

export enum RawResources {
  Salvage = "Salvage",
  Components = "Components",
  Coke = "Coke",
  DamagedComponents = "Damaged Components",
  Coal = "Coal",
  Sulfur = "Sulfur",
  RareMetal = "Rare Metal",
  HeavyExplosivePowder = "Heavy Explosive Powder",
}
