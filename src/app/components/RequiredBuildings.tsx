"use client";

import { useAppSelector } from "@/lib/hooks";
import { selectRequiredBuildingsPower } from "@/lib/selectors";
import { StuffIcon } from "./StuffIcon";

/** Unique production sites on the selected recipe paths of desired items. */
export function RequiredBuildings() {
  const demands = useAppSelector(selectRequiredBuildingsPower);
  const hasPoweredSite = demands.some(({ peakMw }) => peakMw > 0);

  if (demands.length === 0) {
    return null;
  }

  return (
    <div className="panel m-6 mt-0 flex flex-col">
      <div className="section-title">Buildings needed</div>
      {hasPoweredSite ? (
        <p className="mt-1 text-xs text-muted-400">
          MW is the peak draw for selected crafts at that site (max of queues on
          one building, not a sum).
        </p>
      ) : null}
      <div className="flex flex-row flex-wrap gap-2 mt-2">
        {demands.map(({ site, peakMw }) => (
          <div key={site} className="flex items-center gap-2">
            <StuffIcon stuffName={site} count={1} />
            <span className="text-sm text-muted-200">{site}</span>
            {peakMw > 0 ? (
              <span className="text-xs text-muted-400">{peakMw} MW</span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
