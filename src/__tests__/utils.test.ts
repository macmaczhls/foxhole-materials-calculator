import { getBasePath } from "@/lib/utils";

describe("getBasePath", () => {
  const original = process.env.NEXT_PUBLIC_BASE_PATH;

  afterEach(() => {
    if (original === undefined) {
      delete process.env.NEXT_PUBLIC_BASE_PATH;
    } else {
      process.env.NEXT_PUBLIC_BASE_PATH = original;
    }
  });

  it("returns an empty string when NEXT_PUBLIC_BASE_PATH is unset", () => {
    delete process.env.NEXT_PUBLIC_BASE_PATH;
    expect(getBasePath()).toBe("");
  });

  it("returns NEXT_PUBLIC_BASE_PATH when set", () => {
    process.env.NEXT_PUBLIC_BASE_PATH = "/foxhole-materials-calculator";
    expect(getBasePath()).toBe("/foxhole-materials-calculator");
  });
});
