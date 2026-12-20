// Run locally as the owner after reviewing this file. Never run PR code with an admin token in Actions.
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
const repo = "Method5440/scottffenton.com";
const owner = 11576462;
const root = "repos/" + repo;
const admin = { actor_type: "User", actor_id: owner };
const rule = (type, parameters) => ({ type, parameters });
const main = "refs/heads/main",
  tag = "refs/tags/v*";
function group(name, ref, rules, bypass_actors = []) {
  return {
    name: "Portfolio / " + name,
    target: ref === main ? "branch" : "tag",
    enforcement: "active",
    conditions: { ref_name: { include: [ref], exclude: [] } },
    rules,
    bypass_actors,
  };
}
const sets = [
  group("Main quality", main, [
    rule("deletion"),
    rule("non_fast_forward"),
    rule("required_linear_history"),
    rule("pull_request", {
      required_approving_review_count: 0,
      require_code_owner_review: false,
      dismiss_stale_reviews_on_push: false,
      require_last_push_approval: false,
      required_review_thread_resolution: true,
    }),
    rule("required_status_checks", {
      strict_required_status_checks_policy: true,
      required_status_checks: [
        "Validate portfolio",
        "Manual authorization",
      ].map((context) => ({ context, integration_id: 15368 })),
    }),
  ]),
  group(
    "Main merge authority",
    main,
    [rule("update")],
    [{ ...admin, bypass_mode: "pull_request" }],
  ),
  group(
    "Release creation",
    tag,
    [rule("creation")],
    [{ ...admin, bypass_mode: "always" }],
  ),
  group("Immutable releases", tag, [
    rule("update"),
    rule("deletion"),
    rule("non_fast_forward"),
  ]),
];
const approval = {
  prevent_self_review: false,
  reviewers: [{ type: "User", id: owner }],
};
const production = {
  deployment_branch_policy: {
    protected_branches: false,
    custom_branch_policies: true,
  },
};
const policy = { type: "tag", name: "v*" };
if (process.argv[2] !== "--apply") {
  console.log(
    JSON.stringify({ repo, sets, approval, production, policy }, null, 2),
  );
  process.exit(0);
}
assert(!process.env.GITHUB_ACTIONS, "Run locally only");
function api(path, method = "GET", body) {
  const args = ["api", "--hostname", "github.com", "-X", method, path];
  if (body) args.push("--input", "-");
  const out = execFileSync("gh", args, {
    input: JSON.stringify(body),
    encoding: "utf8",
  });
  return out ? JSON.parse(out) : null;
}
assert.equal(api("user").id, owner, "Sign in to gh as Method5440");
const metadata = api(root);
assert.equal(metadata.full_name, repo);
assert(
  metadata.permissions.admin && metadata.allow_squash_merge,
  "Admin and squash merging required",
);
const rulesPath = root + "/rulesets";
const current = api(rulesPath + "?per_page=100");
for (const set of sets) {
  const match = current.find((x) => x.name === set.name);
  const path = match ? rulesPath + "/" + match.id : rulesPath;
  const saved = api(path, match ? "PUT" : "POST", set);
  const live = api(rulesPath + "/" + saved.id);
  assert.equal(live.enforcement, "active");
  assert.deepEqual(
    live.rules.map((x) => x.type).sort(),
    set.rules.map((x) => x.type).sort(),
  );
  assert.deepEqual(
    live.conditions.ref_name.include,
    set.conditions.ref_name.include,
  );
  assert.deepEqual(
    live.bypass_actors.map((x) => x.actor_id),
    set.bypass_actors.map((x) => x.actor_id),
  );
  console.log("Active", set.name);
}
if (metadata.allow_auto_merge) api(root, "PATCH", { allow_auto_merge: false });
const env = root + "/environments/";
const gate = env + "merge-approval";
api(gate, "PUT", approval);
const review = api(gate).protection_rules.find(
  (x) => x.type === "required_reviewers",
);
assert.equal(review.prevent_self_review, false);
assert.deepEqual(
  review.reviewers.map((x) => x.reviewer.id),
  [owner],
);
console.log("Owner review enabled");
const prod = env + "production";
const exists = api(root + "/environments?per_page=100").environments.some(
  (e) => e.name === "production",
);
if (exists) {
  assert(
    api(prod).deployment_branch_policy?.custom_branch_policies,
    "Existing production environment has different restrictions. Review manually.",
  );
} else api(prod, "PUT", production);
const policies = prod + "/deployment-branch-policies";
if (!api(policies).branch_policies.length) api(policies, "POST", policy);
assert.deepEqual(
  api(policies).branch_policies.map(({ name, type }) => ({ type, name })),
  [policy],
);
console.log(
  "Production restricted to v* tags. Re-run the PR workflow if already started.",
);
