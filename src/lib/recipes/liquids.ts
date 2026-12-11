import { Liquids, RawResources, IRecipe } from "../models";
import { ProductionSites } from "../productionSites";
import { createRecipe, createEmptyRecipe } from "./base";

const dieselRecipes: IRecipe[] = [
  // Refinery: 10 x Salvage → 100L Diesel (world site; no facility power)
  createRecipe(
    [{ stuff: RawResources.Salvage, count: 10 }],
    [{ stuff: Liquids.Diesel, count: 100 }],
    { productionSite: ProductionSites.Refinery }
  ),
];

const petrolRecipes: IRecipe[] = [
  // Oil Refinery: Oil → Petrol (1 MW)
  createRecipe(
    [{ stuff: Liquids.Oil, count: 50 }],
    [{ stuff: Liquids.Petrol, count: 50 }],
    { productionSite: ProductionSites.OilRefinery, powerMw: 1 }
  ),
  // Oil Refinery [Reformer]: Oil + Water → Petrol (1 MW)
  createRecipe(
    [
      { stuff: Liquids.Oil, count: 40 },
      { stuff: Liquids.Water, count: 10 },
    ],
    [{ stuff: Liquids.Petrol, count: 50 }],
    { productionSite: ProductionSites.OilRefinery, powerMw: 1 }
  ),
];

const heavyOilRecipes: IRecipe[] = [
  // Coal Refinery [Advanced Coal Liquefier]: Coal + Water → Coke + Heavy Oil (6 MW)
  createRecipe(
    [
      { stuff: RawResources.Coal, count: 300 },
      { stuff: Liquids.Water, count: 100 },
    ],
    [
      { stuff: RawResources.Coke, count: 260 },
      { stuff: Liquids.HeavyOil, count: 60 },
    ],
    { productionSite: ProductionSites.CoalRefinery, powerMw: 6 }
  ),
  // Oil Refinery [Cracking Unit]: Oil → Heavy Oil (1.5 MW)
  createRecipe(
    [{ stuff: Liquids.Oil, count: 50 }],
    [{ stuff: Liquids.HeavyOil, count: 30 }],
    { productionSite: ProductionSites.OilRefinery, powerMw: 1.5 }
  ),
];

const enrichedOilRecipes: IRecipe[] = [
  // Offshore Platform: Coal → Enriched Oil (no facility power in Cargo)
  createRecipe(
    [{ stuff: RawResources.Coal, count: 100 }],
    [{ stuff: Liquids.EnrichedOil, count: 1 }]
  ),
  // Oil Refinery [Petrochemical Plant]: Heavy Oil + Sulfur → Enriched Oil (6 MW)
  createRecipe(
    [
      { stuff: Liquids.HeavyOil, count: 30 },
      { stuff: RawResources.Sulfur, count: 60 },
    ],
    [{ stuff: Liquids.EnrichedOil, count: 30 }],
    { productionSite: ProductionSites.OilRefinery, powerMw: 6 }
  ),
];

const oilRecipes: IRecipe[] = [
  // Coal Refinery [Advanced Coal Liquefier]: Coal + Water → Concrete + Sulfur + Oil (6 MW)
  createRecipe(
    [
      { stuff: RawResources.Coal, count: 300 },
      { stuff: Liquids.Water, count: 100 },
    ],
    [
      { stuff: "Concrete Materials", count: 1 },
      { stuff: RawResources.Sulfur, count: 15 },
      { stuff: Liquids.Oil, count: 100 },
    ],
    { productionSite: ProductionSites.CoalRefinery, powerMw: 6 }
  ),
  // Coal Refinery [Coal Liquefier]: Coal + Water → Concrete + Sulfur + Oil (6 MW)
  createRecipe(
    [
      { stuff: RawResources.Coal, count: 300 },
      { stuff: Liquids.Water, count: 50 },
    ],
    [
      { stuff: "Concrete Materials", count: 1 },
      { stuff: RawResources.Sulfur, count: 10 },
      { stuff: Liquids.Oil, count: 50 },
    ],
    { productionSite: ProductionSites.CoalRefinery, powerMw: 6 }
  ),
  // Oil Well [Fracker]: Water → Oil (3 MW)
  createRecipe(
    [{ stuff: Liquids.Water, count: 25 }],
    [{ stuff: Liquids.Oil, count: 100 }],
    { productionSite: ProductionSites.OilWell, powerMw: 3 }
  ),
];

const waterRecipes: IRecipe[] = [createEmptyRecipe(Liquids.Water)];

export const liquidRecipes = new Map<string, IRecipe[]>([
  [Liquids.Diesel, dieselRecipes],
  [Liquids.Petrol, petrolRecipes],
  [Liquids.HeavyOil, heavyOilRecipes],
  [Liquids.Water, waterRecipes],
  [Liquids.EnrichedOil, enrichedOilRecipes],
  [Liquids.Oil, oilRecipes],
]);

