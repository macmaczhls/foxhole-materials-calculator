import {
  DEPLOY_CACHE_BUST_PARAM,
  buildCacheBustedHref,
  buildDeployVersionUrl,
  checkForNewerDeploy,
  getClientDeployVersion,
  parseDeployVersionPayload,
  resolveDeployVersionUrl,
  shouldReloadForNewDeploy,
} from "@/lib/deployVersion";

describe("getClientDeployVersion", () => {
  it("returns the public env version when set", () => {
    expect(
      getClientDeployVersion({ NEXT_PUBLIC_DEPLOY_VERSION: " abc123 " })
    ).toBe("abc123");
  });

  it("falls back to dev when unset", () => {
    expect(getClientDeployVersion({})).toBe("dev");
  });
});

describe("buildDeployVersionUrl", () => {
  it("builds a root-relative URL with a cache-bust query", () => {
    expect(buildDeployVersionUrl("", "t1")).toBe("/deploy-version.json?_=t1");
  });

  it("prefixes the GitHub Pages base path", () => {
    expect(buildDeployVersionUrl("/foxhole-materials-calculator", "t2")).toBe(
      "/foxhole-materials-calculator/deploy-version.json?_=t2"
    );
  });

  it("tolerates a trailing slash on the base path", () => {
    expect(buildDeployVersionUrl("/foxhole-materials-calculator/", "t3")).toBe(
      "/foxhole-materials-calculator/deploy-version.json?_=t3"
    );
  });
});

describe("resolveDeployVersionUrl", () => {
  it("uses the provided base path", () => {
    expect(resolveDeployVersionUrl("now", "/repo")).toBe(
      "/repo/deploy-version.json?_=now"
    );
  });
});

describe("parseDeployVersionPayload", () => {
  it("reads a valid version string", () => {
    expect(parseDeployVersionPayload({ version: "deadbeef" })).toBe(
      "deadbeef"
    );
  });

  it("rejects missing or empty versions", () => {
    expect(parseDeployVersionPayload(null)).toBeNull();
    expect(parseDeployVersionPayload({})).toBeNull();
    expect(parseDeployVersionPayload({ version: "  " })).toBeNull();
    expect(parseDeployVersionPayload({ version: 42 })).toBeNull();
  });
});

describe("shouldReloadForNewDeploy", () => {
  it("reloads when the live version differs from the baked client version", () => {
    expect(
      shouldReloadForNewDeploy({
        clientVersion: "old",
        serverVersion: "new",
      })
    ).toBe(true);
  });

  it("does not reload when versions match", () => {
    expect(
      shouldReloadForNewDeploy({
        clientVersion: "same",
        serverVersion: "same",
      })
    ).toBe(false);
  });

  it("does not reload for local/dev client builds", () => {
    expect(
      shouldReloadForNewDeploy({
        clientVersion: "dev",
        serverVersion: "new",
      })
    ).toBe(false);
  });

  it("does not reload when the server version is unknown", () => {
    expect(
      shouldReloadForNewDeploy({
        clientVersion: "old",
        serverVersion: null,
      })
    ).toBe(false);
  });

  it("does not loop when the URL already carries this deploy id", () => {
    expect(
      shouldReloadForNewDeploy({
        clientVersion: "old",
        serverVersion: "new",
        currentSearch: `?${DEPLOY_CACHE_BUST_PARAM}=new`,
      })
    ).toBe(false);
  });
});

describe("buildCacheBustedHref", () => {
  it("sets the deploy query on the current path", () => {
    expect(
      buildCacheBustedHref(
        "https://macmaczhls.github.io/foxhole-materials-calculator/",
        "sha1"
      )
    ).toBe(`/foxhole-materials-calculator/?${DEPLOY_CACHE_BUST_PARAM}=sha1`);
  });

  it("preserves existing query params and hash", () => {
    expect(
      buildCacheBustedHref(
        "https://example.test/app/?tab=report#top",
        "sha2"
      )
    ).toBe(`/app/?tab=report&${DEPLOY_CACHE_BUST_PARAM}=sha2#top`);
  });
});

describe("checkForNewerDeploy", () => {
  const href = "https://macmaczhls.github.io/foxhole-materials-calculator/";

  it("skips fetch for local/dev client builds", async () => {
    const fetchImpl = jest.fn();
    const navigate = jest.fn();

    await expect(
      checkForNewerDeploy({
        clientVersion: "dev",
        href,
        search: "",
        fetchImpl: fetchImpl as unknown as typeof fetch,
        navigate,
      })
    ).resolves.toBe(false);

    expect(fetchImpl).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();
  });

  it("navigates with a cache-busting query when versions differ", async () => {
    const fetchImpl = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ version: "new-sha" }),
    });
    const navigate = jest.fn();

    await expect(
      checkForNewerDeploy({
        clientVersion: "old-sha",
        basePath: "/foxhole-materials-calculator",
        href,
        search: "",
        now: () => 123,
        fetchImpl: fetchImpl as unknown as typeof fetch,
        navigate,
      })
    ).resolves.toBe(true);

    expect(fetchImpl).toHaveBeenCalledWith(
      "/foxhole-materials-calculator/deploy-version.json?_=123",
      expect.objectContaining({ cache: "no-store" })
    );
    expect(navigate).toHaveBeenCalledWith(
      `/foxhole-materials-calculator/?${DEPLOY_CACHE_BUST_PARAM}=new-sha`
    );
  });

  it("does not navigate when versions match", async () => {
    const fetchImpl = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ version: "same-sha" }),
    });
    const navigate = jest.fn();

    await expect(
      checkForNewerDeploy({
        clientVersion: "same-sha",
        href,
        search: "",
        fetchImpl: fetchImpl as unknown as typeof fetch,
        navigate,
      })
    ).resolves.toBe(false);

    expect(navigate).not.toHaveBeenCalled();
  });

  it("ignores network failures", async () => {
    const fetchImpl = jest.fn().mockRejectedValue(new Error("offline"));
    const navigate = jest.fn();

    await expect(
      checkForNewerDeploy({
        clientVersion: "old-sha",
        href,
        search: "",
        fetchImpl: fetchImpl as unknown as typeof fetch,
        navigate,
      })
    ).resolves.toBe(false);

    expect(navigate).not.toHaveBeenCalled();
  });
});

