import { Liquids, RawResources } from "./domain";
import { ProductionBuildings } from "./buildings/production";

/**
 * Rated MW for a desired Diesel Power Plant / Power Station row.
 * Matches the wiki base fuel line for that plant (construction recipes stay
 * construction-only — fuel lines are not alternate crafts of the building).
 */
export const GENERATOR_DEFAULT_OUTPUT_MW: Readonly<Record<string, number>> = {
  [ProductionBuildings.DieselPowerPlant]: 5,
  [ProductionBuildings.PowerStation]: 10,
};

/** Wiki Facility Power fuel line (reference data — not a building craft recipe). */
export type GeneratorFuelLine = {
  site: string;
  /** Upgrade module name when the line needs one; omit for base recipes. */
  upgrade?: string;
  required: ReadonlyArray<{ stuff: string; count: number }>;
  /** By-products other than Facility Power (e.g. Sulfur). */
  producedExtras?: ReadonlyArray<{ stuff: string; count: number }>;
  outputPowerMw: number;
};

/**
 * Wiki generator fuel lines. Kept outside building recipe maps so selecting a
 * plant in the calculator always means construction BOM, not a fuel cycle.
 */
export const GENERATOR_FUEL_LINES: readonly GeneratorFuelLine[] = [
  {
    site: ProductionBuildings.DieselPowerPlant,
    required: [{ stuff: Liquids.Diesel, count: 25 }],
    outputPowerMw: 5,
  },
  {
    site: ProductionBuildings.DieselPowerPlant,
    upgrade: "Petrol Power Plant",
    required: [{ stuff: Liquids.Petrol, count: 50 }],
    outputPowerMw: 12,
  },
  {
    site: ProductionBuildings.DieselPowerPlant,
    upgrade: "Coal Power Plant",
    required: [{ stuff: RawResources.Coal, count: 60 }],
    outputPowerMw: 5,
  },
  {
    site: ProductionBuildings.PowerStation,
    required: [
      { stuff: RawResources.Coal, count: 30 },
      { stuff: Liquids.Water, count: 1 },
    ],
    outputPowerMw: 10,
  },
  {
    site: ProductionBuildings.PowerStation,
    required: [{ stuff: Liquids.Oil, count: 50 }],
    outputPowerMw: 10,
  },
  {
    site: ProductionBuildings.PowerStation,
    upgrade: "Sulfuric Reactor",
    required: [
      { stuff: RawResources.Coke, count: 30 },
      { stuff: Liquids.Water, count: 1 },
    ],
    producedExtras: [{ stuff: RawResources.Sulfur, count: 5 }],
    outputPowerMw: 16,
  },
  {
    site: ProductionBuildings.PowerStation,
    upgrade: "Sulfuric Reactor",
    required: [{ stuff: Liquids.HeavyOil, count: 50 }],
    producedExtras: [{ stuff: RawResources.Sulfur, count: 5 }],
    outputPowerMw: 16,
  },
];

export function isGeneratorBuilding(stuff: string): boolean {
  return Object.prototype.hasOwnProperty.call(
    GENERATOR_DEFAULT_OUTPUT_MW,
    stuff
  );
}
