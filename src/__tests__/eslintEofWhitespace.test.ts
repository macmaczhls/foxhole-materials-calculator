import { execFileSync } from "node:child_process";
import { unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";

const eslintBin = path.join(process.cwd(), "node_modules", ".bin", "eslint");
const fixturePath = path.join(
  process.cwd(),
  "src",
  "__tests__",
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
