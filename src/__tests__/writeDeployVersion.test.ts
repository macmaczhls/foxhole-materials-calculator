import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const root = join(__dirname, "../..");
const script = join(root, "scripts/write-deploy-version.mjs");
const outFile = join(root, "public/deploy-version.json");

describe("scripts/write-deploy-version.mjs", () => {
  afterEach(() => {
    if (existsSync(outFile)) {
      unlinkSync(outFile);
    }
  });

  it("writes deploy-version.json using DEPLOY_VERSION", () => {
    const env = { ...process.env, DEPLOY_VERSION: "test-deploy-sha" };
    delete env.NEXT_PUBLIC_DEPLOY_VERSION;
    delete env.GITHUB_SHA;

    const result = spawnSync(process.execPath, [script], {
      cwd: root,
      env,
      encoding: "utf8",
    });

    expect(result.status).toBe(0);
    expect(existsSync(outFile)).toBe(true);
    const payload = JSON.parse(readFileSync(outFile, "utf8")) as {
      version: string;
      generatedAt: string;
    };
    expect(payload.version).toBe("test-deploy-sha");
    expect(payload.generatedAt).toEqual(expect.any(String));
  });
});
