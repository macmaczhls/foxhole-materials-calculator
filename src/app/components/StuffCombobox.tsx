"use client";

import { Fragment, useMemo, useState } from "react";
import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOptions,
  Transition,
} from "@headlessui/react";
import { ChevronUpDownIcon, XMarkIcon } from "@heroicons/react/20/solid";
import { groupedStuffList } from "@/lib/models";
import GroupedComboboxOptions from "./GroupedComboboxOptions";

interface Props {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export default function StuffCombobox({ value, onChange, placeholder }: Props) {
  const [query, setQuery] = useState("");

  const filteredGroups = useMemo(() => {
    if (!query) return groupedStuffList;

    const q = query.toLowerCase();
    return groupedStuffList
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          item.name.toLowerCase().includes(q)
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [query]);

  // Flatten for compatibility with existing onChange logic
  const allFilteredItems = useMemo(() => {
    return filteredGroups.flatMap((group) =>
      group.items.map((item) => item.name)
    );
  }, [filteredGroups]);

  const handleClear = () => {
    setQuery("");
    onChange("");
  };

  const handleComboboxChange = (val: string | null) => {
    onChange(val ?? "");
  };

  const showClearButton = query.length > 0 || (value && value.length > 0);

  return (
    <Combobox value={value} onChange={handleComboboxChange} immediate>
      {/*
        Position with CSS instead of ComboboxOptions `anchor`.
        Headless UI's anchor path uses Floating UI useInnerOffset, which
        registers a non-passive `wheel` listener and triggers Chrome's
        "[Violation] Added non-passive event listener..." when the search
        opens (GitHub #48). Absolute positioning avoids that dependency.
      */}
      <div className="relative">
        <ComboboxInput
          className={`ui-input w-full ${showClearButton ? "pr-16" : "pr-9"}`}
          placeholder={placeholder ?? "Select material, vehicle, or building"}
          displayValue={(v: string) => v}
          onChange={(e) => setQuery(e.target.value)}
        />
        {showClearButton && (
          <button
            type="button"
            className="absolute inset-y-0 right-9 flex items-center pr-1 text-muted-400 hover:text-muted-200 focus:outline-none focus:text-muted-200"
            onClick={handleClear}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleClear();
              }
            }}
            aria-label="Clear search"
            tabIndex={0}
          >
            <XMarkIcon className="size-4" />
          </button>
        )}
        <ComboboxButton className="absolute inset-y-0 right-0 flex items-center pr-2 text-accent-300 hover:text-accent-200">
          <ChevronUpDownIcon className="size-5" />
        </ComboboxButton>

        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <ComboboxOptions className="dropdown-panel absolute left-0 right-0 w-full">
            {allFilteredItems.length === 0 && (
              <div className="px-3 py-2 text-sm text-muted-400">No results</div>
            )}

            <GroupedComboboxOptions filteredGroups={filteredGroups} />
          </ComboboxOptions>
        </Transition>
      </div>
    </Combobox>
  );
}
