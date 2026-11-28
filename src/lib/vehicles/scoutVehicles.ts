/** Placeholder pack for future scout vehicles (non-tank). */
import { IRecipe } from "../domain";
import {
  VehicleCategoryPack,
  materialsFromNames,
} from "./pack";

export enum ScoutVehicles {}

export const scoutVehiclesIcons: ReadonlyArray<readonly [string, string]> = [];

export const scoutVehicleRecipes = new Map<string, IRecipe[]>([]);

export const scoutVehiclesWikiTypes = [] as const;

export const scoutVehiclesPack: VehicleCategoryPack = {
  id: "scoutVehicles",
  names: ScoutVehicles as unknown as Record<string, string>,
  icons: scoutVehiclesIcons,
  recipes: scoutVehicleRecipes,
  wikiTypes: scoutVehiclesWikiTypes,
};

export const scoutVehiclesMaterials = materialsFromNames(
  ScoutVehicles as unknown as Record<string, string>
);
