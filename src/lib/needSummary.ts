import { formatNeedCount } from "./needCredit";

export type NeedSummaryLine = {
  stuff: string;
  remaining: number;
};

/**
 * Compact Plan-tab Need line for mobile (C3 sticky summary).
 * Full Need panel stays on the Report tab.
 */
export function formatNeedSummary({
  hasDemand,
  remaining,
  sites,
}: {
  hasDemand: boolean;
  remaining: NeedSummaryLine[];
  sites: string[];
}): string {
  if (!hasDemand) {
    return "Need: awaiting data";
  }

  const stillNeeded = remaining.filter((line) => line.remaining > 0);
  let materialBit: string;
  if (stillNeeded.length === 0) {
    materialBit = "covered";
  } else {
    const first = stillNeeded[0];
    const head = `${formatNeedCount(first.stuff, first.remaining)} ${first.stuff}`;
    materialBit =
      stillNeeded.length === 1 ? head : `${head} +${stillNeeded.length - 1}`;
  }

  const site = sites[0];
  return site ? `Need: ${materialBit} · ${site}` : `Need: ${materialBit}`;
}
