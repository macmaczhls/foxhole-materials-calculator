import { RecipeTree } from "../domain";

/**
 * Collect unique production-site labels from the selected recipe path of each
 * tree, in first-seen order (depth-first, trees then children).
 */
export function collectProductionSites(
  trees: ReadonlyArray<RecipeTree | undefined | null>
): string[] {
  const sites: string[] = [];
  const seen = new Set<string>();

  const visit = (tree: RecipeTree | undefined | null) => {
    if (!tree) return;
    const site = tree.selectedRecipe.productionSite;
    if (site && !seen.has(site)) {
      seen.add(site);
      sites.push(site);
    }
    for (const child of tree.required) {
      visit(child);
    }
  };

  for (const tree of trees) {
    visit(tree);
  }

  return sites;
}
