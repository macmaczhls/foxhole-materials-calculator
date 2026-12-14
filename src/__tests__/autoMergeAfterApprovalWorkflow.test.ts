import { readFileSync } from "fs";
import { resolve } from "path";

const workflowPath = ".github/workflows/auto-merge-after-approval.yml";

const readWorkflow = (): string =>
  readFileSync(resolve(process.cwd(), workflowPath), "utf8").replace(
    /\r\n/g,
    "\n"
  );

describe("Auto-merge after approval workflow", () => {
  test("does not use pull_request_target (public-repo Actions policy)", () => {
    const workflow = readWorkflow();
    const onBlock = workflow.match(/^on:\n(?:[ \t].*\n)*/m)?.[0] ?? "";

    expect(onBlock).toMatch(/\bpull_request_review\b/);
    expect(onBlock).toMatch(/\bworkflow_run\b/);
    expect(onBlock).not.toMatch(/\bpull_request_target\b/);
  });

  test("declares write scopes for merge / auto-merge via GITHUB_TOKEN", () => {
    const workflow = readWorkflow();

    expect(workflow).toMatch(/contents:\s*write/);
    expect(workflow).toMatch(/pull-requests:\s*write/);
    expect(workflow).toMatch(/secrets\.GITHUB_TOKEN/);
  });

  test("requires Yahor approval on current head SHA before merging", () => {
    const workflow = readWorkflow();

    expect(workflow).toContain('APPROVER = "macmaczhl"');
    expect(workflow).toContain("r.commit_id === headSha");
    expect(workflow).toContain('r.state === "APPROVED"');
  });

  test("targets bot/agent authors and skips when author is the approver", () => {
    const workflow = readWorkflow();

    expect(workflow).toContain("cursor[bot]");
    expect(workflow).toContain("dependabot[bot]");
    expect(workflow).toContain('author.endsWith("[bot]")');
    expect(workflow).toContain("Author is the approver; skipping for safety");
  });

  test("prefers squash merge and documents stale-approval branch protection", () => {
    const workflow = readWorkflow();

    expect(workflow).toMatch(/merge_method:\s*"squash"/);
    expect(workflow).toMatch(/mergeMethod:\s*SQUASH/);
    expect(workflow).toMatch(
      /Dismiss stale pull request approvals when new commits are pushed/
    );
  });
});
