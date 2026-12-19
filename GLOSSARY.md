# Foxhole Materials Calculator

Domain language for the client-side materials calculator: desired output, recipes, and inventory-adjusted material reports.

## Language

**Stuff**:
A named material, liquid, raw resource, vehicle, or building the calculator can require, produce, or stock.
_Avoid_: Item, resource (ambiguous with **Raw resource**)

**Building category pack**:
One deep module that owns a building category's names, icons, recipes, and wiki structure types; collectors merge packs into Buildings, recipe maps, and catalog entries without re-centralizing edits into models.ts.
_Avoid_: Structure registry file (ambiguous), per-category materials arrays

**Building registration seam**:
The ordered `buildingCategoryPacks` list in `src/lib/buildings/packs.ts`. New building categories append one pack entry there; recipes and models consume collector outputs and are not taught the new module.
_Avoid_: Teaching recipes.ts and models.ts each new building file by hand

**Recipe**:
A production option for **Stuff**: inputs required and outputs produced in one craft. May optionally name a **Production site**.
_Avoid_: Craft, blueprint

**Production site**:
The building or facility where a **Recipe** is crafted (Garage, Mass Production Factory, Materials Factory, …). Stored on the **Recipe** as `productionSite` when known; named via `ProductionSites` in `src/lib/productionSites.ts` (aligned with **ProductionBuildings** where catalogued). Used to label recipe options and to list buildings needed for selected **RecipeTree**s.
_Avoid_: Facility (ambiguous with facility upgrades / power), craft location, raw site string literals in packs

**Facility power (MW)**:
Power draw of a craft **Recipe** while its order runs (wiki `InputPower`), stored as `powerMw`. A rate, not a stockpiled **Stuff**.
_Avoid_: Electricity as a material stack, MW × craft count as “total power”

**Power demand**:
Peak **Facility power (MW)** per **Production site** on selected **RecipeTree** paths (`collectPowerDemand`: max draw among steps that share a site). Shown in the Need panel next to each site when greater than zero. **Planned peak** on Need is the sum of those per-site peaks (`sumSitePeakMw`) — draw if each site type runs on its own line, not a full network simulation (Foxhole networks also cap at 30 MW).
_Avoid_: Summing MW across queues on the same building; treating planned peak as network topology

**Generator output (MW)**:
Rated power a Diesel Power Plant or Power Station supplies while running (wiki base fuel line: 5 MW / 10 MW), keyed in `GENERATOR_DEFAULT_OUTPUT_MW`. Building **Recipe**s for those plants are construction-only — fuel lines are reference data in `generators.ts`, not alternate crafts of the building.
_Avoid_: Fuel cycles as alternate building recipes; modeling Facility Power as stackable **Stuff**

**Power supply**:
Sum over desired generator rows of count × rated **Generator output (MW)** (`collectPowerSupply`). Compared to **Power demand** on Need as surplus or shortfall — still not a full network simulation.
_Avoid_: Crediting MW from inventory; auto-counting how many plants a queue needs for throughput; double-counting supply from a fuel row plus a construction row

**RecipeTree**:
A rooted selection of **Recipe**s for desired **Stuff** and each nested input, recording which recipe is chosen at every level. Construction and path selection live in `src/lib/recipeTree.ts` (`buildRecipeTree`, `selectRecipeAtPath`); callers store or traverse trees without reimplementing that graph walk.

**Existing inventory**:
**Stuff** the player already owns, credited against Need requirements before remaining needs are shown.
_Avoid_: Stockpile, owned items, existing items (UI label only)

**Inventory-adjusted report**:
The material totals after aggregating desired **RecipeTree**s and crediting **Existing inventory** against initial and raw requirements. Need shows the remaining amounts and the stock credit.
_Avoid_: Adjusted report, net requirements

**Initial components**:
Direct inputs of the top-level selected **Recipe**s on desired rows, before expanding nested crafts.

**Raw components**:
Leaf inputs reached by walking each desired **RecipeTree** to materials that are not further crafted in that tree.

**Excess components**:
By-products produced while crafting required inputs that are not the targeted **Stuff**.

**Excess result**:
Extra units of the desired **Stuff** produced when recipe batch size overshoots the requested count.

**Vehicle category pack**:
One deep module that owns a vehicle category's names, icons, recipes, and wiki types; collectors merge packs into Vehicles, recipe maps, and wiki chapter maps without re-centralizing edits into models.ts.
_Avoid_: Vehicle registry file (ambiguous with pre-pack split), category barrel

**Category registration seam**:
The ordered `vehicleCategoryPacks` list in `src/lib/vehicles/packs.ts`. New categories append one pack entry there; recipes/wiki barrels consume collector outputs and are not taught the new module.
_Avoid_: Teaching vehicles, recipes, and chapters barrels the same category

**Pack wiki types**:
Wiki `vehicles.type` / `structures.type` strings owned by a vehicle or building category pack (`wikiTypes`). The collector derives chapter paths (`{pack.id}.ts`) into `WIKI_TYPE_CHAPTER_MAP` (vehicles: `wikiVehicleSync`; buildings: `wikiStructureSync`); packs do not export parallel `*ChapterMap` objects.
_Avoid_: Per-pack `*ChapterMap` compat exports, third chapters filesystem tree

**Available vehicle materials**:
Stuff-list entries for vehicles, derived from pack name registries at collect time (`materialsFromNames` → `availableVehicleMaterials`). Not a hand-maintained parallel table next to recipes.
_Avoid_: Per-category `*Materials` arrays
