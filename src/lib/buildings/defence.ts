/** Building registry entries for defence structures. */
import { IRecipe, Materials } from "../domain";
import { createRecipe } from "../recipes/base";
import { BuildingCategoryPack } from "./pack";

export enum DefenceBuildings {
  // Already shipped in seam slice — keep registered here
  WatchTower = "Watch Tower",
  // Field / passive fortifications
  WallTier1 = "Wall (Tier 1)",
  WallTier2 = "Wall (Tier 2)",
  WallTier3 = "Wall (Tier 3)",
  GateTier1 = "Gate (Tier 1)",
  GateTier2 = "Gate (Tier 2)",
  GateTier3 = "Gate (Tier 3)",
  SandbagCover = "Sandbag Cover",
  SandbagWall = "Sandbag Wall",
  // Wiki also has a "Barbed Wire" structure; skipped — name collides with Materials.BarbedWire
  BarbedWireFence = "Barbed Wire Fence",
  TankTrap = "Tank Trap",
  DragonsTeeth = "Dragon's Teeth",
  // Simple automated field defences (pillboxes) — not bunker modifications
  RiflePillbox = "Rifle Pillbox",
  MachineGunPillbox = "Machine Gun Pillbox",
  AntiTankRiflePillbox = "Anti-Tank Rifle Pillbox",
  InfantrySupportGunPillbox = "Infantry Support Gun Pillbox",
}

/** Icon map entries for defence buildings. */
export const defenceBuildingsIcons: ReadonlyArray<readonly [string, string]> = [
  [DefenceBuildings.WatchTower, "WatchTowerStructureIcon"],
  [DefenceBuildings.WallTier1, "Wall-T1Icon"],
  [DefenceBuildings.WallTier2, "Wall-T2Icon"],
  [DefenceBuildings.WallTier3, "Wall-T3Icon"],
  [DefenceBuildings.GateTier1, "Gate-T1Icon"],
  [DefenceBuildings.GateTier2, "Gate-T2Icon"],
  [DefenceBuildings.GateTier3, "Gate-T3Icon"],
  [DefenceBuildings.SandbagCover, "SandbagsStructureIcon"],
  [DefenceBuildings.SandbagWall, "SandbagsWallIcon"],
  [DefenceBuildings.BarbedWireFence, "BarbedWireFenceStructureIcon"],
  [DefenceBuildings.TankTrap, "TankStopIcon"],
  [DefenceBuildings.DragonsTeeth, "TankStopT3Icon"],
  [DefenceBuildings.RiflePillbox, "RiflePillboxIcon"],
  [DefenceBuildings.MachineGunPillbox, "MGPillboxIcon"],
  [DefenceBuildings.AntiTankRiflePillbox, "ATPillboxIcon"],
  [DefenceBuildings.InfantrySupportGunPillbox, "ISGPillboxIcon"],
];

function constructionRecipe(
  building: DefenceBuildings,
  material: string,
  count: number
): IRecipe[] {
  return [
    createRecipe(
      [{ stuff: material, count }],
      [{ stuff: building, count: 1 }]
    ),
  ];
}

export const defenceBuildingRecipes = new Map<string, IRecipe[]>([
  // Hammer: 60 x Basic Materials → 1 x Watch Tower
  [
    DefenceBuildings.WatchTower,
    constructionRecipe(
      DefenceBuildings.WatchTower,
      Materials.BasicMaterials,
      60
    ),
  ],
  // Hammer: 15 x Basic Materials → 1 x Wall (Tier 1)
  [
    DefenceBuildings.WallTier1,
    constructionRecipe(
      DefenceBuildings.WallTier1,
      Materials.BasicMaterials,
      15
    ),
  ],
  // Hammer: 30 x Basic Materials → 1 x Wall (Tier 2)
  [
    DefenceBuildings.WallTier2,
    constructionRecipe(
      DefenceBuildings.WallTier2,
      Materials.BasicMaterials,
      30
    ),
  ],
  // Concrete: 15 x Concrete Materials → 1 x Wall (Tier 3)
  [
    DefenceBuildings.WallTier3,
    constructionRecipe(
      DefenceBuildings.WallTier3,
      Materials.ConcreteMaterials,
      15
    ),
  ],
  // Construction Vehicle: 25 x Basic Materials → 1 x Gate (Tier 1)
  [
    DefenceBuildings.GateTier1,
    constructionRecipe(
      DefenceBuildings.GateTier1,
      Materials.BasicMaterials,
      25
    ),
  ],
  // Construction Vehicle: 50 x Basic Materials → 1 x Gate (Tier 2)
  [
    DefenceBuildings.GateTier2,
    constructionRecipe(
      DefenceBuildings.GateTier2,
      Materials.BasicMaterials,
      50
    ),
  ],
  // Construction Vehicle: 25 x Concrete Materials → 1 x Gate (Tier 3)
  [
    DefenceBuildings.GateTier3,
    constructionRecipe(
      DefenceBuildings.GateTier3,
      Materials.ConcreteMaterials,
      25
    ),
  ],
  // Sandbag: 3 x Sandbag → 1 x Sandbag Cover
  [
    DefenceBuildings.SandbagCover,
    constructionRecipe(DefenceBuildings.SandbagCover, Materials.Sandbag, 3),
  ],
  // Sandbag: 3 x Sandbag → 1 x Sandbag Wall
  [
    DefenceBuildings.SandbagWall,
    constructionRecipe(DefenceBuildings.SandbagWall, Materials.Sandbag, 3),
  ],
  // Barbed Wire item: 3 x Barbed Wire → 1 x Barbed Wire Fence
  [
    DefenceBuildings.BarbedWireFence,
    constructionRecipe(
      DefenceBuildings.BarbedWireFence,
      Materials.BarbedWire,
      3
    ),
  ],
  // Metal Beam: 3 x Metal Beam Wire → 1 x Tank Trap
  [
    DefenceBuildings.TankTrap,
    constructionRecipe(DefenceBuildings.TankTrap, Materials.MetalBeam, 3),
  ],
  // Concrete: 10 x Concrete Materials → 1 x Dragon's Teeth
  [
    DefenceBuildings.DragonsTeeth,
    constructionRecipe(
      DefenceBuildings.DragonsTeeth,
      Materials.ConcreteMaterials,
      10
    ),
  ],
  // Hammer: 60 x Basic Materials → 1 x Rifle Pillbox
  [
    DefenceBuildings.RiflePillbox,
    constructionRecipe(
      DefenceBuildings.RiflePillbox,
      Materials.BasicMaterials,
      60
    ),
  ],
  // Hammer: 75 x Basic Materials → 1 x Machine Gun Pillbox
  [
    DefenceBuildings.MachineGunPillbox,
    constructionRecipe(
      DefenceBuildings.MachineGunPillbox,
      Materials.BasicMaterials,
      75
    ),
  ],
  // Hammer: 75 x Basic Materials → 1 x Anti-Tank Rifle Pillbox
  [
    DefenceBuildings.AntiTankRiflePillbox,
    constructionRecipe(
      DefenceBuildings.AntiTankRiflePillbox,
      Materials.BasicMaterials,
      75
    ),
  ],
  // Hammer: 85 x Basic Materials → 1 x Infantry Support Gun Pillbox
  [
    DefenceBuildings.InfantrySupportGunPillbox,
    constructionRecipe(
      DefenceBuildings.InfantrySupportGunPillbox,
      Materials.BasicMaterials,
      85
    ),
  ],
]);

/** Wiki types owned by this category pack. */
export const defenceBuildingsWikiTypes = [
  "Automated Defense",
  "Passive Defense",
] as const;

export const defenceBuildingsPack: BuildingCategoryPack = {
  id: "defence",
  names: DefenceBuildings,
  icons: defenceBuildingsIcons,
  recipes: defenceBuildingRecipes,
  wikiTypes: defenceBuildingsWikiTypes,
};
