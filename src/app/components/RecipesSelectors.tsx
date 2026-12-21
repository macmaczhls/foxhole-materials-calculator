"use client";

import { ClipboardDocumentListIcon } from "@heroicons/react/24/outline";
import { useAppSelector } from "@/lib/hooks";
import { shallowEqual } from "react-redux";
import { SelectorTree } from "./SelectorTree";

interface RecipesSelectorsProps {
  /** When set (including null), show only that desired row — mobile Recipes tab. */
  focusedRowId?: string | null;
  onFocusRow?: (rowId: string) => void;
}

export function RecipesSelectors({
  focusedRowId,
  onFocusRow,
}: RecipesSelectorsProps) {
  const rows = useAppSelector((state) => state.desired.rows, shallowEqual);
  const selectedRows = rows.filter((row) => row.stuffName.trim().length > 0);
  const focusedMode = focusedRowId !== undefined;
  const visibleRows = focusedMode
    ? selectedRows.filter(
        (row) =>
          row.id ===
          (selectedRows.find((candidate) => candidate.id === focusedRowId)
            ?.id ?? selectedRows[0]?.id)
      )
    : selectedRows;

  return (
    <div className="mx-6 my-6 flex min-w-0 flex-col space-y-4 lg:ml-0 lg:mr-6">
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
        <>
          {focusedMode && selectedRows.length > 1 ? (
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Desired item for recipes"
            >
              {selectedRows.map((row) => {
                const selected = visibleRows[0]?.id === row.id;
                return (
                  <button
                    key={row.id}
                    type="button"
                    aria-pressed={selected}
                    className={selected ? "btn-primary" : "btn-secondary"}
                    onClick={() => onFocusRow?.(row.id)}
                  >
                    {row.stuffName}
                  </button>
                );
              })}
            </div>
          ) : null}
          {visibleRows.map((row) => (
            <div key={row.id} className="panel min-w-0 max-w-full">
              <div className="mb-2 text-sm font-semibold text-muted-200">
                {`Recipes: ${row.stuffName}`}
              </div>
              <p className="mb-3 text-xs text-muted-400">
                Choose a production recipe path
              </p>
              {row.recipeTree && (
                <div className="flex min-w-0 max-w-full flex-col">
                  <SelectorTree
                    rowId={row.id}
                    recipesTree={row.recipeTree}
                    treePath={[row.recipeTree.stuff]}
                  />
                </div>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  );
}
