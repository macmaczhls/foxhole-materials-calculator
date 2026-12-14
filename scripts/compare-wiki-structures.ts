#!/usr/bin/env npx tsx
/**
 * Read-only compare: foxhole.wiki.gg Cargo structures vs local Buildings.
 *
 * Usage:
 *   npm run compare:wiki-structures
 *   npm run compare:wiki-structures -- --include-relic --out tmp/wiki-structures.md
 *   npm run compare:wiki-structures -- --offline --cache-dir tmp
 *   npm run compare:wiki-structures -- --fixture
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  DEFAULT_ALIASES,
  compareWikiToLocal,
  fetchWikiStructures,
  formatMarkdownReport,
  formatTextReport,
  loadLocalBuildingNames,
  parseStructuresCargo,
  type CargoQueryResponse,
  type CompareResult,
  type WikiStructure,
} from "../src/lib/wikiStructureSync";

interface CliOptions {
  includeRelic: boolean;
  includeUnavailable: boolean;
  json: boolean;
  out: string | null;
  cacheDir: string;
  offline: boolean;
  refresh: boolean;
  fixture: boolean;
  thinChapterThreshold: number;
  help: boolean;
}

function printHelp(): void {
  console.log(`compare-wiki-structures — Cargo wiki ↔ calculator diff (read-only)

Options:
  --include-relic          Include wiki status=Relic in missing report
  --include-unavailable    Include wiki status=Unavailable in missing report
  --json                   Print JSON instead of a text table
  --out <file>             Also write a Markdown report to this path
  --cache-dir <dir>        Cache directory (default: tmp)
  --offline                Use cache only (no network)
  --refresh                Force re-fetch and overwrite cache
  --fixture                Use bundled sample Cargo fixtures (offline)
  --thin-threshold <n>     Min wiki structures per type for thin-chapter check (default: 2)
  --help                   Show this help
`);
}

function parseArgs(argv: string[]): CliOptions {
  const options: CliOptions = {
    includeRelic: false,
    includeUnavailable: false,
    json: false,
    out: null,
    cacheDir: "tmp",
    offline: false,
    refresh: false,
    fixture: false,
    thinChapterThreshold: 2,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    switch (arg) {
      case "--include-relic":
        options.includeRelic = true;
        break;
      case "--include-unavailable":
        options.includeUnavailable = true;
        break;
      case "--json":
        options.json = true;
        break;
      case "--out":
        options.out = argv[++i] ?? null;
        if (!options.out) throw new Error("--out requires a file path");
        break;
      case "--cache-dir":
        options.cacheDir = argv[++i] ?? "tmp";
        break;
      case "--offline":
        options.offline = true;
        break;
      case "--refresh":
        options.refresh = true;
        break;
      case "--fixture":
        options.fixture = true;
        break;
      case "--thin-threshold": {
        const raw = argv[++i];
        const value = Number(raw);
        if (!Number.isFinite(value) || value < 1) {
          throw new Error("--thin-threshold requires a positive number");
        }
        options.thinChapterThreshold = value;
        break;
      }
      case "--help":
      case "-h":
        options.help = true;
        break;
      default:
        throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return options;
}

async function loadJsonFile<T>(filePath: string): Promise<T> {
  const raw = await readFile(filePath, "utf8");
  return JSON.parse(raw) as T;
}

async function loadFixtures(): Promise<WikiStructure[]> {
  const base = path.join(process.cwd(), "src/lib/wikiStructureSync/fixtures");
  return parseStructuresCargo(
    await loadJsonFile<CargoQueryResponse>(
      path.join(base, "cargo-structures-sample.json")
    )
  );
}

async function loadFromCache(
  cacheDir: string
): Promise<WikiStructure[] | null> {
  try {
    return await loadJsonFile<WikiStructure[]>(
      path.join(cacheDir, "wiki-structures-cache.json")
    );
  } catch {
    return null;
  }
}

async function saveCache(
  cacheDir: string,
  structures: WikiStructure[]
): Promise<void> {
  await mkdir(cacheDir, { recursive: true });
  await writeFile(
    path.join(cacheDir, "wiki-structures-cache.json"),
    JSON.stringify(structures, null, 2),
    "utf8"
  );
  await writeFile(
    path.join(cacheDir, "wiki-structures-sync-cache-meta.json"),
    JSON.stringify({ fetchedAt: new Date().toISOString() }, null, 2),
    "utf8"
  );
}

async function loadWikiData(options: CliOptions): Promise<{
  structures: WikiStructure[];
  source: string;
}> {
  if (options.fixture) {
    const structures = await loadFixtures();
    return { structures, source: "fixture" };
  }

  if (options.offline && options.refresh) {
    throw new Error("Cannot combine --offline and --refresh");
  }

  if (options.offline) {
    const cached = await loadFromCache(options.cacheDir);
    if (!cached) {
      throw new Error(
        `No cache in ${options.cacheDir}. Run without --offline once, or pass --fixture.`
      );
    }
    return { structures: cached, source: `cache:${options.cacheDir}` };
  }

  try {
    const structures = await fetchWikiStructures();
    await saveCache(options.cacheDir, structures);
    return { structures, source: "network" };
  } catch (error) {
    const cached = await loadFromCache(options.cacheDir);
    if (cached && !options.refresh) {
      console.error(
        `Network fetch failed (${error instanceof Error ? error.message : error}); using cache.`
      );
      return {
        structures: cached,
        source: `cache-fallback:${options.cacheDir}`,
      };
    }
    throw error;
  }
}

function buildResult(
  structures: WikiStructure[],
  options: CliOptions
): CompareResult {
  return compareWikiToLocal(
    structures,
    loadLocalBuildingNames(),
    DEFAULT_ALIASES,
    {
      includeRelic: options.includeRelic,
      includeUnavailable: options.includeUnavailable,
      thinChapterThreshold: options.thinChapterThreshold,
    }
  );
}

async function main(): Promise<void> {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    printHelp();
    return;
  }

  const { structures, source } = await loadWikiData(options);
  const result = buildResult(structures, options);

  if (options.json) {
    console.log(JSON.stringify({ source, result }, null, 2));
  } else {
    console.log(`Data source: ${source}`);
    console.log(formatTextReport(result));
  }

  if (options.out) {
    await mkdir(path.dirname(path.resolve(options.out)), { recursive: true });
    await writeFile(options.out, formatMarkdownReport(result), "utf8");
    console.error(`Wrote Markdown report to ${options.out}`);
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
