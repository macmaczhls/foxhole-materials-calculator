import { getBasePath } from "./utils";

export const DEPLOY_VERSION_FILE = "deploy-version.json";
export const DEPLOY_CACHE_BUST_PARAM = "_deploy";

export type DeployVersionPayload = {
  version: string;
  generatedAt?: string;
};

type DeployVersionEnv = {
  NEXT_PUBLIC_DEPLOY_VERSION?: string | undefined;
};

/**
 * Version baked into the client bundle at build time.
 * Access `process.env.NEXT_PUBLIC_DEPLOY_VERSION` directly so Next.js inlines it.
 */
export function getClientDeployVersion(env?: DeployVersionEnv): string {
  const version = env
    ? env.NEXT_PUBLIC_DEPLOY_VERSION
    : process.env.NEXT_PUBLIC_DEPLOY_VERSION;
  return version?.trim() || "dev";
}

export function buildDeployVersionUrl(
  basePath: string,
  cacheBustToken: string
): string {
  const prefix = basePath.replace(/\/$/, "");
  const path = prefix
    ? `${prefix}/${DEPLOY_VERSION_FILE}`
    : `/${DEPLOY_VERSION_FILE}`;
  return `${path}?_=${encodeURIComponent(cacheBustToken)}`;
}

export function resolveDeployVersionUrl(
  cacheBustToken: string,
  basePath: string = getBasePath()
): string {
  return buildDeployVersionUrl(basePath, cacheBustToken);
}

export function parseDeployVersionPayload(data: unknown): string | null {
  if (!data || typeof data !== "object") {
    return null;
  }
  const version = (data as DeployVersionPayload).version;
  if (typeof version !== "string") {
    return null;
  }
  const trimmed = version.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Reload when the live deploy-version.json differs from the baked client
 * version. Skip in local/dev builds and when the URL already carries this
 * deploy id (avoids reload loops if CDN HTML is still briefly stale).
 */
export function shouldReloadForNewDeploy(options: {
  clientVersion: string;
  serverVersion: string | null;
  currentSearch?: string;
}): boolean {
  const { clientVersion, serverVersion, currentSearch = "" } = options;
  if (!serverVersion) {
    return false;
  }
  if (!clientVersion || clientVersion === "dev") {
    return false;
  }
  if (clientVersion === serverVersion) {
    return false;
  }
  const params = new URLSearchParams(
    currentSearch.startsWith("?") ? currentSearch.slice(1) : currentSearch
  );
  if (params.get(DEPLOY_CACHE_BUST_PARAM) === serverVersion) {
    return false;
  }
  return true;
}

/** Build a same-path URL with a cache-busting query so Pages/CDN treat it as fresh. */
export function buildCacheBustedHref(
  href: string,
  serverVersion: string
): string {
  const url = new URL(href, "https://example.invalid");
  url.searchParams.set(DEPLOY_CACHE_BUST_PARAM, serverVersion);
  return `${url.pathname}${url.search}${url.hash}`;
}

export type DeployVersionCheckDeps = {
  clientVersion: string;
  basePath?: string;
  href: string;
  search: string;
  now?: () => number;
  fetchImpl?: typeof fetch;
  navigate: (href: string) => void;
};

/** Fetch live deploy-version.json and navigate when a newer deploy is published. */
export async function checkForNewerDeploy(
  deps: DeployVersionCheckDeps
): Promise<boolean> {
  const {
    clientVersion,
    basePath = getBasePath(),
    href,
    search,
    now = Date.now,
    fetchImpl = fetch,
    navigate,
  } = deps;

  if (clientVersion === "dev") {
    return false;
  }

  const url = buildDeployVersionUrl(basePath, String(now()));
  let response: Response;
  try {
    response = await fetchImpl(url, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
  } catch {
    return false;
  }

  if (!response.ok) {
    return false;
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    return false;
  }

  const serverVersion = parseDeployVersionPayload(payload);
  if (
    !shouldReloadForNewDeploy({
      clientVersion,
      serverVersion,
      currentSearch: search,
    })
  ) {
    return false;
  }

  navigate(buildCacheBustedHref(href, serverVersion as string));
  return true;
}
