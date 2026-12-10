"use client";

import { useAppSelector } from "@/lib/hooks";
import { selectRequiredProductionSites } from "@/lib/selectors";
import { StuffIcon } from "./StuffIcon";

/** Unique production sites on the selected recipe paths of desired items. */
export function RequiredBuildings() {
  const sites = useAppSelector(selectRequiredProductionSites);

  if (sites.length === 0) {
    return null;
  }

  return (
    <div className="panel m-6 mt-0 flex flex-col">
      <div className="section-title">Buildings needed</div>
      <div className="flex flex-row flex-wrap gap-2 mt-2">
        {sites.map((site) => (
          <div key={site} className="flex items-center gap-2">
            <StuffIcon stuffName={site} count={1} />
            <span className="text-sm text-muted-200">{site}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
