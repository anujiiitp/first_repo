# Copilot hooks: safety guard

The workspace hook is configured in `.github/hooks/safety-guard.json` and executed by `.github/hooks/safety-guard.cjs`.

## What it does
At `preToolUse`, it inspects the Copilot event's `toolName` and `toolArgs`. For likely terminal/shell tools, it denies `git merge`, destructive git reset/clean, `gh pr merge`, and recursive forced deletion. It allows `git push` and `gh pr create`. The hook does not itself enforce the PR workflow's human-authorization gate, and it does not log arguments.

## Limitations
- Hook support is preview/runtime-dependent and the event payload/tool names may vary by VS Code release.
- The detector is intentionally narrow and can miss aliases, scripts, wrappers, encoded commands, or non-terminal tools.
- It may match a command string in a larger argument payload.
- It does not replace tool permissions, workspace trust, branch protection, least privilege, or human review.
- Test with the Copilot session target and trusted workspace. Review the exact JSON output from a safe fixture before relying on it.

## Manual test

```bash
printf '%s' '{"toolName":"run_in_terminal","toolArgs":{"command":"git push origin main"}}' | node .github/hooks/safety-guard.cjs
```

Expected output is `{}`.

```bash
printf '%s' '{"toolName":"run_in_terminal","toolArgs":{"command":"gh pr create --base main --head feature"}}' | node .github/hooks/safety-guard.cjs
```

Expected output is `{}`.

```bash
printf '%s' '{"toolName":"run_in_terminal","toolArgs":{"command":"gh pr merge 123"}}' | node .github/hooks/safety-guard.cjs
```

Expected output includes `permissionDecision: deny`.

```bash
printf '%s' '{"toolName":"run_in_terminal","toolArgs":{"command":"git status"}}' | node .github/hooks/safety-guard.cjs
```

Expected output is `{}`.

Use a disposable branch/repository to test runtime behavior. Never test destructive operations on valuable data.
