import { formatNeedSummary } from "@/lib/needSummary";
import { Materials, RawResources } from "@/lib/models";

describe("formatNeedSummary", () => {
  it("shows awaiting data when there is no demand", () => {
    expect(
      formatNeedSummary({
        hasDemand: false,
        remaining: [],
        sites: [],
      })
    ).toBe("Need: awaiting data");
  });

  it("summarizes remaining materials and the first production site", () => {
    expect(
      formatNeedSummary({
        hasDemand: true,
        remaining: [
          { stuff: Materials.BasicMaterials, remaining: 100 },
          { stuff: RawResources.Salvage, remaining: 40 },
        ],
        sites: ["Garage"],
      })
    ).toBe("Need: 100 Basic Materials +1 · Garage");
  });

  it("reports covered when remaining amounts are zero", () => {
    expect(
      formatNeedSummary({
        hasDemand: true,
        remaining: [{ stuff: RawResources.Salvage, remaining: 0 }],
        sites: ["Materials Factory"],
      })
    ).toBe("Need: covered · Materials Factory");
  });
});
