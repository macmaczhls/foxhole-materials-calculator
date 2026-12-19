"use client";

import { useAppSelector } from "@/lib/hooks";
import { selectRequiredBuildingsPower } from "@/lib/selectors";
import { StuffIcon } from "./StuffIcon";

/** Unique production sites on the selected recipe paths of desired items. */
export function RequiredBuildings({
  heading = "Buildings needed",
}: {
  heading?: string | null;
}) {
  const demands = useAppSelector(selectRequiredBuildingsPower);
  const hasPoweredSite = demands.some(({ peakMw }) => peakMw > 0);

  if (demands.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col">
      {heading ? <div className="section-title">{heading}</div> : null}
      {hasPoweredSite ? (
        <p className="mt-1 text-xs text-muted-400">
          Peak is the highest queue on that building, not a sum.
        </p>
      ) : null}
      <div className="mt-2 flex flex-row flex-wrap gap-2">
        {demands.map(({ site, peakMw }) => (
          <div
            key={site}
            className="flex items-center gap-2 rounded-md border border-[var(--border-600)] bg-[var(--panel-300)] px-2 py-1"
          >
            <StuffIcon stuffName={site} count={1} />
            <div>
              <div className="text-sm text-muted-200">{site}</div>
              {peakMw > 0 ? (
                <span className="text-xs text-muted-400">{peakMw} MW</span>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
