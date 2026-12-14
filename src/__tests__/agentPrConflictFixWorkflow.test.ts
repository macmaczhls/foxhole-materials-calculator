import { readFileSync } from "fs";
import { resolve } from "path";

const workflowPath = ".github/workflows/agent-pr-conflict-fix.yml";

const readWorkflow = (): string =>
  readFileSync(resolve(process.cwd(), workflowPath), "utf8").replace(
    /\r\n/g,
    "\n"
  );

describe("Agent PR conflict fix workflow", () => {
  test("does not use pull_request_target (public-repo Actions policy)", () => {
    const workflow = readWorkflow();
    const onBlock = workflow.match(/^on:\n(?:[ \t].*\n)*/m)?.[0] ?? "";

    expect(onBlock).toMatch(/^\s*push:/m);
    expect(onBlock).toMatch(/^\s*pull_request:/m);
    expect(onBlock).toMatch(/^\s*workflow_dispatch:/m);
    expect(onBlock).not.toMatch(/\bpull_request_target\b/);
  });

  test("declares write scopes for rebase push and PR comments", () => {
    const workflow = readWorkflow();

    expect(workflow).toMatch(/contents:\s*write/);
    expect(workflow).toMatch(/pull-requests:\s*write/);
    expect(workflow).toMatch(/secrets\.GITHUB_TOKEN/);
  });

  test("targets agent PRs via cursor branches and bot authors, skips Dependabot", () => {
    const workflow = readWorkflow();

    expect(workflow).toContain('head.startsWith("cursor/")');
    expect(workflow).toContain("cursor[bot]");
    expect(workflow).toContain("dependabot[bot]");
    expect(workflow).toContain("SKIP_AUTHORS");
  });

  test("attempts clean rebase then notifies Cursor on conflict", () => {
    const workflow = readWorkflow();

    expect(workflow).toMatch(/git rebase origin\/main/);
    expect(workflow).toMatch(/force-with-lease/);
    expect(workflow).toContain("api.cursor.com/v1/agents");
    expect(workflow).toContain("CURSOR_API_KEY");
    expect(workflow).toContain("@cursor");
    expect(workflow).toContain("needs-rebase");
  });

  test("documents dismiss-stale-reviews companion and does not merge", () => {
    const workflow = readWorkflow();

    expect(workflow).toMatch(
      /Dismiss stale pull request approvals when new commits are pushed/
    );
    expect(workflow).toMatch(/auto-merge-after-approval/);
    expect(workflow).not.toMatch(/pulls\.merge\(/);
    expect(workflow).not.toMatch(/enablePullRequestAutoMerge/);
  });
});
