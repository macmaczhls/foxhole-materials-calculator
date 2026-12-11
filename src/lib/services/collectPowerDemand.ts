import { RecipeTree } from "../domain";

/** Peak facility power draw (MW) attributed to one production site. */
export type SitePowerDemand = {
  site: string;
  /** Max `powerMw` among selected recipe steps at this site (0 if none). */
  peakMw: number;
};

/**
 * Collect unique production sites from selected recipe paths (same order as
 * `collectProductionSites`) with peak MW draw per site.
 *
 * Foxhole draws the max power among active orders on one building — so multiple
 * selected steps that share a site contribute via **max**, not sum.
 */
export function collectPowerDemand(
  trees: ReadonlyArray<RecipeTree | undefined | null>
): SitePowerDemand[] {
  const order: string[] = [];
  const peakBySite = new Map<string, number>();

  const visit = (tree: RecipeTree | undefined | null) => {
    if (!tree) return;
    const site = tree.selectedRecipe.productionSite;
    if (site) {
      if (!peakBySite.has(site)) {
        order.push(site);
        peakBySite.set(site, 0);
      }
      const draw = tree.selectedRecipe.powerMw ?? 0;
      if (draw > (peakBySite.get(site) ?? 0)) {
        peakBySite.set(site, draw);
      }
    }
    for (const child of tree.required) {
      visit(child);
    }
  };

  for (const tree of trees) {
    visit(tree);
  }

  return order.map((site) => ({
    site,
    peakMw: peakBySite.get(site) ?? 0,
  }));
}
