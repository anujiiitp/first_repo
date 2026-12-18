# High-Level Architecture

- **Status:** Approved
- **Requirements baseline:** [requirements.md](./requirements.md) (Approved)
- **Last updated:** 2026-12-18
- **Approved by:** Human user
- **Approval date:** 2026-12-18

## 1. Context and goals

KAN-3 requires a simple responsive browser UI that accepts an integer from 1 through 100, generates the corresponding Fibonacci sequence, validates invalid input, and replaces or clears prior output.

The architecture is client-only and has no authentication, API, database, persistent storage, external system, or background processing. The primary quality drivers are:

- Input validation and correct sequence generation.
- Keyboard-operable and responsive UI behavior.
- Fast result generation for 1–100 terms.
- Minimal dependencies and maintainability.
- Traceability to FR-001 through FR-008 and NFR-001 through NFR-005.

## 2. Architecture recommendation

The human selected **vanilla HTML, CSS, and JavaScript** for the implementation. This is the recommended fit because the approved requirements describe one self-contained browser interaction and do not require framework state management, routing, server APIs, or a build pipeline.

Alternative considered:

- **React:** more infrastructure and dependency overhead for this scope, with no approved requirement that justifies it.

## 3. Component diagram

```mermaid
flowchart LR
  User[User / Keyboard / Pointer] --> DOM[Browser DOM]
  DOM --> InputView[Input and Control View]
  DOM --> OutputView[Output View]
  DOM --> Validator[Input Validator]
  DOM --> Generator[Fibonacci Generator]
  Validator --> DOM
  Generator --> DOM
```

All components execute in the browser. The browser DOM is the UI boundary; no external service or network trust boundary is required.

## 4. Components and responsibilities

| Component | Responsibility | Interfaces | Data owned | Failure modes |
|---|---|---|---|---|
| Input and Control View | Render labeled numeric input and Generate/Clear controls; expose controls to keyboard and pointer users | HTML form elements and DOM events | Current input DOM value | Missing control or invalid DOM event handling |
| Input Validator | Parse and validate the entered text as an integer in the inclusive range 1–100 | `validateTerms(rawInput)` returns a valid count or a visible error | Validation result only | Empty, whitespace, decimal, nonnumeric, zero, negative, or over-limit input |
| Fibonacci Generator | Generate exactly N terms, beginning with 0 and 1 | `generateFibonacci(n)` returns a sequence array | Generated in-memory sequence | Invalid count must be rejected before generation |
| Output View | Replace prior output with a comma-separated sequence or clear output and validation messages | DOM text update | Current displayed sequence | DOM update failure is observable as missing or stale output |
| CSS responsive layout | Arrange controls and output for desktop and mobile viewports | CSS layout and media rules | No persistent data | Narrow or wide viewport layout regression |

## 5. Technology choices

| Concern | Recommendation | Alternatives | Rationale | Human decision |
|---|---|---|---|---|
| Language/runtime | Browser JavaScript | TypeScript, Web Assembly | Simple client calculation and DOM interaction need no compiler or runtime abstraction | Approved: vanilla JavaScript |
| Framework | None | React, Vue | No approved requirement requires framework-managed state or routing | Approved: no framework |
| Markup/style | Semantic HTML and CSS | Component framework styling | Native semantics and CSS support labels, focus, and responsive layout | Approved |
| Data store | None | Local storage, API-backed storage | Approved requirements exclude persistence and history | Approved by requirements |
| Hosting/deployment | Static web hosting or direct local browser access | Application server | No server-side behavior is required | Proposed; human approval pending architecture |
| Build tooling | No build step | npm/Vite | A browser-native implementation minimizes tooling and dependency risk | Proposed; human approval pending architecture |
| Observability | Manual browser verification; no production telemetry | Analytics or application logs | Requirements do not request telemetry and no user data should be collected | Proposed; human approval pending architecture |

## 6. Data flow

### Normal flow

1. The user enters text and activates Generate.
2. The Input Validator checks that the value is nonempty and represents a positive whole number from 1 through 100.
3. The Fibonacci Generator calculates exactly N terms.
4. The Output View replaces the previous sequence with the comma-separated result.

### Clear flow

1. The user activates Clear.
2. The input is reset to empty.
3. The output is cleared.
4. Validation messages are removed.

### Validation and failure flow

- Empty or whitespace-only input: display a required-field or positive-integer message.
- 0 or negative input: display a positive-integer message.
- Decimal input: display a whole-number message.
- Alphabetic or special-character input: display a numeric-integer message.
- Value above 100: display a maximum-of-100 message.
- Valid generation: no validation message is shown and previous output is replaced rather than appended.
- Invalid Generate activation: clear any previously generated output, show the applicable validation message, and retain the invalid entered value for correction.

There are no asynchronous operations, retries, idempotency keys, migrations, or persistence operations.

## 7. API / event / integration contracts

### DOM contract

- Generate activation occurs through a form submit or button click and must also support keyboard activation.
- Clear activation occurs through a button and must also support keyboard activation.
- Input validation and generation execute entirely in the browser.

### JavaScript function contracts

| Function | Input | Output | Invariants |
|---|---|---|---|
| `validateTerms(rawInput)` | Raw text entered by the user | Valid integer or visible validation message | Result is integer and 1–100 |
| `generateFibonacci(n)` | Valid integer N | Array containing exactly N terms as decimal strings | Array begins `"0"` and, if N > 1, `"1"`; later terms are exact sums of prior `BigInt` terms |

No public API, event system, or external integration contract is required.

## 8. Security, privacy, and compliance

- There is no authentication or authorization boundary.
- Input is untrusted until validated; browser JavaScript must validate the value as text before numeric conversion.
- Only the entered text and generated sequence are held in DOM memory; no persistence or transmission is performed.
- No secrets, credentials, analytics, cookies, or personal data are required.
- Static assets should be served over HTTPS in hosted environments.
- Generated values are non-sensitive and should not be logged or sent to external services.

## 9. Quality attributes

| Attribute | Architecture response | Acceptance evidence |
|---|---|---|
| Correctness | Validate N before generation and generate with an iterative `BigInt` loop, rendering exact decimal strings | AC-001 through AC-004 and AC-007 |
| Input safety | Explicit handling for empty, whitespace, decimal, nonnumeric, range, and special-character input | AC-005 through AC-009 |
| Replace behavior | Output View assigns a complete replacement rather than appending | AC-010 through AC-012 |
| Accessibility | Semantic labels, visible validation text, native controls, and keyboard-operable actions | AC-013 |
| Performance | Synchronous generation of at most 100 terms | AC-014 |
| Responsiveness | CSS layout adapts to representative desktop and mobile viewports | FR-008 |
| Maintainability | Small cohesive functions for validation, generation, and DOM rendering | NFR-005 |
| Usability | Single input and two clearly labeled controls | NFR-001 |
| Privacy | No storage or transmission of input data | Approved out-of-scope constraints |
| Responsive verification | Verify representative desktop and mobile layouts at 1440x900 and 390x844 | FR-008, NFR-003 |

## 10. Deployment and operations

- Build: not required; HTML, CSS, and JavaScript can be deployed as static files.
- Environments: a local browser preview and static hosting environment are sufficient.
- Configuration: no environment variables or secrets are required.
- Migration: not applicable.
- Monitoring: no application telemetry is specified.
- Backup/recovery: source control is the recovery mechanism for static assets.
- Rollback: redeploy the previous static asset set.

## 11. Architecture decisions (ADRs)

| ID | Decision | Status | Rationale | Consequences |
|---|---|---|---|---|
| ADR-001 | Implement a client-only vanilla HTML/CSS/JavaScript application | Human approved | No existing stack, no server-side behavior, and no approved requirement justifies framework overhead | Minimal dependencies; application state is ephemeral |
| ADR-002 | Use native DOM controls and semantic HTML | Proposed | Supports labels and keyboard operation with no accessibility framework dependency | Requires manual accessibility testing |
| ADR-003 | Use an iterative Fibonacci algorithm with `BigInt` values | Approved by design decision DR-001 on 2026-12-18 | Supports exact output for all 100 terms within the performance target and avoids recursive stack or repeated computation overhead | Values are converted to decimal strings for DOM rendering |
| ADR-004 | Store no application data persistently | Proposed | Explicitly excluded by requirements | Input, output, and validation state reset on page reload |

## 12. Risks, assumptions, and open questions

| ID | Type | Statement | Disposition |
|---|---|---|---|
| R-001 | Assumption | Direct static-file use or static hosting is sufficient | Proposed; confirm hosting in architecture approval |
| R-002 | Open question | Exact static hosting platform | Not Found in requirements; architecture approval should accept that deployment is implementation-detail neutral |
| R-003 | Risk | Browser-specific DOM behavior could affect keyboard or layout testing | Manual verification in representative desktop/mobile browsers |
| R-004 | Risk | A decimal or exponent-like text value could be coerced unexpectedly | Validator must reject anything not matching a whole-number text representation |
| R-005 | Open question | Exact visual layout and copy text | Not Found in requirements; implementation choices remain subject to review |
| R-006 | Resolved design decision | Representative responsive verification targets | Approved by human on 2026-12-18: 1440x900 desktop and 390x844 mobile |

## 13. Requirements traceability

| Requirement | Architecture element | Verification |
|---|---|---|
| FR-001 | Input and Control View labeled numeric input | AC-013 and UI review |
| FR-002 | Native Generate control | AC-001–AC-004 and AC-011–AC-013 |
| FR-003 | Input Validator plus Fibonacci Generator | AC-001–AC-004 |
| FR-004 | Generator invariant: 0, then 1 | AC-001–AC-004 |
| FR-005 | Clear flow in Input and Output Views | AC-010 |
| FR-006 | Validation and failure flow | AC-005–AC-009 |
| FR-007 | Output View replaces complete sequence | AC-011–AC-012 |
| FR-008 | Responsive CSS layout | FR-008 and manual desktop/mobile review |
| NFR-001 | Simple native UI and visible controls | Manual usability review |
| NFR-002 | Explicit validation messages for invalid classes | AC-005–AC-009 |
| NFR-003 | Semantic HTML and native controls | AC-013 |
| NFR-004 | Iterative generation of at most 100 terms | AC-014 |
| NFR-005 | Cohesive validation, generation, and rendering components | Implementation review |

## 14. Approval

- [x] Requirements baseline approved
- [x] Technology choices confirmed
- [x] Architecture approved
- **Approval date:** 2026-12-18
