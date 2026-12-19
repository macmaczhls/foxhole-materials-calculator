"use client";

import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  addRow,
  changeCount,
  changeStuff,
  deleteRow,
  selectRows,
} from "@/lib/features/desiredSlice";
import { useIsLgUp } from "../hooks/useIsLgUp";
import StuffCombobox from "./StuffCombobox";
import { XMarkIcon, PlusIcon } from "@heroicons/react/24/solid";

interface DesiredOutputProps {
  embedded?: boolean;
  focusedRowId?: string | null;
  onFocusRow?: (rowId: string) => void;
}

export function DesiredOutput({
  embedded = false,
  focusedRowId,
  onFocusRow,
}: DesiredOutputProps) {
  const rows = useAppSelector(selectRows);
  const dispatch = useAppDispatch();
  const isLgUp = useIsLgUp();

  const canDelete = rows.length > 1;

  const countInput = (rowId: string, count: number) => (
    <input
      type="number"
      min={0}
      value={count}
      onChange={(e) => dispatch(changeCount({ rowId, value: e.target.value }))}
      className="ui-input w-full px-2"
      aria-label="Desired count"
    />
  );

  const stuffPicker = (rowId: string, stuffName: string) => (
    <StuffCombobox
      value={stuffName}
      onChange={(v) => {
        dispatch(changeStuff({ rowId, value: v }));
        onFocusRow?.(rowId);
      }}
      placeholder="Search..."
    />
  );

  const deleteButton = (rowId: string) => (
    <button
      type="button"
      title={canDelete ? "Delete row" : "Cannot delete the only row"}
      className={`btn-danger inline-flex items-center justify-center ${!canDelete ? "btn-disabled" : ""}`}
      onClick={() => canDelete && dispatch(deleteRow(rowId))}
      disabled={!canDelete}
    >
      <XMarkIcon className="size-5" />
    </button>
  );

  return (
    <div className={embedded ? "" : "panel m-6"}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="section-title">Desired items</h2>
        <button
          type="button"
          className="btn-primary inline-flex items-center"
          onClick={() => dispatch(addRow())}
        >
          <PlusIcon className="mr-1 size-4" /> Add
        </button>
      </div>

      {isLgUp ? (
        <>
          {/*
            Avoid overflow clipping so StuffCombobox can use CSS-positioned
            options (no Headless UI `anchor` / Floating UI wheel listener).
          */}
          <table className="ui-table w-full table-fixed">
            <thead>
              <tr>
                <th className="w-16 text-left">Count</th>
                <th className="text-left">Desired stuff</th>
                <th className="w-12 text-center">Delete</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{countInput(row.id, row.count)}</td>
                  <td className="min-w-0 px-2">
                    {stuffPicker(row.id, row.stuffName)}
                  </td>
                  <td className="text-center">{deleteButton(row.id)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : (
        <ul className="flex flex-col gap-3">
          {rows.map((row) => {
            const isFocused = Boolean(onFocusRow && focusedRowId === row.id);
            return (
              <li
                key={row.id}
                className={`rounded-lg border border-[var(--border-600)] p-3 ${
                  isFocused ? "bg-[var(--panel-300)]" : ""
                }`}
                aria-current={isFocused ? "true" : undefined}
                onClick={onFocusRow ? () => onFocusRow(row.id) : undefined}
              >
                {stuffPicker(row.id, row.stuffName)}
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-xs uppercase tracking-wider text-muted-400">
                    Count
                  </span>
                  <div className="w-20">{countInput(row.id, row.count)}</div>
                  <div className="ml-auto">{deleteButton(row.id)}</div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
