"use client";

import { InformationCircleIcon } from "@heroicons/react/24/outline";
import { WrenchScrewdriverIcon } from "@heroicons/react/24/outline";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { changeStuff, selectRows } from "@/lib/features/desiredSlice";
import StuffCombobox from "./StuffCombobox";

interface DesiredEmptyStateProps {
  embedded?: boolean;
}

/**
 * First-run Desired CTA (Direction A / H1): same StuffCombobox add flow,
 * not a second search system.
 */
export function DesiredEmptyState({
  embedded = false,
}: DesiredEmptyStateProps) {
  const rows = useAppSelector(selectRows);
  const dispatch = useAppDispatch();
  const firstRow = rows[0];

  if (!firstRow) return null;

  return (
    <div className={embedded ? "" : "panel m-6"}>
      <div className="flex items-start gap-3 mb-4">
        <WrenchScrewdriverIcon
          className="size-6 shrink-0 text-accent-400"
          aria-hidden="true"
        />
        <h2 className="text-lg font-semibold text-[var(--text)]">
          What are you building?
        </h2>
      </div>

      <StuffCombobox
        value={firstRow.stuffName}
        onChange={(v) =>
          dispatch(changeStuff({ rowId: firstRow.id, value: v }))
        }
        placeholder="Search vehicles, materials, buildings..."
      />

      <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-400">
        <InformationCircleIcon className="size-4 shrink-0" aria-hidden="true" />
        Add desired outputs to start a plan
      </p>
    </div>
  );
}
