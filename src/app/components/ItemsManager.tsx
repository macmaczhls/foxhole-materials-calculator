"use client";

import { useState } from "react";
import { useAppSelector } from "@/lib/hooks";
import { selectRows } from "@/lib/features/desiredSlice";
import { TabNavigation, TabType } from "./TabNavigation";
import { DesiredOutput } from "./DesiredOutput";
import { DesiredEmptyState } from "./DesiredEmptyState";
import { ExistingItems } from "./ExistingItems";
import { StockAffordance } from "./StockAffordance";

function hasSelectedDesired(rows: { stuffName: string }[]) {
  return rows.some((row) => row.stuffName.trim().length > 0);
}

export function ItemsManager() {
  const rows = useAppSelector(selectRows);
  const [activeTab, setActiveTab] = useState<TabType>("desired");
  const [openExistingAdd, setOpenExistingAdd] = useState(false);
  const [leftFirstRun, setLeftFirstRun] = useState(false);

  const hasDesired = hasSelectedDesired(rows);
  const showColdFirstRun = !hasDesired && !leftFirstRun;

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

  return (
    <div className="panel m-6">
      <TabNavigation activeTab={activeTab} onTabChange={handleTabChange} />

      {activeTab === "desired" ? (
        <div className="-m-6">
          {hasDesired ? <DesiredOutput /> : <DesiredEmptyState />}
        </div>
      ) : (
        <div className="-m-6">
          <ExistingItems
            initialShowAddForm={openExistingAdd}
            onAddFormClose={() => setOpenExistingAdd(false)}
          />
        </div>
      )}
    </div>
  );
}
