import {
  BoltIcon,
  BuildingOffice2Icon,
  CubeIcon,
} from "@heroicons/react/24/outline";

const STATS = [
  { label: "Materials", icon: CubeIcon },
  { label: "Buildings", icon: BuildingOffice2Icon },
  { label: "Power", icon: BoltIcon },
] as const;

/**
 * Dimmed Need strip for empty/first-run (C3). Filled Need panel is C1.
 */
export function NeedPlaceholder() {
  return (
    <div className="panel m-6 opacity-55" aria-label="Need summary placeholder">
      <h2 className="section-title mb-3 text-lg">Need</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[var(--border-600)]">
        {STATS.map(({ label, icon: Icon }) => (
          <div
            key={label}
            className="flex items-center gap-3 px-1 sm:justify-center sm:px-4"
          >
            <Icon
              className="size-5 shrink-0 text-muted-400"
              aria-hidden="true"
            />
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-400">
                {label}
              </div>
              <div className="text-sm text-muted-400">0 awaiting data</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
