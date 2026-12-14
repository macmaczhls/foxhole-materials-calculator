import {
  DEFAULT_USER_AGENT,
  DEFAULT_WIKI_API,
  fetchAllCargoRows,
  type FetchCargoOptions,
} from "../wikiVehicleSync/cargo";
import type { CargoQueryResponse, WikiStructure } from "./types";

export { DEFAULT_USER_AGENT, DEFAULT_WIKI_API, fetchAllCargoRows };
export type { FetchCargoOptions };

function rowField(
  title: Record<string, string | undefined>,
  ...keys: string[]
): string {
  for (const key of keys) {
    const value = title[key];
    if (value !== undefined && value !== null) {
      return String(value);
    }
  }
  return "";
}

/** Parse Cargo `build_amount` string into a count, or null when absent/invalid. */
export function parseBuildAmount(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }
  const value = Number(trimmed);
  return Number.isFinite(value) ? value : null;
}

/** Parse Cargo `structures` query JSON into typed rows. */
export function parseStructuresCargo(
  response: CargoQueryResponse
): WikiStructure[] {
  if (response.error) {
    throw new Error(
      `Cargo structures error: ${response.error.code ?? "unknown"} ${response.error.info ?? ""}`.trim()
    );
  }
  return (response.cargoquery ?? []).map((row) => {
    const title = row.title ?? {};
    return {
      name: rowField(title, "name", "Name"),
      type: rowField(title, "type", "Type"),
      constructionType: rowField(
        title,
        "construction type",
        "construction_type",
        "ConstructionType",
        "constructionType"
      ),
      builtWith: rowField(
        title,
        "built with",
        "built_with",
        "BuiltWith",
        "builtWith"
      ),
      buildMaterial: rowField(
        title,
        "build material",
        "build_material",
        "BuildMaterial",
        "buildMaterial"
      ),
      buildAmount: parseBuildAmount(
        rowField(
          title,
          "build amount",
          "build_amount",
          "BuildAmount",
          "buildAmount"
        )
      ),
      image: rowField(title, "image", "Image"),
      status: rowField(title, "status", "Status"),
    };
  });
}

export async function fetchWikiStructures(
  options: FetchCargoOptions = {}
): Promise<WikiStructure[]> {
  const pages = await fetchAllCargoRows(
    {
      tables: "structures",
      fields:
        "name,type,construction_type,built_with,build_material,build_amount,image,status",
    },
    options
  );
  return pages.flatMap(parseStructuresCargo);
}
