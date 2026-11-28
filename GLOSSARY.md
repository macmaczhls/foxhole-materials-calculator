# Foxhole Materials Calculator

Domain language for the client-side materials calculator: desired output, recipes, and inventory-adjusted material reports.

## Language

**Stuff**:
A named material, liquid, raw resource, or vehicle the calculator can require, produce, or stock.
_Avoid_: Item, resource (ambiguous with **Raw resource**)

**Recipe**:
A production option for **Stuff**: inputs required and outputs produced in one craft.
_Avoid_: Craft, blueprint

**RecipeTree**:
A rooted selection of **Recipe**s for desired **Stuff** and each nested input, recording which recipe is chosen at every level.

**Existing inventory**:
**Stuff** the player already owns, credited against report requirements before remaining needs are shown.
_Avoid_: Stockpile, owned items, existing items (UI label only)

**Inventory-adjusted report**:
The material totals after aggregating desired **RecipeTree**s and crediting **Existing inventory** against initial and raw requirements.
_Avoid_: Adjusted report, net requirements

**Initial components**:
Direct inputs of the top-level selected **Recipe**s on desired rows, before expanding nested crafts.

**Raw components**:
Leaf inputs reached by walking each desired **RecipeTree** to materials that are not further crafted in that tree.

**Excess components**:
By-products produced while crafting required inputs that are not the targeted **Stuff**.

**Excess result**:
Extra units of the desired **Stuff** produced when recipe batch size overshoots the requested count.
