import { useAppSelector } from "@/lib/hooks";
import {
  selectAdjustedReport,
  selectPlannedPeakPowerMw,
  selectPlannedPowerSupplyMw,
} from "@/lib/selectors";
import { StuffIcon } from "./StuffIcon";

export function Report() {
  const { initial, raw, excess, excessResult } =
    useAppSelector(selectAdjustedReport);
  const plannedPeakMw = useAppSelector(selectPlannedPeakPowerMw);
  const plannedSupplyMw = useAppSelector(selectPlannedPowerSupplyMw);
  const showElectricity = plannedPeakMw > 0 || plannedSupplyMw > 0;
  const powerBalanceMw = plannedSupplyMw - plannedPeakMw;

  // Check if there are any results to show
  const hasResults = initial.length > 0 || raw.length > 0 || excess.length > 0;

  return (
    <div className="panel m-6 flex flex-col">
      {!hasResults ? (
        <div className="text-center text-gray-400 py-8">
          <p className="text-lg">
            Choose items and set quantities to see the material requirements
          </p>
        </div>
      ) : (
        <>
          <div className="mb-3">
            <div className="section-title">Initial components</div>
            <div className="flex flex-row flex-wrap gap-2 mt-2">
              {initial.map((e) => (
                <div key={e.stuff}>
                  <StuffIcon stuffName={e.stuff} count={e.count} />
                </div>
              ))}
            </div>
          </div>
          <div className="mb-3">
            <div className="section-title">Calculated components</div>
            <div className="flex flex-row flex-wrap gap-2 mt-2">
              {raw.map((e) => (
                <div key={e.stuff}>
                  <StuffIcon stuffName={e.stuff} count={e.count} />
                </div>
              ))}
            </div>
          </div>
          {excess.length > 0 && (
            <div className="mb-3">
              <div className="section-title">Excess components</div>
              <div className="flex flex-row flex-wrap gap-2 mt-2">
                {excess.map((e) => (
                  <div key={e.stuff}>
                    <StuffIcon stuffName={e.stuff} count={e.count} />
                  </div>
                ))}
              </div>
            </div>
          )}
          {excessResult.length > 0 && (
            <div className="mb-3">
              Excess result
              <div className="flex flex-row space-x-1">
                {excessResult.map((e) => (
                  <div key={e.stuff}>
                    <StuffIcon stuffName={e.stuff} count={e.count} />
                  </div>
                ))}
              </div>
            </div>
          )}
          {showElectricity ? (
            <div className="mb-3">
              <div className="section-title">Electricity</div>
              {plannedPeakMw > 0 ? (
                <p className="mt-2 text-sm text-muted-200">
                  Planned peak (demand): {plannedPeakMw} MW
                </p>
              ) : null}
              {plannedSupplyMw > 0 ? (
                <p
                  className={`text-sm text-muted-200 ${plannedPeakMw > 0 ? "mt-1" : "mt-2"}`}
                >
                  Generator supply: {plannedSupplyMw} MW
                </p>
              ) : null}
              {plannedPeakMw > 0 && plannedSupplyMw > 0 ? (
                <p className="mt-1 text-sm text-muted-200">
                  Balance: {powerBalanceMw} MW
                  {powerBalanceMw >= 0 ? " surplus" : " shortfall"}
                </p>
              ) : null}
              <p className="mt-1 text-xs text-muted-400">
                Demand is the sum of per-site peaks if each production site type
                runs on its own powered line. Multiple queues on one building
                only draw the highest queue. Supply is desired generators ×
                selected (or default) output MW. Facility power networks cap at
                30 MW — this report does not simulate networks.
              </p>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
