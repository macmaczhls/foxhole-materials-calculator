"use client";

import { ClipboardDocumentListIcon } from "@heroicons/react/24/outline";
import { useAppSelector } from "@/lib/hooks";
import { shallowEqual } from "react-redux";
import { SelectorTree } from "./SelectorTree";

export function RecipesSelectors() {
  const rows = useAppSelector((state) => state.desired.rows, shallowEqual);
  const selectedRows = rows.filter((row) => row.stuffName.trim().length > 0);

  return (
    <div className="flex flex-col my-6 mx-6 lg:ml-0 lg:mr-6 space-y-4">
      {selectedRows.length === 0 ? (
        <div
          className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-600)] px-6 py-10 text-center"
          aria-label="Recipe choices placeholder"
        >
          <ClipboardDocumentListIcon
            className="size-10 text-muted-400"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm text-muted-400">
            Recipe choices appear here
          </p>
        </div>
      ) : (
        selectedRows.map((row) => (
          <div key={row.id} className="panel">
            <div className="mb-2 text-sm font-semibold text-muted-200">
              {`Recipes: ${row.stuffName}`}
            </div>
            {row.recipeTree && (
              <div className="flex flex-col">
                <SelectorTree
                  rowId={row.id}
                  recipesTree={row.recipeTree}
                  treePath={[row.recipeTree.stuff]}
                />
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
