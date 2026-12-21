"use client";

import { useEffect, useMemo, useState } from "react";
import { useAppSelector } from "@/lib/hooks";
import { selectRows } from "@/lib/features/desiredSlice";
import { useIsLgUp } from "../hooks/useIsLgUp";
import { BrandHeader } from "./BrandHeader";
import { ItemsManager } from "./ItemsManager";
import {
  MobileTaskTab,
  MobileTaskTabs,
  mobilePanelId,
  mobileTabId,
} from "./MobileTaskTabs";
import { NeedSummaryBar } from "./NeedSummaryBar";
import { RecipesSelectors } from "./RecipesSelectors";
import { Report } from "./Report";

function selectedDesiredRows(rows: { id: string; stuffName: string }[]) {
  return rows.filter((row) => row.stuffName.trim().length > 0);
}

function panelProps(
  isLgUp: boolean,
  tab: MobileTaskTab,
  activeTab: MobileTaskTab
) {
  if (isLgUp) {
    return {};
  }

  return {
    id: mobilePanelId(tab),
    role: "tabpanel" as const,
    "aria-labelledby": mobileTabId(tab),
    hidden: activeTab !== tab,
  };
}

/**
 * Responsive calculator shell: desktop A1 (Plan + Need | Recipes);
 * below lg, bottom tabs Plan · Recipes · Report.
 */
export function CalculatorShell() {
  const isLgUp = useIsLgUp();
  const rows = useAppSelector(selectRows);
  const [mobileTab, setMobileTab] = useState<MobileTaskTab>("plan");
  const [focusedRowId, setFocusedRowId] = useState<string | null>(null);

  const selectedRows = useMemo(() => selectedDesiredRows(rows), [rows]);
  const resolvedFocusId =
    selectedRows.find((row) => row.id === focusedRowId)?.id ??
    selectedRows[0]?.id ??
    null;

  const changeMobileTab = (tab: MobileTaskTab) => {
    setMobileTab(tab);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    if (!isLgUp) {
      window.scrollTo(0, 0);
    }
  }, [isLgUp, mobileTab]);

  return (
    <div className={isLgUp ? undefined : "pb-40"}>
      <BrandHeader />

      <div {...panelProps(isLgUp, "plan", mobileTab)}>
        <ItemsManager
          focusedRowId={isLgUp ? undefined : resolvedFocusId}
          onFocusRow={isLgUp ? undefined : setFocusedRowId}
        />
        {!isLgUp ? (
          <NeedSummaryBar onViewReport={() => changeMobileTab("report")} />
        ) : null}
      </div>

      <div className="flex flex-col lg:flex-row">
        <div
          className="w-full lg:basis-1/2"
          {...panelProps(isLgUp, "report", mobileTab)}
        >
          <Report />
        </div>
        <div
          className="w-full min-w-0 lg:basis-1/2"
          {...panelProps(isLgUp, "recipes", mobileTab)}
        >
          <RecipesSelectors
            focusedRowId={isLgUp ? undefined : resolvedFocusId}
            onFocusRow={isLgUp ? undefined : setFocusedRowId}
          />
        </div>
      </div>

      {!isLgUp ? (
        <MobileTaskTabs activeTab={mobileTab} onTabChange={changeMobileTab} />
      ) : null}
    </div>
  );
}
