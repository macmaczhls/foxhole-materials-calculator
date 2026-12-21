import { RecipeTree } from "@/lib/models";
import { formatCollapsedRecipeSummary } from "@/lib/recipePath";
import { RecipesSelector } from "./RecipesSelector";
import React, { useMemo, useState } from "react";
import styles from "./SelectorTree.module.css";

interface SelectorTreeProps {
  rowId: string;
  recipesTree: RecipeTree;
  treePath: string[];
  isLast?: boolean;
}

export const SelectorTree = React.memo<SelectorTreeProps>(
  function SelectorTree({ rowId, recipesTree, treePath, isLast = false }) {
    const depth = treePath.length - 1;
    const isRoot = depth === 0;
    const hasChildren = recipesTree.required.length > 0;
    const canCollapse = !isRoot && hasChildren;
    const [expanded, setExpanded] = useState(!canCollapse);

    const { wrapperClassNames } = useMemo(() => {
      const wrapperClassNames = [
        styles.treeNode,
        !hasChildren ? styles.treeNodeLeaf : "",
        isRoot ? styles.treeNodeRoot : "",
        isLast ? styles.treeNodeLast : "",
      ]
        .filter(Boolean)
        .join(" ");

      return { wrapperClassNames };
    }, [hasChildren, isLast, isRoot]);

    const childComponents = useMemo(() => {
      if (!hasChildren || !expanded) return null;

      return recipesTree.required.map((e, index) => {
        const newTreePath = [...treePath, e.stuff];
        return (
          <SelectorTree
            key={`${e.stuff}-${index}`}
            rowId={rowId}
            recipesTree={e}
            treePath={newTreePath}
            isLast={index === recipesTree.required.length - 1}
          />
        );
      });
    }, [expanded, hasChildren, recipesTree.required, treePath, rowId]);

    return (
      <div
        className={wrapperClassNames}
        style={{ "--tree-depth": depth } as React.CSSProperties}
      >
        {canCollapse ? (
          <div className={styles.treeNodeContent}>
            <button
              type="button"
              className="flex w-full min-w-0 items-start gap-2 rounded-lg border border-[var(--border-600)] bg-[var(--panel-300)] px-2 py-1.5 text-left"
              aria-expanded={expanded}
              aria-label={`${expanded ? "Collapse" : "Expand"} ${recipesTree.stuff} nest`}
              onClick={() => setExpanded((open) => !open)}
            >
              <span
                className="mt-0.5 shrink-0 text-xs text-muted-400"
                aria-hidden="true"
              >
                {expanded ? "▼" : "▶"}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-muted-200">
                  {recipesTree.stuff}
                </span>
                <span className="block break-words text-xs text-muted-400">
                  {formatCollapsedRecipeSummary(recipesTree.selectedRecipe)}
                </span>
              </span>
            </button>
          </div>
        ) : (
          <div className={styles.treeNodeContent}>
            <RecipesSelector
              rowId={rowId}
              stuff={recipesTree.stuff}
              recipes={recipesTree.recipes}
              treePath={treePath}
            />
          </div>
        )}
        {canCollapse && expanded ? (
          <div className={`${styles.treeNodeContent} mt-1`}>
            <RecipesSelector
              rowId={rowId}
              stuff={recipesTree.stuff}
              recipes={recipesTree.recipes}
              treePath={treePath}
            />
          </div>
        ) : null}
        {hasChildren && expanded && (
          <div className={styles.treeNodeChildren}>{childComponents}</div>
        )}
      </div>
    );
  }
);
