"use client";

import { useState } from "react";
import { PlusIcon } from "@heroicons/react/24/solid";
import { AddItemForm } from "./AddItemForm";
import { ExistingItemsList } from "./ExistingItemsList";

interface ExistingItemsProps {
  initialShowAddForm?: boolean;
  onAddFormClose?: () => void;
  embedded?: boolean;
  showHeading?: boolean;
}

export function ExistingItems({
  initialShowAddForm = false,
  onAddFormClose,
  embedded = false,
  showHeading = true,
}: ExistingItemsProps) {
  const [showAddForm, setShowAddForm] = useState(initialShowAddForm);

  const closeAddForm = () => {
    setShowAddForm(false);
    onAddFormClose?.();
  };

  return (
    <div className={embedded ? "" : "panel m-6"}>
      <div
        className={`mb-3 flex items-center ${
          showHeading ? "justify-between" : "justify-end"
        }`}
      >
        {showHeading ? <h2 className="section-title">Existing items</h2> : null}
        {!showAddForm && (
          <button
            type="button"
            className="btn-primary inline-flex items-center"
            onClick={() => setShowAddForm(true)}
          >
            <PlusIcon className="size-4 mr-1" /> Add
          </button>
        )}
      </div>

      {showAddForm && <AddItemForm onClose={closeAddForm} />}

      <ExistingItemsList />
    </div>
  );
}
