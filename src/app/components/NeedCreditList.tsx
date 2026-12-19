"use client";

import { formatNeedCount, NeedCreditLine } from "@/lib/needCredit";
import { StuffIcon } from "./StuffIcon";

export function NeedCreditList({
  lines,
  showCredit = true,
}: {
  lines: NeedCreditLine[];
  showCredit?: boolean;
}) {
  if (lines.length === 0) {
    return <p className="mt-2 text-sm text-muted-400">Nothing still needed</p>;
  }

  return (
    <ul className="mt-2 flex flex-col gap-2">
      {lines.map((line) => (
        <li
          key={line.stuff}
          className="flex items-center gap-3 rounded-md border border-[var(--border-600)] bg-[var(--panel-300)] p-2"
        >
          <StuffIcon
            stuffName={line.stuff}
            count={line.covered ? 0 : line.remaining}
          />
          <div className="min-w-0">
            <div className="text-sm text-[var(--text)]">{line.stuff}</div>
            {showCredit && line.credit > 0 ? (
              <p className="text-sm text-muted-400">
                <s>{formatNeedCount(line.stuff, line.demand)}</s>
                {` −${formatNeedCount(line.stuff, line.credit)} from stock → ${formatNeedCount(line.stuff, line.remaining)} still needed`}
              </p>
            ) : (
              <p className="text-sm text-muted-200">
                {formatNeedCount(line.stuff, line.remaining)} still needed
              </p>
            )}
            {showCredit && line.covered ? (
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[var(--accent-300)]">
                Covered
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
