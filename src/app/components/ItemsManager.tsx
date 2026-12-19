"use client";

import { useState, useSyncExternalStore } from "react";
import { useAppSelector } from "@/lib/hooks";
import { selectRows } from "@/lib/features/desiredSlice";
import { selectExistingItems } from "@/lib/features/existingSlice";
import { TabNavigation, TabType } from "./TabNavigation";
import { DesiredOutput } from "./DesiredOutput";
import { DesiredEmptyState } from "./DesiredEmptyState";
import { ExistingItems } from "./ExistingItems";
import { StockAffordance } from "./StockAffordance";

const LG_QUERY = "(min-width: 1024px)";

function hasSelectedDesired(rows: { stuffName: string }[]) {
  return rows.some((row) => row.stuffName.trim().length > 0);
}

function subscribeLgUp(onStoreChange: () => void) {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return () => {};
  }

  const media = window.matchMedia(LG_QUERY);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getLgUpSnapshot() {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia(LG_QUERY).matches;
}

function getLgUpServerSnapshot() {
  return false;
}

function useIsLgUp() {
  return useSyncExternalStore(
    subscribeLgUp,
    getLgUpSnapshot,
    getLgUpServerSnapshot
  );
}

export function ItemsManager() {
  const rows = useAppSelector(selectRows);
  const existingItems = useAppSelector(selectExistingItems);
  const [activeTab, setActiveTab] = useState<TabType>("desired");
  const [openExistingAdd, setOpenExistingAdd] = useState(false);
  const [leftFirstRun, setLeftFirstRun] = useState(false);
  const isLgUp = useIsLgUp();

  const hasDesired = hasSelectedDesired(rows);
  const hasExisting = existingItems.length > 0;
  const showColdFirstRun = !hasDesired && !hasExisting && !leftFirstRun;

  const handleAddExisting = () => {
    setLeftFirstRun(true);
    setOpenExistingAdd(true);
    setActiveTab("existing");
  };

  const handleTabChange = (tab: TabType) => {
    if (tab !== "existing") {
      setOpenExistingAdd(false);
    }
    setActiveTab(tab);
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
    <DesiredOutput embedded />
  ) : (
    <DesiredEmptyState embedded />
  );

  const existingPanel = (
    <ExistingItems
      embedded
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

      {!isLgUp && (
        <TabNavigation activeTab={activeTab} onTabChange={handleTabChange} />
      )}

      <div className={isLgUp ? "grid grid-cols-2 gap-6" : ""}>
        <div
          className={!isLgUp && activeTab !== "desired" ? "hidden" : "min-w-0"}
        >
          {desiredPanel}
        </div>
        <div
          className={
            !isLgUp && activeTab !== "existing"
              ? "hidden"
              : isLgUp
                ? "min-w-0 border-l border-neutral-700 pl-6"
                : "min-w-0"
          }
        >
          {existingPanel}
        </div>
      </div>
    </div>
  );
}
