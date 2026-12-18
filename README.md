# Agentic SDLC Pipeline for GitHub Copilot (VS Code)

A repository-local, human-governed SDLC workflow implementing the eight stages in the supplied capstone brief.

## What is included

- Eight Copilot custom agents in `.github/agents/`
- Reusable agent skills in `.github/skills/`
- Repository-wide instructions and path-specific instructions
- Prompt files for starting each SDLC stage
- Copilot hooks that block high-impact GitHub operations until a human performs them
- Artifact templates, validation scripts, and a sample GitHub Actions workflow
- Jira integration guidance (MCP or connector is intentionally configurable)

## Prerequisites

- VS Code with GitHub Copilot Chat / Agent Mode enabled
- A Git repository opened as a trusted workspace
- Node.js 18+ (for validation and hooks)
- GitHub CLI (`gh`) only if you want the PR agent to create PRs from the terminal
- Jira access through an approved MCP server, extension, or manually supplied ticket export

No Jira credentials, model choice, language, framework, or cloud provider are assumed.

## Quick start

1. Extract this ZIP and open the `agentic-sdlc-copilot` folder in VS Code.
2. Ensure the VS Code GitHub Copilot extension is current and select the **Copilot** session target (not Claude or Codex).
3. Trust the workspace. Review `.github/hooks/` and the scripts before enabling hooks.
4. Open Copilot Chat in Agent mode. The agents should appear from `.github/agents/`.
5. Start with `.github/prompts/01-requirements.prompt.md` or select **Requirements Agent** and provide a Jira ticket key, e.g. `ABC-123`.
6. Answer clarification questions. Do not approve requirements until open questions are resolved or explicitly marked `Not Found` / accepted out of scope.
7. Run stages in order:
   - `requirements.agent.md` → `requirements.md`
   - `architecture.agent.md` → `architecture.md`
   - `design-review.agent.md` → `design-review.md` and architecture updates
   - `impl-plan.agent.md` → `impl-plan.md`
   - `implement.agent.md` → code changes with human approval
   - `review.agent.md` → structured peer review
   - `testing.agent.md` → tests and verification report
   - `pr-generate.agent.md` → changelog and PR creation
8. Commit the approved artifacts at your normal Git checkpoints.

## Recommended operating model

Run one stage at a time. Each agent checks its required upstream artifact and stops if it is missing, stale, unapproved, or materially incomplete. Use a fresh chat or explicitly switch agent at each stage. Keep the human as decision-maker for requirements, technology selection, design approval, implementation scope, review disposition, test acceptance, and PR publication.

The agents are instructions, not a transaction coordinator. Copilot may not automatically invoke the next agent. The prompt files and `docs/WORKFLOW.md` provide the hand-off protocol.

## Jira setup

The requirements agent requires a Jira ticket ID. It must use an available Jira MCP/extension/tool if configured. If no Jira integration is connected, it asks the user to paste the ticket description and acceptance criteria or provide an export. It must not fabricate ticket content.

For Jira Cloud, configure an approved Jira MCP server in VS Code/Copilot using your organization's security policy. Do not put API tokens in this repository, prompt files, agent files, or hook scripts. See `docs/INTEGRATIONS.md`.

## Hooks and safety

`.github/hooks/safety-guard.json` registers a `preToolUse` hook. Its Node script denies recognized high-impact commands (push, PR creation, merge, force push, destructive filesystem commands) so a human must perform those operations outside agent execution. It is intentionally conservative and is not a security boundary. Review and test it in your own VS Code/Copilot version. Hooks are preview/runtime-dependent and require a trusted workspace.

To disable the hook, remove or rename the JSON config after understanding the impact. Do not treat hook enforcement as a substitute for GitHub branch protection, repository permissions, CODEOWNERS, CI required checks, or human review.

## Validation

Run:

```bash
node scripts/validate-artifacts.mjs
```

This validates presence and basic structure of the SDLC documents. It does not prove their technical correctness.

## Folder map

```text
.github/
  agents/             Eight specialist agents
  hooks/              Copilot hook config + Node guard
  instructions/       Scoped repository guidance
  prompts/            Reusable stage prompts
  skills/             Reusable SKILL.md playbooks
  copilot-instructions.md
docs/                 Workflow and integration guidance
templates/            Output document templates
scripts/              Local validation
.github/workflows/    Example CI validation
requirements.md       Created by requirements agent
architecture.md       Created by architecture agent
design-review.md      Created by design-review agent
impl-plan.md          Created by planning agent
testing-report.md     Created by testing agent
CHANGELOG.md          PR agent appends release note
```

## Source alignment

The supplied capstone document defines the eight steps and the Step 6 code-review checklist. This implementation preserves those steps and checklist. Where the source does not specify an implementation detail (notably the Step 5 feature list, application stack, Jira integration, and exact PR publication mechanism), this project uses explicit configuration points and human confirmation rather than inventing requirements.
