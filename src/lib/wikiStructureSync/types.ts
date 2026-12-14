/** Wiki Cargo `structures` row (subset used by the sync script). */
export interface WikiStructure {
  name: string;
  type: string;
  constructionType: string;
  builtWith: string;
  buildMaterial: string;
  /** Parsed `build_amount`; `null` when Cargo omits or blanks the field. */
  buildAmount: number | null;
  image: string;
  status: string;
}

export interface CompareOptions {
  includeRelic: boolean;
  includeUnavailable: boolean;
  /** Wiki types with at least this many structures that look thin locally. */
  thinChapterThreshold: number;
}

export interface MissingStructure {
  name: string;
  type: string;
  status: string;
  /** True when Cargo lists a non-empty build amount. */
  hasBuildCost: boolean;
  nearMisses: string[];
}

export interface ThinChapter {
  wikiType: string;
  wikiCount: number;
  matchedLocal: number;
  chapterFile: string | null;
}

export interface CompareResult {
  missingInCalculator: MissingStructure[];
  orphansInCalculator: string[];
  thinChapters: ThinChapter[];
  /** Considered wiki rows with empty/missing build amount. */
  noBuildCostOnWiki: Array<{ name: string; type: string; status: string }>;
  matchedCount: number;
  wikiConsideredCount: number;
  wikiTotalCount: number;
  localCount: number;
}

export interface CargoQueryResponse {
  cargoquery?: Array<{ title: Record<string, string | undefined> }>;
  error?: { code?: string; info?: string };
}
