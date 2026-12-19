import { Liquids, Materials, RawResources } from "../lib/models";
import { formatNeedCount, toNeedCreditLines } from "../lib/needCredit";

describe("formatNeedCount", () => {
  test("adds a litre suffix for liquids", () => {
    expect(formatNeedCount(Liquids.Petrol, 25)).toBe("25L");
  });

  test("returns a plain count for solids", () => {
    expect(formatNeedCount(RawResources.Salvage, 40)).toBe("40");
  });
});

describe("toNeedCreditLines", () => {
  test("keeps remaining equal to demand when nothing is credited", () => {
    expect(
      toNeedCreditLines(
        [{ stuff: RawResources.Salvage, count: 50 }],
        [{ stuff: RawResources.Salvage, count: 50 }]
      )
    ).toEqual([
      {
        stuff: RawResources.Salvage,
        demand: 50,
        remaining: 50,
        credit: 0,
        covered: false,
      },
    ]);
  });

  test("records partial stock credit against remaining need", () => {
    expect(
      toNeedCreditLines(
        [{ stuff: RawResources.Salvage, count: 50 }],
        [{ stuff: RawResources.Salvage, count: 30 }]
      )
    ).toEqual([
      {
        stuff: RawResources.Salvage,
        demand: 50,
        remaining: 30,
        credit: 20,
        covered: false,
      },
    ]);
  });

  test("marks fully credited demand as covered even when remaining omitted it", () => {
    expect(
      toNeedCreditLines([{ stuff: RawResources.Salvage, count: 50 }], [])
    ).toEqual([
      {
        stuff: RawResources.Salvage,
        demand: 50,
        remaining: 0,
        credit: 50,
        covered: true,
      },
    ]);
  });

  test("keeps leftover remaining rows that were not in demand", () => {
    expect(
      toNeedCreditLines(
        [{ stuff: RawResources.Salvage, count: 10 }],
        [
          { stuff: RawResources.Salvage, count: 10 },
          { stuff: Materials.BasicMaterials, count: 4 },
          { stuff: RawResources.Components, count: 0 },
        ]
      )
    ).toEqual([
      {
        stuff: RawResources.Salvage,
        demand: 10,
        remaining: 10,
        credit: 0,
        covered: false,
      },
      {
        stuff: Materials.BasicMaterials,
        demand: 4,
        remaining: 4,
        credit: 0,
        covered: false,
      },
    ]);
  });

  test("does not treat zero-count demand as covered", () => {
    expect(
      toNeedCreditLines([{ stuff: RawResources.Salvage, count: 0 }], [])
    ).toEqual([
      {
        stuff: RawResources.Salvage,
        demand: 0,
        remaining: 0,
        credit: 0,
        covered: false,
      },
    ]);
  });
});
