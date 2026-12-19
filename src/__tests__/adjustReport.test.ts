import { Materials, RawResources } from "../lib/models";
import { ProductionBuildings } from "../lib/buildings/production";
import { HardDefenceBuildings } from "../lib/buildings/hardDefence";
import { RecipiesByStuff } from "../lib/recipes";
import { buildRecipeTree, selectRecipeAtPath } from "../lib/recipeTree";
import { adjustReport } from "../lib/services/adjustReport";
import { calculateComponents } from "../lib/services/calculateComponents";
import { selectAdjustedReport, selectNeedMaterials } from "../lib/selectors";
import type { RootState } from "../lib/store";
import type { DesiredRow } from "../lib/features/desiredSlice";
import type { ExistingItem } from "../lib/features/existingSlice";

const mustBuild = (targetStuff: string, recipeIndex = 0) => {
  const tree = buildRecipeTree(targetStuff, recipeIndex);
  if (!tree) throw new Error(`No recipes for ${targetStuff}`);
  return tree;
};

describe("adjustReport", () => {
  test("returns empty arrays when no rows are present", () => {
    expect(adjustReport([], [])).toEqual({
      initial: [],
      raw: [],
      excess: [],
      excessResult: [],
    });
  });

  test("skips rows without a recipeTree or with non-positive count", () => {
    expect(
      adjustReport(
        [
          { count: 5, recipeTree: undefined },
          {
            count: 0,
            recipeTree: mustBuild(Materials.ConstructionMaterials),
          },
          {
            count: -1,
            recipeTree: mustBuild(Materials.ConstructionMaterials),
          },
        ],
        []
      )
    ).toEqual({
      initial: [],
      raw: [],
      excess: [],
      excessResult: [],
    });
  });

  test("matches calculateComponents for a single desired row without inventory", () => {
    const tree = mustBuild(Materials.ConstructionMaterials);
    const expected = calculateComponents(tree, 3);

    expect(adjustReport([{ count: 3, recipeTree: tree }], [])).toEqual(
      expected
    );
  });

  test("aggregates components from multiple desired rows", () => {
    const cmTree = mustBuild(Materials.ConstructionMaterials);
    const pcmTree = mustBuild(Materials.ProcessedConstructionMaterials);
    const cm = calculateComponents(cmTree, 2);
    const pcm = calculateComponents(pcmTree, 1);

    const result = adjustReport(
      [
        { count: 2, recipeTree: cmTree },
        { count: 1, recipeTree: pcmTree },
      ],
      []
    );

    const salvage =
      (cm.raw.find((e) => e.stuff === RawResources.Salvage)?.count ?? 0) +
      (pcm.raw.find((e) => e.stuff === RawResources.Salvage)?.count ?? 0);
    const components =
      (cm.raw.find((e) => e.stuff === RawResources.Components)?.count ?? 0) +
      (pcm.raw.find((e) => e.stuff === RawResources.Components)?.count ?? 0);

    expect(result.raw).toEqual(
      expect.arrayContaining([
        { stuff: RawResources.Salvage, count: salvage },
        { stuff: RawResources.Components, count: components },
      ])
    );
  });

  test("subtracts existing raw materials from initial and raw", () => {
    const tree = mustBuild(Materials.ConstructionMaterials);
    const unadjusted = calculateComponents(tree, 5);

    const result = adjustReport(
      [{ count: 5, recipeTree: tree }],
      [{ stuffName: RawResources.Salvage, count: 20 }]
    );

    const expectedSalvage =
      (unadjusted.raw.find((e) => e.stuff === RawResources.Salvage)?.count ??
        0) - 20;

    expect(result.initial).toEqual([
      { stuff: RawResources.Salvage, count: expectedSalvage },
    ]);
    expect(result.raw).toEqual([
      { stuff: RawResources.Salvage, count: expectedSalvage },
    ]);
  });

  test("credits owned Construction Materials via recipe graph (default CM recipe)", () => {
    // Demand expanded to Salvage; own CM that is not itself in raw.
    const rmTree = mustBuild(Materials.RefinedMaterials);
    const unadjusted = calculateComponents(rmTree, 1);
    const salvageBefore =
      unadjusted.raw.find((e) => e.stuff === RawResources.Salvage)?.count ?? 0;

    const result = adjustReport(
      [{ count: 1, recipeTree: rmTree }],
      [{ stuffName: Materials.ConstructionMaterials, count: 5 }]
    );

    // Default CM recipe: 10 Salvage → 1 CM
    expect(
      result.raw.find((e) => e.stuff === RawResources.Salvage)?.count
    ).toBe(salvageBefore - 50);
  });

  test("credits owned Diesel Power Plant via construction BOM, not fuel", () => {
    const plant = ProductionBuildings.DieselPowerPlant;
    const tree = mustBuild(plant);
    expect(tree.selectedRecipe.required).toEqual([
      { stuff: Materials.BasicMaterials, count: 150 },
    ]);
    expect(
      RecipiesByStuff.get(plant)!.every((r) => r.outputPowerMw == null)
    ).toBe(true);

    const unadjusted = calculateComponents(tree, 2);
    // Basic Materials expand to Salvage in the raw BOM.
    expect(unadjusted.raw).toEqual([
      { stuff: RawResources.Salvage, count: 600 },
    ]);

    const result = adjustReport(
      [{ count: 2, recipeTree: tree }],
      [{ stuffName: plant, count: 1 }]
    );

    // Owned plant credits one construction batch via the plant recipe graph
    // (Salvage via Basic Materials), never a Diesel fuel cycle.
    expect(result.raw).toEqual([{ stuff: RawResources.Salvage, count: 300 }]);
    expect(result.raw.find((e) => e.stuff === "Diesel")).toBeUndefined();
  });

  test("credits owned Bunker (Tier 2) via flat construction BOM", () => {
    const bunker = HardDefenceBuildings.BunkerTier2;
    const tree = mustBuild(bunker);
    expect(tree.selectedRecipe.required).toEqual([
      { stuff: Materials.BasicMaterials, count: 75 },
    ]);
    // Flat recipe: no lower-tier bunker as an input
    expect(
      tree.selectedRecipe.required.some((r) =>
        r.stuff.startsWith("Bunker (Tier")
      )
    ).toBe(false);

    const unadjusted = calculateComponents(tree, 2);
    expect(unadjusted.raw).toEqual([
      { stuff: RawResources.Salvage, count: 300 },
    ]);

    const result = adjustReport(
      [{ count: 2, recipeTree: tree }],
      [{ stuffName: bunker, count: 1 }]
    );

    expect(result.raw).toEqual([{ stuff: RawResources.Salvage, count: 150 }]);
  });

  test("credits owned Processed Construction Materials via recipe graph", () => {
    const rmTree = mustBuild(Materials.RefinedMaterials);
    const unadjusted = calculateComponents(rmTree, 1);
    const salvageBefore =
      unadjusted.raw.find((e) => e.stuff === RawResources.Salvage)?.count ?? 0;
    const componentsBefore =
      unadjusted.raw.find((e) => e.stuff === RawResources.Components)?.count ??
      0;

    const result = adjustReport(
      [{ count: 1, recipeTree: rmTree }],
      [{ stuffName: Materials.ProcessedConstructionMaterials, count: 2 }]
    );

    // Default PCM: 3 CM + 20 Components; each CM = 10 Salvage → 30 Salvage + 20 Components per PCM
    expect(
      result.raw.find((e) => e.stuff === RawResources.Salvage)?.count
    ).toBe(salvageBefore - 60);
    expect(
      result.raw.find((e) => e.stuff === RawResources.Components)?.count
    ).toBe(componentsBefore - 40);
  });

  test("credits owned Refined Materials via recipe graph", () => {
    // Two RM rows so raw Salvage/Components remain after crediting 3 owned RM.
    const rmTree = mustBuild(Materials.RefinedMaterials);
    const rows = [
      { count: 3, recipeTree: rmTree },
      { count: 3, recipeTree: rmTree },
    ];
    const demand = adjustReport(rows, []);
    const salvageBefore =
      demand.raw.find((e) => e.stuff === RawResources.Salvage)?.count ?? 0;
    const componentsBefore =
      demand.raw.find((e) => e.stuff === RawResources.Components)?.count ?? 0;

    const result = adjustReport(rows, [
      { stuffName: Materials.RefinedMaterials, count: 3 },
    ]);

    // Default RM: 3 PCM + 20 Components → 90 Salvage + 80 Components per RM
    expect(
      result.raw.find((e) => e.stuff === RawResources.Salvage)?.count
    ).toBe(salvageBefore - 270);
    expect(
      result.raw.find((e) => e.stuff === RawResources.Components)?.count
    ).toBe(componentsBefore - 240);
  });

  test("uses the selected recipe from a desired RecipeTree for inventory credit", () => {
    const cmRecipes = RecipiesByStuff.get(Materials.ConstructionMaterials)!;
    // Second CM recipe: 25 Salvage → 1 CM + 5 Barbed Wire
    const costlyCm = cmRecipes[1];
    const pcmTree = selectRecipeAtPath(
      mustBuild(Materials.ProcessedConstructionMaterials),
      [
        Materials.ProcessedConstructionMaterials,
        Materials.ConstructionMaterials,
      ],
      costlyCm
    )!;

    const unadjusted = calculateComponents(pcmTree, 1);
    const salvageBefore =
      unadjusted.raw.find((e) => e.stuff === RawResources.Salvage)?.count ?? 0;

    // Own 1 CM; credit should use the selected 25-Salvage recipe from the desired tree
    const result = adjustReport(
      [{ count: 1, recipeTree: pcmTree }],
      [{ stuffName: Materials.ConstructionMaterials, count: 1 }]
    );

    expect(
      result.raw.find((e) => e.stuff === RawResources.Salvage)?.count
    ).toBe(salvageBefore - 25);
  });

  test("clamps credits so requirements never go negative", () => {
    const tree = mustBuild(Materials.ConstructionMaterials);
    const result = adjustReport(
      [{ count: 1, recipeTree: tree }],
      [{ stuffName: RawResources.Salvage, count: 999 }]
    );

    expect(result.initial).toEqual([]);
    expect(result.raw).toEqual([]);
  });

  test("ignores zero-count existing inventory", () => {
    const tree = mustBuild(Materials.ConstructionMaterials);
    const expected = calculateComponents(tree, 1);

    expect(
      adjustReport(
        [{ count: 1, recipeTree: tree }],
        [{ stuffName: RawResources.Salvage, count: 0 }]
      )
    ).toEqual(expected);
  });
});

describe("selectAdjustedReport", () => {
  const createState = (
    rows: DesiredRow[],
    existingItems: ExistingItem[] = []
  ): RootState =>
    ({
      desired: { rows },
      existing: { items: existingItems },
    }) as RootState;

  test("wires rows and existing items through adjustReport", () => {
    const tree = mustBuild(Materials.ConstructionMaterials);
    const state = createState(
      [
        {
          id: "1",
          count: 2,
          stuffName: Materials.ConstructionMaterials,
          recipeTree: tree,
        },
      ],
      [{ id: "e1", stuffName: RawResources.Salvage, count: 5 }]
    );

    expect(selectAdjustedReport(state)).toEqual(
      adjustReport(
        [{ count: 2, recipeTree: tree }],
        [{ stuffName: RawResources.Salvage, count: 5 }]
      )
    );
  });

  test("memoizes when inputs are unchanged", () => {
    const tree = mustBuild(Materials.BasicMaterials);
    const state = createState([
      {
        id: "1",
        count: 1,
        stuffName: Materials.BasicMaterials,
        recipeTree: tree,
      },
    ]);

    const first = selectAdjustedReport(state);
    const second = selectAdjustedReport(state);
    expect(first).toBe(second);
  });
});

describe("selectNeedMaterials", () => {
  const createState = (
    rows: DesiredRow[],
    existingItems: ExistingItem[] = []
  ): RootState =>
    ({
      desired: { rows },
      existing: { items: existingItems },
    }) as RootState;

  test("pairs unadjusted demand with remaining need for stock credit", () => {
    const tree = mustBuild(Materials.ConstructionMaterials);
    const state = createState(
      [
        {
          id: "1",
          count: 5,
          stuffName: Materials.ConstructionMaterials,
          recipeTree: tree,
        },
      ],
      [{ id: "e1", stuffName: RawResources.Salvage, count: 20 }]
    );

    const need = selectNeedMaterials(state);
    const salvage = need.raw.find(
      (line) => line.stuff === RawResources.Salvage
    );

    expect(salvage).toEqual({
      stuff: RawResources.Salvage,
      demand: 50,
      remaining: 30,
      credit: 20,
      covered: false,
    });
    expect(need.hasDemand).toBe(true);
    expect(need.initial).toEqual([
      {
        stuff: RawResources.Salvage,
        demand: 30,
        remaining: 30,
        credit: 0,
        covered: false,
      },
    ]);
  });

  test("keeps covered raw lines after inventory clears remaining need", () => {
    const tree = mustBuild(Materials.ConstructionMaterials);
    const state = createState(
      [
        {
          id: "1",
          count: 5,
          stuffName: Materials.ConstructionMaterials,
          recipeTree: tree,
        },
      ],
      [{ id: "e1", stuffName: RawResources.Salvage, count: 50 }]
    );

    expect(selectAdjustedReport(state).raw).toEqual([]);
    expect(selectNeedMaterials(state).hasDemand).toBe(true);
    expect(selectNeedMaterials(state).initial).toEqual([]);
    expect(
      selectNeedMaterials(state).raw.find(
        (line) => line.stuff === RawResources.Salvage
      )
    ).toEqual({
      stuff: RawResources.Salvage,
      demand: 50,
      remaining: 0,
      credit: 50,
      covered: true,
    });
  });
});
