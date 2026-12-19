"use client";

import {
  BookOpenIcon,
  ChartBarIcon,
  ClipboardDocumentListIcon,
} from "@heroicons/react/24/outline";

export type MobileTaskTab = "plan" | "recipes" | "report";

const TABS: {
  id: MobileTaskTab;
  label: string;
  icon: typeof ClipboardDocumentListIcon;
}[] = [
  { id: "plan", label: "Plan", icon: ClipboardDocumentListIcon },
  { id: "recipes", label: "Recipes", icon: BookOpenIcon },
  { id: "report", label: "Report", icon: ChartBarIcon },
];

export function mobileTabId(tab: MobileTaskTab) {
  return `mobile-tab-${tab}`;
}

export function mobilePanelId(tab: MobileTaskTab) {
  return `mobile-panel-${tab}`;
}

interface MobileTaskTabsProps {
  activeTab: MobileTaskTab;
  onTabChange: (tab: MobileTaskTab) => void;
}

/** Bottom task tabs for Plan · Recipes · Report (Direction A / E1). */
export function MobileTaskTabs({
  activeTab,
  onTabChange,
}: MobileTaskTabsProps) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-600)] bg-[var(--panel)] pb-[env(safe-area-inset-bottom)]"
      aria-label="Calculator tasks"
    >
      <div role="tablist" className="grid grid-cols-3">
        {TABS.map(({ id, label, icon: Icon }) => {
          const selected = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={mobileTabId(id)}
              aria-selected={selected}
              aria-controls={mobilePanelId(id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-2.5 text-xs font-semibold tracking-wide ${
                selected
                  ? "text-accent-300"
                  : "text-muted-400 hover:text-muted-300"
              }`}
              onClick={() => onTabChange(id)}
            >
              <Icon className="size-6" aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
