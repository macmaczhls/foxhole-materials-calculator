# Adding vehicles and icons

Vehicle categories are **Vehicle category packs** under `src/lib/vehicles/`.
Leaf PRs edit one pack module (e.g. `navalVehicles.ts` or `trains/infantryCars.ts`), not `models.ts` / `constants.ts` monoliths.

# Adding buildings and icons

Building categories are **Building category packs** under `src/lib/buildings/`.
Leaf PRs edit one pack module (e.g. `production.ts`, `defence.ts`, `hardDefence.ts`, or `shippables.ts`) and append it to `buildingCategoryPacks` in `src/lib/buildings/packs.ts`. Do **not** add buildings into vehicle packs. Icons go on the pack's icons array; `constants.ts` spreads `buildingIcons` from the collector. Stuff-list entries are derived via `materialsFromNames` — no per-category `*Materials` arrays.

## Pack contents

Each pack owns:

- **names** — category enum of display names
- **icons** — `[name, wikiIconName]` entries
- **recipes** — `Map` of Stuff → recipe list (use `createRecipe` from `src/lib/recipes/base.ts`)
- **wikiTypes** — wiki `vehicles.type` / `structures.type` values for this chapter

Stuff-list entries are derived once by the pack collector (`materialsFromNames` over pack names → `availableVehicleMaterials` / `availableBuildingMaterials`). Do **not** add a per-category `*Materials` array. Wiki chapter paths come from pack `wikiTypes` (collector builds `WIKI_TYPE_CHAPTER_MAP` via `chapterMapFromPack`). Do **not** export a per-pack `*ChapterMap` constant.

## Registering a new category

1. Create the pack module under `src/lib/vehicles/` or `src/lib/buildings/` (names, icons, recipes, wikiTypes).
2. Append the pack to `vehicleCategoryPacks` / `buildingCategoryPacks` in the matching `packs.ts` — that is the **only** registration seam.
3. Do **not** edit `src/lib/recipes/vehicles.ts`, `src/lib/wikiVehicleSync/chapters/index.ts`, or `src/lib/wikiStructureSync/chapters/index.ts` for new categories; they read collector outputs.

Import category-specific symbols from the pack module path (e.g. `src/lib/vehicles/navalVehicles.ts`), not by teaching extra barrels.

## Adding an icon for a new vehicle

1. Open the Foxhole wiki page for the vehicle.
2. Copy the image URL; it looks like `/images/FieldMultiWItemIcon.png?ab32ea`.
3. Use the segment between `/images/` and `.png` as the icon name (`FieldMultiWItemIcon`).
4. Add `[CategoryEnum.NewVehicle, "IconName"]` to that category pack's icons array (same file as the name and recipes).

Do **not** add vehicle icons directly to `src/lib/constants.ts` — that file spreads `vehicleIcons` from the pack collector.

## Notes

- Icon names must match the wiki URL exactly (no `.png`, no query hash).
- Display names must match the pack enum / `Vehicles` surface.
- Import recipes from the pack module; use `WIKI_TYPE_CHAPTER_MAP` / `mapWikiTypeToChapter` for wiki chapter paths (or `chapterMapFromPack(pack)` in tests). Do not revive per-category chapter files or `*ChapterMap` exports.
