import { Liquids, RecipeEntity } from "./domain";

/** One material row in the Need panel after pairing demand with remaining need. */
export type NeedCreditLine = {
  stuff: string;
  /** Unadjusted requirement before Existing inventory credit. */
  demand: number;
  /** Still needed after stock credit (0 when covered). */
  remaining: number;
  /** How much Existing inventory reduced this requirement. */
  credit: number;
  covered: boolean;
};

const isLiquid = (stuffName: string): boolean =>
  Object.values(Liquids).includes(stuffName as Liquids);

/** Display count the same way StuffIcon does (litres suffix for liquids). */
export function formatNeedCount(stuffName: string, count: number): string {
  return isLiquid(stuffName) ? `${count}L` : String(count);
}

/**
 * Pair unadjusted demand with inventory-adjusted remaining amounts so the
 * Need panel can show stock credit and covered rows that would otherwise
 * disappear from the adjusted report.
 */
export function toNeedCreditLines(
  demand: RecipeEntity[],
  remaining: RecipeEntity[]
): NeedCreditLine[] {
  const remainingByStuff = new Map(
    remaining.map(({ stuff, count }) => [stuff, count])
  );
  const seen = new Set<string>();
  const lines: NeedCreditLine[] = [];

  for (const { stuff, count } of demand) {
    seen.add(stuff);
    const left = remainingByStuff.get(stuff) ?? 0;
    const credit = Math.max(0, count - left);
    lines.push({
      stuff,
      demand: count,
      remaining: left,
      credit,
      covered: left === 0 && count > 0,
    });
  }

  for (const { stuff, count } of remaining) {
    if (seen.has(stuff) || count <= 0) continue;
    lines.push({
      stuff,
      demand: count,
      remaining: count,
      credit: 0,
      covered: false,
    });
  }

  return lines;
}
