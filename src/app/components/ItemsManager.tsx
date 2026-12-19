"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useAppSelector } from "@/lib/hooks";
import { selectRows } from "@/lib/features/desiredSlice";
import { selectExistingItems } from "@/lib/features/existingSlice";
import { useIsLgUp } from "../hooks/useIsLgUp";
import { DesiredOutput } from "./DesiredOutput";
import { DesiredEmptyState } from "./DesiredEmptyState";
import { ExistingItems } from "./ExistingItems";
import { StockAffordance } from "./StockAffordance";

function hasSelectedDesired(rows: { stuffName: string }[]) {
  return rows.some((row) => row.stuffName.trim().length > 0);
}

interface ItemsManagerProps {
  focusedRowId?: string | null;
  onFocusRow?: (rowId: string) => void;
}

export function ItemsManager({ focusedRowId, onFocusRow }: ItemsManagerProps) {
  const rows = useAppSelector(selectRows);
  const existingItems = useAppSelector(selectExistingItems);
  const [openExistingAdd, setOpenExistingAdd] = useState(false);
  const [leftFirstRun, setLeftFirstRun] = useState(false);
  const [existingOpen, setExistingOpen] = useState(false);
  const isLgUp = useIsLgUp();

  const hasDesired = hasSelectedDesired(rows);
  const hasExisting = existingItems.length > 0;
  const showColdFirstRun = !hasDesired && !hasExisting && !leftFirstRun;

  const handleAddExisting = () => {
    setLeftFirstRun(true);
    setOpenExistingAdd(true);
    setExistingOpen(true);
  };

  if (showColdFirstRun) {
    return (
      <div>
        <DesiredEmptyState />
        <StockAffordance onAddExisting={handleAddExisting} />
      </div>
    );
  }

  const desiredPanel = hasDesired ? (
    <DesiredOutput
      embedded
      focusedRowId={focusedRowId}
      onFocusRow={onFocusRow}
    />
  ) : (
    <DesiredEmptyState embedded />
  );

  const existingPanel = (
    <ExistingItems
      embedded
      showHeading={isLgUp}
      initialShowAddForm={openExistingAdd}
      onAddFormClose={() => setOpenExistingAdd(false)}
    />
  );

  return (
    <div className="panel m-6">
      <div className="mb-4">
        <h2 className="section-title text-lg">Plan</h2>
        <p className="mt-1 text-sm text-muted-400">
          Existing never crafts — it only credits the report.
        </p>
      </div>

      {isLgUp ? (
        <div className="grid grid-cols-2 gap-6">
          <div className="min-w-0">{desiredPanel}</div>
          <div className="min-w-0 border-l border-neutral-700 pl-6">
            {existingPanel}
          </div>
        </div>
      ) : (
        <div>
          {desiredPanel}
          <div className="mt-4 border-t border-neutral-700 pt-4">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-2 text-left"
              aria-expanded={existingOpen}
              aria-controls="plan-existing-panel"
              onClick={() => setExistingOpen((open) => !open)}
            >
              <span className="section-title">
                Existing items
                {hasExisting ? ` (${existingItems.length})` : ""}
              </span>
              <ChevronDownIcon
                className={`size-5 shrink-0 text-muted-400 transition-transform ${
                  existingOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              id="plan-existing-panel"
              className={existingOpen ? "mt-3" : "hidden"}
              hidden={!existingOpen}
            >
              {existingPanel}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
