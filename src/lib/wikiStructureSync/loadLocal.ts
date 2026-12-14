import { Buildings } from "../models";

/** Display names from the Buildings registry (calculator inventory). */
export function loadLocalBuildingNames(): string[] {
  return Object.values(Buildings);
}
