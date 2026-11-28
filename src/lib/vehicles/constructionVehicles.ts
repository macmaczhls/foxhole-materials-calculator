/** Vehicle registry entries for `constructionVehicles` recipes. */
export enum ConstructionVehicles {
  BMSUniversalAssemblyRig = "BMS - Universal Assembly Rig",
  BMSFabricator = "BMS - Fabricator",
}

/** Icon map entries for constructionVehicles vehicles. */
export const constructionVehiclesIcons: ReadonlyArray<
  readonly [string, string]
> = [
  [ConstructionVehicles.BMSUniversalAssemblyRig, "ConstructionVehicleIcon"],
  [ConstructionVehicles.BMSFabricator, "AdvancedConstructionVehicleIcon"],
];

/** Stuff list entries for constructionVehicles vehicles. */
export const constructionVehiclesMaterials: { name: string }[] = [
  { name: ConstructionVehicles.BMSUniversalAssemblyRig },
  { name: ConstructionVehicles.BMSFabricator },
];
