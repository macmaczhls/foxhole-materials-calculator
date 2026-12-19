import { useAppSelector } from "./hooks";
import { selectRows } from "./features/desiredSlice";
import { selectExistingItems } from "./features/existingSlice";
import { IRecipe } from "./models";
import { createSelector } from "@reduxjs/toolkit";
import { toNeedCreditLines } from "./needCredit";
import { adjustReport } from "./services/adjustReport";
import {
  collectPowerDemand,
  sumSitePeakMw,
} from "./services/collectPowerDemand";
import { collectPowerSupply } from "./services/collectPowerSupply";
import { collectProductionSites } from "./services/collectProductionSites";

export const useTreeSelectedRecipe = (
  rowId: string,
  treePath: string[]
): IRecipe | undefined => {
  return useAppSelector((state) => {
    const row = state.desired.rows.find((r) => r.id === rowId);
    let currentTree = row?.recipeTree;
    treePath.slice(1).forEach((e) => {
      currentTree = currentTree?.required.find((sub) => sub.stuff === e);
    });
    return currentTree?.selectedRecipe;
  });
};

/** Redux adapter over the deep adjustReport module. */
export const selectAdjustedReport = createSelector(
  [selectRows, selectExistingItems],
  adjustReport
);

/**
 * Presentation view of the inventory-adjusted report: unadjusted demand paired
 * with remaining need so the Need panel can show stock credit and covered rows.
 */
export const selectNeedMaterials = createSelector(
  [selectRows, selectExistingItems],
  (rows, existingItems) => {
    const demand = adjustReport(rows, []);
    const remaining =
      existingItems.length === 0 ? demand : adjustReport(rows, existingItems);

    return {
      hasDemand:
        demand.initial.length > 0 ||
        demand.raw.length > 0 ||
        demand.excess.length > 0 ||
        demand.excessResult.length > 0,
      // Initial stays the remaining first-level inputs; stock credit is shown on raw.
      initial: toNeedCreditLines(remaining.initial, remaining.initial),
      raw: toNeedCreditLines(demand.raw, remaining.raw),
      excess: remaining.excess,
      excessResult: remaining.excessResult,
    };
  }
);

/** Unique production sites on selected recipe paths for desired rows. */
export const selectRequiredProductionSites = createSelector(
  [selectRows],
  (rows) => collectProductionSites(rows.map((row) => row.recipeTree))
);

/** Production sites with peak MW demand on selected recipe paths. */
export const selectRequiredBuildingsPower = createSelector(
  [selectRows],
  (rows) => collectPowerDemand(rows.map((row) => row.recipeTree))
);

/** Sum of per-site peak MW (planned draw across distinct site types). */
export const selectPlannedPeakPowerMw = createSelector(
  [selectRequiredBuildingsPower],
  sumSitePeakMw
);

/** Generator supply MW from desired Diesel Power Plant / Power Station rows. */
export const selectPlannedPowerSupplyMw = createSelector(
  [selectRows],
  collectPowerSupply
);
