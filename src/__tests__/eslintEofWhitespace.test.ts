import { execFileSync } from "node:child_process";
import { mkdirSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";

const eslintBin = path.join(process.cwd(), "node_modules", ".bin", "eslint");
// Under /tmp/, which is already gitignored — no special .gitignore entry needed.
const fixturePath = path.join(
  process.cwd(),
  "tmp",
  "eof-whitespace.fixture.ts"
);

function runEslint(): { ok: boolean; output: string } {
  try {
    const output = execFileSync(eslintBin, [fixturePath], {
      encoding: "utf8",
      cwd: process.cwd(),
    });
    return { ok: true, output };
  } catch (error) {
    const err = error as { stdout?: string; stderr?: string; message?: string };
    return {
      ok: false,
      output: `${err.stdout ?? ""}${err.stderr ?? ""}${err.message ?? ""}`,
    };
  }
}

describe("eslint EOF whitespace rules", () => {
  beforeAll(() => {
    mkdirSync(path.dirname(fixturePath), { recursive: true });
  });

  afterEach(() => {
    try {
      unlinkSync(fixturePath);
    } catch {
      // fixture may not exist when a prior assertion failed before write
    }
  });

  test("rejects an extra blank line at EOF (PR #628-style)", () => {
    writeFileSync(fixturePath, "const x = 1;\n\n");
    const result = runEslint();
    expect(result.ok).toBe(false);
    expect(result.output).toContain("no-multiple-empty-lines");
  });

  test("accepts exactly one trailing newline", () => {
    writeFileSync(fixturePath, "const x = 1;\n");
    const result = runEslint();
    expect(result.ok).toBe(true);
  });

  test("rejects a missing final newline", () => {
    writeFileSync(fixturePath, "const x = 1;");
    const result = runEslint();
    expect(result.ok).toBe(false);
    expect(result.output).toContain("eol-last");
  });
});
