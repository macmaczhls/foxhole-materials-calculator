import { useAppSelector } from "@/lib/hooks";
import {
  selectNeedMaterials,
  selectPlannedPeakPowerMw,
  selectPlannedPowerSupplyMw,
  selectRequiredBuildingsPower,
} from "@/lib/selectors";
import { NeedCreditList } from "./NeedCreditList";
import { NeedPlaceholder } from "./NeedPlaceholder";
import { RequiredBuildings } from "./RequiredBuildings";
import { StuffIcon } from "./StuffIcon";

function NeedBlockTitle({
  index,
  children,
}: {
  index: number;
  children: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="inline-flex size-5 items-center justify-center rounded-sm border border-[var(--border-600)] text-xs text-muted-300">
        {index}
      </span>
      <div className="section-title">{children}</div>
    </div>
  );
}

export function Report() {
  const { hasDemand, initial, raw, excess, excessResult } =
    useAppSelector(selectNeedMaterials);
  const buildings = useAppSelector(selectRequiredBuildingsPower);
  const plannedPeakMw = useAppSelector(selectPlannedPeakPowerMw);
  const plannedSupplyMw = useAppSelector(selectPlannedPowerSupplyMw);
  const showPower = plannedPeakMw > 0 || plannedSupplyMw > 0;
  const showBuildingsBlock = buildings.length > 0 || showPower;
  const powerBalanceMw = plannedSupplyMw - plannedPeakMw;

  if (!hasDemand) {
    return <NeedPlaceholder />;
  }

  return (
    <div className="panel m-6 flex flex-col" aria-labelledby="need-heading">
      <h2 id="need-heading" className="section-title mb-4 text-lg">
        Need
      </h2>

      <section className="mb-4">
        <NeedBlockTitle index={1}>Initial components</NeedBlockTitle>
        <NeedCreditList lines={initial} showCredit={false} />
      </section>

      <section className="mb-4">
        <NeedBlockTitle index={2}>After existing stock</NeedBlockTitle>
        <NeedCreditList lines={raw} />
      </section>

      {excess.length > 0 && (
        <div className="mb-4">
          <div className="section-title">Excess components</div>
          <div className="mt-2 flex flex-row flex-wrap gap-2">
            {excess.map((e) => (
              <div key={e.stuff}>
                <StuffIcon stuffName={e.stuff} count={e.count} />
              </div>
            ))}
          </div>
        </div>
      )}
      {excessResult.length > 0 && (
        <div className="mb-4">
          <div className="section-title">Excess result</div>
          <div className="mt-2 flex flex-row flex-wrap gap-2">
            {excessResult.map((e) => (
              <div key={e.stuff}>
                <StuffIcon stuffName={e.stuff} count={e.count} />
              </div>
            ))}
          </div>
        </div>
      )}

      {showBuildingsBlock ? (
        <section className="mb-1">
          <NeedBlockTitle index={3}>Buildings & power</NeedBlockTitle>
          <div className="mt-2">
            <RequiredBuildings heading={null} />
          </div>
          {showPower ? (
            <div className="mt-3">
              {plannedSupplyMw > 0 ? (
                <p className="text-sm text-muted-200">
                  Generator supply: {plannedSupplyMw} MW
                </p>
              ) : null}
              {plannedPeakMw > 0 && plannedSupplyMw > 0 ? (
                <p className="mt-1 text-sm text-muted-200">
                  Balance: {Math.abs(powerBalanceMw)} MW
                  {powerBalanceMw >= 0 ? " surplus" : " shortfall"}
                </p>
              ) : null}
              <p className="mt-1 break-words text-xs text-muted-400">
                {plannedPeakMw > 0 ? `Planned peak ${plannedPeakMw} MW · ` : ""}
                networks not simulated · 30 MW cap
              </p>
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
