#!/usr/bin/env node
/**
 * Writes public/deploy-version.json for GitHub Pages cache-busting.
 *
 * GitHub Pages serves every file with Cache-Control: max-age=600 and does not
 * allow custom headers. Hashed Next.js chunks already change per build; this
 * file lets the client detect a newer deploy and reload past the HTML cache.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outPath = join(root, "public", "deploy-version.json");

const version =
  process.env.DEPLOY_VERSION?.trim() ||
  process.env.NEXT_PUBLIC_DEPLOY_VERSION?.trim() ||
  process.env.GITHUB_SHA?.trim() ||
  `local-${Date.now()}`;

const payload = {
  version,
  generatedAt: new Date().toISOString(),
};

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
process.stdout.write(`Wrote ${outPath} with version ${version}\n`);
