"use client";

import { CubeIcon } from "@heroicons/react/24/outline";
import { useAppSelector } from "@/lib/hooks";
import { formatNeedSummary } from "@/lib/needSummary";
import {
  selectNeedMaterials,
  selectRequiredProductionSites,
} from "@/lib/selectors";

interface NeedSummaryBarProps {
  onViewReport: () => void;
}

/** Sticky Plan-tab Need summary that opens the Report tab. */
export function NeedSummaryBar({ onViewReport }: NeedSummaryBarProps) {
  const { hasDemand, raw } = useAppSelector(selectNeedMaterials);
  const sites = useAppSelector(selectRequiredProductionSites);
  const summary = formatNeedSummary({
    hasDemand,
    remaining: raw,
    sites,
  });

  return (
    <div className="fixed inset-x-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-30 px-4">
      <div
        className={`panel flex items-center gap-3 ${hasDemand ? "" : "opacity-55"}`}
        aria-label="Need summary"
      >
        <CubeIcon
          className="size-5 shrink-0 text-muted-300"
          aria-hidden="true"
        />
        <p className="min-w-0 flex-1 text-sm leading-snug text-muted-200">
          {summary}
        </p>
        <button
          type="button"
          className="btn-secondary shrink-0 text-sm"
          onClick={onViewReport}
        >
          View Report
        </button>
      </div>
    </div>
  );
}
