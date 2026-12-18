# Integration setup

## Jira
The requirements agent accepts a Jira issue key (for example `TEAM-123`). To fetch the ticket automatically, connect an approved Jira MCP server or VS Code extension and expose issue-read capability to Copilot. Tool names and schemas differ by integration, so the agent deliberately does not hard-code a vendor-specific MCP tool.

If no integration is connected:
1. Invoke Requirements Agent with the issue key.
2. Agent reports that it cannot retrieve the issue.
3. Paste the issue summary, description, acceptance criteria, relevant comments, and linked context.
4. Agent continues clarification from the supplied evidence.

Use read-only Jira permissions unless write-back is explicitly required. This pipeline does not write to Jira.

## GitHub / PR
The PR agent can prepare a complete PR body and changelog locally. If `gh` is installed and authenticated, it may inspect repository state and prepare a PR command. The safety hook blocks agent-initiated PR creation and push operations; the human runs the final command after reviewing the body. Alternatively create the PR through GitHub UI.

Recommended repository controls:
- Protect the default branch.
- Require status checks and human approvals.
- Enable secret scanning and dependency alerts.
- Use CODEOWNERS where appropriate.

## Test automation
Testing Agent first inspects project manifests, CI files, and existing test commands. If no stack is detectable, it asks the user to choose the language/framework/test runner and reporting format before generating automation. It must not install a framework without approval.
