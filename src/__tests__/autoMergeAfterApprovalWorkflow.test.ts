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
    expect(onBlock).toMatch(/\bpull_request:/);
    expect(onBlock).toMatch(/types:\s*\[labeled,\s*synchronize,\s*reopened\]/);
    expect(onBlock).not.toMatch(/\bpull_request_target\b/);
  });

  test("declares write scopes; GITHUB_TOKEN reads checks, MERGE_TOKEN merges", () => {
    const workflow = readWorkflow();

    expect(workflow).toMatch(/contents:\s*write/);
    expect(workflow).toMatch(/pull-requests:\s*write/);
    expect(workflow).toMatch(/checks:\s*read/);
    expect(workflow).toMatch(
      /MERGE_TOKEN:\s*\$\{\{\s*secrets\.AUTO_MERGE_TOKEN\s*\}\}/
    );
    expect(workflow).toMatch(
      /github-token:\s*\$\{\{\s*secrets\.GITHUB_TOKEN\s*\}\}/
    );
    expect(workflow).toContain("getOctokit(process.env.MERGE_TOKEN)");
    expect(workflow).toMatch(/do not require\("@actions\/github"\)/);
  });

  test("requires Yahor approval on current head SHA for bot approval path", () => {
    const workflow = readWorkflow();

    expect(workflow).toContain('APPROVER = "macmaczhl"');
    expect(workflow).toContain("r.commit_id === headSha");
    expect(workflow).toContain('r.state === "APPROVED"');
  });

  test("targets bot/agent authors on the approval path", () => {
    const workflow = readWorkflow();

    expect(workflow).toContain("cursor[bot]");
    expect(workflow).toContain("dependabot[bot]");
    expect(workflow).toContain('author.endsWith("[bot]")');
    expect(workflow).toContain(
      "approvalPath = isBotAuthor && author !== APPROVER"
    );
  });

  test("supports automerge label path for macmaczhl without approval", () => {
    const workflow = readWorkflow();

    expect(workflow).toContain('AUTOMERGE_LABEL = "automerge"');
    expect(workflow).toContain(
      "labelPath = hasAutomergeLabel && author === APPROVER"
    );
    expect(workflow).toContain("skipping approval gate");
    expect(workflow).toMatch(
      /not enabling native auto-merge \(would require reviews\)/
    );
    expect(workflow).toMatch(/AUTO_MERGE_TOKEN/);
    expect(workflow).toMatch(/Checks permission is not required/);
    expect(workflow).toMatch(/Label-path merge blocked by ruleset/);
    expect(workflow).toContain("core.warning(");
  });

  test("checks only required CI contexts lint test e2e", () => {
    const workflow = readWorkflow();

    expect(workflow).toContain(
      'requiredContexts = new Set(["lint", "test", "e2e"])'
    );
    expect(workflow).not.toMatch(
      /requiredContexts = new Set\(\[[^\]]*"[^"]*[Pp]ages/
    );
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
