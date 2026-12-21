"use client";

import { useSyncExternalStore } from "react";

export const LG_QUERY = "(min-width: 1024px)";

function subscribeLgUp(onStoreChange: () => void) {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return () => {};
  }

  const media = window.matchMedia(LG_QUERY);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getLgUpSnapshot() {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia(LG_QUERY).matches;
}

function getLgUpServerSnapshot() {
  return false;
}

/** True from the Tailwind `lg` breakpoint up. Desktop shell stays A1. */
export function useIsLgUp() {
  return useSyncExternalStore(
    subscribeLgUp,
    getLgUpSnapshot,
    getLgUpServerSnapshot
  );
}
