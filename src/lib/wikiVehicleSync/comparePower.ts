import type { IRecipe } from "../domain";
import { normalizeName, resolveAlias } from "./normalize";
import type { PowerMismatch, WikiProduction } from "./types";

/**
 * Treat missing / 0 MW as “no facility draw” for drift checks.
 * Matches calculator practice of omitting `powerMw` on Garage/MPF crafts.
 */
export function normalizePowerMw(
  value: number | null | undefined
): number | null {
  if (value == null || value === 0) {
    return null;
  }
  return value;
}

function localRecipeKeyMap(
  localRecipes: Map<string, IRecipe[]>
): Map<string, string> {
  const map = new Map<string, string>();
  for (const name of localRecipes.keys()) {
    map.set(normalizeName(name), name);
  }
  return map;
}

/**
 * Compare wiki Production `InputPower` to local vehicle recipe `powerMw`
 * for matching output + production site. Skips wiki rows with no local
 * vehicle (inventory gaps belong to `compareWikiToLocal`).
 */
export function compareVehicleProductionPower(
  production: WikiProduction[],
  localRecipes: Map<string, IRecipe[]>,
  aliases: Record<string, string> = {}
): PowerMismatch[] {
  const keyToName = localRecipeKeyMap(localRecipes);
  const mismatches: PowerMismatch[] = [];

  for (const row of production) {
    if (!row.output || !row.source) continue;

    const key = resolveAlias(row.output, aliases);
    const localName = keyToName.get(key);
    if (!localName) continue;

    const recipes = localRecipes.get(localName) ?? [];
    const atSite = recipes.filter(
      (recipe) => recipe.productionSite === row.source
    );
    const wikiPowerMw = normalizePowerMw(row.inputPower);

    if (atSite.length === 0) {
      if (wikiPowerMw != null) {
        mismatches.push({
          output: localName,
          source: row.source,
          wikiPowerMw,
          localPowerMw: null,
          reason: "missing_local_site_recipe",
        });
      }
      continue;
    }

    for (const recipe of atSite) {
      const localPowerMw = normalizePowerMw(recipe.powerMw);
      if (localPowerMw !== wikiPowerMw) {
        mismatches.push({
          output: localName,
          source: row.source,
          wikiPowerMw,
          localPowerMw,
          reason: "power_mismatch",
        });
      }
    }
  }

  mismatches.sort(
    (a, b) =>
      a.source.localeCompare(b.source) || a.output.localeCompare(b.output)
  );
  return mismatches;
}
