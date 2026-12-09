import { readFileSync } from "fs";
import { resolve } from "path";

const workflowPath = ".github/workflows/dependabot-auto-merge.yml";

const readWorkflow = (): string =>
  readFileSync(resolve(process.cwd(), workflowPath), "utf8").replace(
    /\r\n/g,
    "\n"
  );

describe("Dependabot auto-merge workflow", () => {
  test("triggers on pull_request so public-repo Actions policies allow it to start", () => {
    const workflow = readWorkflow();
    const onBlock = workflow.match(/^on:\n(?:[ \t].*\n)*/m)?.[0] ?? "";

    expect(onBlock).toMatch(/^on:\n\s*pull_request:/m);
    expect(onBlock).not.toMatch(/\bpull_request_target\b/);
  });

  test("declares write scopes needed for Dependabot-triggered GITHUB_TOKEN elevation", () => {
    const workflow = readWorkflow();

    expect(workflow).toMatch(/contents:\s*write/);
    expect(workflow).toMatch(/pull-requests:\s*write/);
  });

  test("only runs for Dependabot actors", () => {
    const workflow = readWorkflow();

    expect(workflow).toContain("dependabot[bot]");
  });
});
