"use client";

import { ArchiveBoxIcon } from "@heroicons/react/24/outline";

interface StockAffordanceProps {
  onAddExisting: () => void;
}

/** Secondary first-run path into Existing / stock (H1). */
export function StockAffordance({ onAddExisting }: StockAffordanceProps) {
  return (
    <div className="panel mx-6 mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-sm text-muted-200">
        <ArchiveBoxIcon className="size-5 shrink-0" aria-hidden="true" />
        <span>Have stock already?</span>
      </div>
      <button
        type="button"
        className="btn-secondary inline-flex items-center justify-center gap-1.5"
        onClick={onAddExisting}
      >
        <ArchiveBoxIcon className="size-4" aria-hidden="true" />
        Add existing items
      </button>
    </div>
  );
}
