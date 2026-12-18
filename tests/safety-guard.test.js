"use strict";

const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const test = require("node:test");

const workspaceRoot = path.resolve(__dirname, "..");
const hookPath = path.join(workspaceRoot, ".github", "hooks", "safety-guard.cjs");

function runHook(command) {
  const event = {
    toolName: "run_in_terminal",
    toolArgs: { command },
  };
  const result = spawnSync(process.execPath, [hookPath], {
    cwd: workspaceRoot,
    encoding: "utf8",
    input: JSON.stringify(event),
  });

  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
}

test("safety guard allows git push", () => {
  assert.deepEqual(runHook("git push origin feature"), {});
});

test("safety guard allows PR creation", () => {
  assert.deepEqual(runHook("gh pr create --base main --head feature"), {});
});

test("safety guard continues to deny PR merge", () => {
  const result = runHook("gh pr merge 123");
  assert.equal(result.permissionDecision, "deny");
  assert.match(result.permissionDecisionReason, /PR merge requires explicit human execution/);
});

test("safety guard continues to deny git merge", () => {
  const result = runHook("git merge feature");
  assert.equal(result.permissionDecision, "deny");
  assert.match(result.permissionDecisionReason, /Git merge requires explicit human execution/);
});
