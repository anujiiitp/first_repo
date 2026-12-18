# SDLC workflow and stage gates

## State model

Each artifact should show status: `Draft`, `Needs clarification`, `Ready for approval`, `Approved`, or `Superseded`. An agent may recommend approval; only a human can approve.

| Stage | Agent | Required input | Output | Exit gate |
|---|---|---|---|---|
| 1 Requirements | Requirements | Jira ticket ID; ticket description and acceptance criteria | `requirements.md` | Human confirms requirements / open questions |
| 2 Architecture | Architecture | Approved `requirements.md` | `architecture.md` | Human chooses/accepts technologies and architecture |
| 3 Design review | Design Review | `architecture.md` | `design-review.md`; update `architecture.md` if needed | No unresolved critical/high findings; human accepts decisions |
| 4 Planning | Implementation Plan | Approved `architecture.md` and accepted design review | `impl-plan.md` | Human approves task scope/order |
| 5 Implementation | Implement | Approved `impl-plan.md`, `architecture.md` | Source changes | Human approves meaningful implementation checkpoints |
| 6 Code review | Review | Implementation + requirements/architecture/plan | Findings in chat or `code-review.md` | No unresolved blocking findings; human disposition |
| 7 Verification | Testing | Code + approved docs + selected stack | Tests + `testing-report.md` | Tests run and content quality check accepted |
| 8 PR | PR Generate | Approved artifacts, clean review, test evidence | `CHANGELOG.md`, PR body, PR | Human explicitly authorizes PR creation/publication |

## Hand-off protocol

1. Invoke the relevant agent explicitly from the VS Code Agents picker.
2. Agent verifies required inputs and their status before work.
3. Agent lists missing inputs and asks only the necessary questions.
4. Agent proposes decisions; human responds.
5. Agent writes the output artifact and summarizes changed files.
6. Human reviews and updates status to `Approved`.
7. Only then proceed to the next stage.

## Human approval checkpoints

- Requirements: scope, functional/non-functional requirements, acceptance criteria, exclusions.
- Architecture: technology choices, data flow, interfaces, security/privacy, deployment assumptions.
- Design review: risk acceptance and remediation decisions.
- Plan: priority, dependencies, estimates if requested, scope.
- Implementation: design deviations, dependencies, schema/API changes, destructive operations.
- Review: finding disposition and readiness.
- Verification: environment, test evidence, known gaps.
- PR: target branch, title/body, changelog, publication.

## Source-document constraints

The capstone brief says:
- Step 1 reads a user story from Jira/Confluence/Word, asks clarifying questions, and commits `requirements.md`.
- Step 2 proposes component diagrams, technology choices, data flow, and component responsibilities.
- Step 3 reviews risks/gaps, documents findings and decisions, and updates architecture where needed.
- Step 4 creates a prioritised dependency-ordered plan and identifies blocked tasks.
- Step 5 implements Copilot-suggested changes with human approval.
- Step 6 uses the exact checklist reproduced in `review.agent.md`.
- Step 7 generates/runs unit and integration tests and checks final document quality.
- Step 8 creates a PR including description, changelog, and reviewer checklist.

The brief does not provide a fixed stack, Jira connector, or Step 5-specific Copilot feature inventory. Ask/configure these rather than assuming them.
