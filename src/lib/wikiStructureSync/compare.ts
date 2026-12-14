import { isUnmappedWikiType, mapWikiTypeToChapter } from "./chapterMap";
import { findNearMisses, normalizeName, resolveAlias } from "./normalize";
import type {
  CompareOptions,
  CompareResult,
  MissingStructure,
  ThinChapter,
  WikiStructure,
} from "./types";

const DEFAULT_OPTIONS: CompareOptions = {
  includeRelic: false,
  includeUnavailable: false,
  thinChapterThreshold: 2,
};

function shouldExclude(status: string, options: CompareOptions): boolean {
  const normalized = status.trim().toLowerCase();
  if (normalized === "unavailable" && !options.includeUnavailable) {
    return true;
  }
  if (normalized === "relic" && !options.includeRelic) {
    return true;
  }
  return false;
}

/**
 * Compare wiki Cargo structure inventory to local calculator building names.
 * Read-only: does not mutate recipe files or the Buildings registry.
 */
export function compareWikiToLocal(
  wikiStructures: WikiStructure[],
  localNames: string[],
  aliases: Record<string, string> = {},
  options: Partial<CompareOptions> = {}
): CompareResult {
  const opts: CompareOptions = { ...DEFAULT_OPTIONS, ...options };
  const localNormalized = new Map<string, string>();
  for (const name of localNames) {
    localNormalized.set(normalizeName(name), name);
  }
  const localNormalizedSet = new Set(localNormalized.keys());

  /** Keys present on wiki (all statuses) — used so orphans ignore filter flags. */
  const wikiKeysPresent = new Set<string>();
  const matchedWikiKeys = new Set<string>();
  const missingInCalculator: MissingStructure[] = [];
  const noBuildCostOnWiki: Array<{
    name: string;
    type: string;
    status: string;
  }> = [];

  const namedWiki = wikiStructures.filter((s) => Boolean(s.name));
  const considered = namedWiki.filter((s) => !shouldExclude(s.status, opts));

  for (const structure of namedWiki) {
    const key = resolveAlias(structure.name, aliases);
    wikiKeysPresent.add(key);
    if (localNormalizedSet.has(key)) {
      matchedWikiKeys.add(key);
    }
  }

  const typeStats = new Map<
    string,
    { wikiCount: number; matchedLocal: number }
  >();

  for (const structure of considered) {
    const key = resolveAlias(structure.name, aliases);
    const type = structure.type || "(unknown)";
    const stats = typeStats.get(type) ?? { wikiCount: 0, matchedLocal: 0 };
    stats.wikiCount += 1;

    const hasBuildCost = structure.buildAmount != null;

    if (localNormalizedSet.has(key)) {
      stats.matchedLocal += 1;
    } else {
      missingInCalculator.push({
        name: structure.name,
        type,
        status: structure.status || "",
        hasBuildCost,
        nearMisses: findNearMisses(structure.name, localNames),
      });
    }

    if (!hasBuildCost) {
      noBuildCostOnWiki.push({
        name: structure.name,
        type,
        status: structure.status || "",
      });
    }

    typeStats.set(type, stats);
  }

  const orphansInCalculator = localNames.filter(
    (name) => !wikiKeysPresent.has(normalizeName(name))
  );

  const thinChapters: ThinChapter[] = [];
  for (const [wikiType, stats] of [...typeStats.entries()].sort((a, b) =>
    a[0].localeCompare(b[0])
  )) {
    if (stats.wikiCount < opts.thinChapterThreshold) {
      continue;
    }
    const chapterFile = mapWikiTypeToChapter(wikiType);
    const thin =
      isUnmappedWikiType(wikiType) ||
      stats.matchedLocal === 0 ||
      stats.matchedLocal / stats.wikiCount < 0.5;
    if (thin) {
      thinChapters.push({
        wikiType,
        wikiCount: stats.wikiCount,
        matchedLocal: stats.matchedLocal,
        chapterFile,
      });
    }
  }

  missingInCalculator.sort(
    (a, b) => a.type.localeCompare(b.type) || a.name.localeCompare(b.name)
  );
  orphansInCalculator.sort((a, b) => a.localeCompare(b));
  noBuildCostOnWiki.sort(
    (a, b) => a.type.localeCompare(b.type) || a.name.localeCompare(b.name)
  );

  return {
    missingInCalculator,
    orphansInCalculator,
    thinChapters,
    noBuildCostOnWiki,
    matchedCount: matchedWikiKeys.size,
    wikiConsideredCount: considered.length,
    wikiTotalCount: wikiStructures.length,
    localCount: localNames.length,
  };
}
