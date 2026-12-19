"use client";

import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  selectExistingItems,
  removeExistingItem,
  changeExistingCount,
} from "@/lib/features/existingSlice";
import { MinusIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/solid";

export function ExistingItemsList() {
  const existingItems = useAppSelector(selectExistingItems);
  const dispatch = useAppDispatch();

  const handleRemoveItem = (itemId: string) => {
    dispatch(removeExistingItem(itemId));
  };

  const handleCountChange = (itemId: string, value: string) => {
    dispatch(changeExistingCount({ itemId, count: Number(value) }));
  };

  const handleStep = (itemId: string, count: number, delta: number) => {
    dispatch(changeExistingCount({ itemId, count: count + delta }));
  };

  if (existingItems.length === 0) {
    return (
      <div className="text-center py-8 text-neutral-400">
        <p>No existing items added yet.</p>
        <p>Click &ldquo;Add&rdquo; to add items you already have.</p>
      </div>
    );
  }

  return (
    <table className="w-full table-fixed ui-table">
      <thead>
        <tr>
          <th className="text-left">Existing stuff</th>
          <th className="w-36 text-left">Count</th>
          <th className="w-12 text-center">Delete</th>
        </tr>
      </thead>
      <tbody>
        {existingItems.map((item) => (
          <tr key={item.id}>
            <td className="pr-2 text-sm text-[var(--text)] break-words">
              {item.stuffName}
            </td>
            <td>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="btn-secondary inline-flex h-8 w-8 items-center justify-center px-0"
                  aria-label={`Decrease ${item.stuffName}`}
                  onClick={() => handleStep(item.id, item.count, -1)}
                >
                  <MinusIcon className="size-4" />
                </button>
                <input
                  type="number"
                  min={1}
                  value={item.count}
                  onChange={(e) => handleCountChange(item.id, e.target.value)}
                  className="ui-input w-14 px-2"
                  aria-label={`Count for ${item.stuffName}`}
                />
                <button
                  type="button"
                  className="btn-secondary inline-flex h-8 w-8 items-center justify-center px-0"
                  aria-label={`Increase ${item.stuffName}`}
                  onClick={() => handleStep(item.id, item.count, 1)}
                >
                  <PlusIcon className="size-4" />
                </button>
              </div>
            </td>
            <td className="text-center">
              <button
                type="button"
                className="btn-danger inline-flex items-center justify-center"
                onClick={() => handleRemoveItem(item.id)}
                title="Remove item"
                aria-label={`Remove ${item.stuffName}`}
              >
                <XMarkIcon className="size-5" />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
