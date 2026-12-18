# Requirements

- **Status:** Approved
- **Jira ticket:** [KAN-3](https://anujiiitp.atlassian.net/browse/KAN-3)
- **Source:** Jira issue summary and description retrieved successfully
- **Last updated:** 2026-12-18
- **Approved by:** Human user
- **Approval date:** 2026-12-18

## 1. User story

As a user, I want to enter the number of terms and generate the Fibonacci series, so that I can view the sequence based on my input.

## 2. Ticket description and acceptance criteria

The application provides a simple, responsive UI for entering a positive whole number of Fibonacci terms and generating the corresponding series. Source requirements and acceptance criteria are recorded in Jira ticket KAN-3.

## 3. Functional requirements
| ID | Requirement | Source / acceptance evidence | Priority | Status |
|---|---|---|---|---|
| FR-001 | The UI must provide a numeric input field labeled for entering the number of Fibonacci terms. | KAN-3 / FR-01 | P0 | Defined |
| FR-002 | The UI must provide a Generate control. | KAN-3 / FR-02 | P0 | Defined |
| FR-003 | When N is a valid positive whole number, the application must generate exactly N Fibonacci terms. | KAN-3 / FR-03, AC-04 | P0 | Defined |
| FR-004 | The generated series must begin with 0 and 1. | KAN-3 / FR-04, AC-01, AC-02, AC-03 | P0 | Defined |
| FR-005 | The UI must provide a Clear control that resets the input, generated output, and validation messages. | KAN-3 / FR-05, AC-09 | P0 | Defined |
| FR-006 | The application must reject invalid input and display an appropriate validation message. | KAN-3 / FR-06, AC-05 to AC-08 | P0 | Defined |
| FR-007 | Generating a valid new series must replace the previously generated output. | KAN-3 / FR-07, AC-10 | P0 | Defined |
| FR-008 | The UI must remain usable on desktop and mobile screens. | KAN-3 / FR-08 | P1 | Defined |

## 4. Non-functional requirements
| ID | Requirement | Measure / target | Source | Status |
|---|---|---|---|---|
| NFR-001 | The UI must be simple, intuitive, and user-friendly. | Manual usability review: primary task is completable without instructions beyond labels and controls. | KAN-3 / NFR-01 | Defined |
| NFR-002 | Validation messages must clearly explain why input was rejected and how to correct it. | Empty, out-of-range, and non-integer inputs show a visible text message. | KAN-3 / NFR-02 | Defined |
| NFR-003 | The UI must support keyboard navigation, clear labels, and keyboard-operable Generate and Clear controls. | Keyboard-only task completion for generate and clear; no formal WCAG level is required. | KAN-3 / NFR-03; human decision Q-002 | Defined |
| NFR-004 | Supported input values must generate results within 5 seconds. | 100 or fewer terms; measured from Generate activation to completed output display. | KAN-3 / NFR-04; human decision Q-003 | Defined |
| NFR-005 | The implementation must follow repository conventions and coding standards agreed during architecture and implementation planning. | No technology stack is selected until the architecture stage. | KAN-3 / NFR-05; human decision Q-004 | Needs confirmation |

## 5. Acceptance criteria
| ID | Scenario | Expected result | Requirement trace |
|---|---|---|---|
| AC-001 | Enter 1 and activate Generate. | Display `0`. | FR-003, FR-004 |
| AC-002 | Enter 2 and activate Generate. | Display `0, 1`. | FR-003, FR-004 |
| AC-003 | Enter 7 and activate Generate. | Display `0, 1, 1, 2, 3, 5, 8`. | FR-003, FR-004 |
| AC-004 | Enter a valid positive integer N from 1 through 100. | Display exactly N Fibonacci terms. | FR-003 |
| AC-005 | Leave the input empty. | Display an appropriate validation message and no generated series. | FR-006 |
| AC-006 | Enter whitespace, 0, or a negative number. | Reject the input and display an appropriate validation message. | FR-006 |
| AC-007 | Enter a decimal value. | Reject the input and display an appropriate validation message. | FR-006 |
| AC-008 | Enter alphabetic or special characters. | Reject the input and display an appropriate validation message. | FR-006 |
| AC-009 | Enter a value greater than 100. | Reject the input and display an appropriate maximum-limit validation message. | FR-006 |
| AC-010 | Activate Clear before or after generation. | Reset input, output, and validation messages to the initial state. | FR-005 |
| AC-011 | Generate a valid new series after a successful generation. | Replace the previous output; do not append or duplicate terms. | FR-007 |
| AC-012 | Activate Generate repeatedly without clearing. | Display the correct sequence once and replace prior output. | FR-007 |
| AC-013 | Complete generate and clear tasks using only a keyboard. | Controls receive focus and operate with keyboard activation. | NFR-003 |
| AC-014 | Run generate on supported input values. | Output appears within 5 seconds. | NFR-004 |

## 6. Business rules and constraints

- The accepted number of terms is an integer in the range 1 through 100, inclusive.
- The series begins with `0, 1`; for N greater than 2, each term is the sum of the two preceding terms.
- N of 1 displays only `0`.
- Values outside the accepted range, decimal values, whitespace-only values, alphabetic values, and special-character values are invalid.
- No authentication, database, persistent storage, history, export, charts, animations, or copy-to-clipboard behavior is included.
- Technology selection is intentionally deferred to the architecture stage.

## 7. Dependencies and external systems

- Jira ticket KAN-3 is the source of truth.
- No external runtime system or API dependency is specified.
- Repository technology stack: Not Found in the ticket and no application stack exists in the repository; technology selection is a later architecture decision.

## 8. Out of scope

- User authentication.
- Database or persistent storage.
- Generation history.
- Exporting results to files.
- Charts, animations, or visual representations.
- Copy-to-clipboard functionality.

## 9. Clarification log
| ID | Question | Answer | Decision / impact |
|---|---|---|---|
| Q-001 | What maximum number of terms should be accepted? | 100 | Added 1–100 validation rule and AC-009. |
| Q-002 | Which accessibility level is required? | No formal level; keyboard navigation and clear labels only. | NFR-003 and AC-013 use this scope. |
| Q-003 | What is the maximum result-generation time? | Within 5 seconds. | NFR-004 and AC-014 use a 5-second target. |
| Q-004 | Which technology stack should be used? | Select it in the architecture stage. | NFR-005 remains defined as repository-convention compliance; technology choice is out of requirements scope. |

## 10. Assumptions and open issues

- Assumption: "numeric input field" is interpreted as an HTML-style input that accepts text entry but validates the value as a positive whole number.
- Assumption: a 100-term limit is a decision from the ticket owner and is not based on numeric overflow; implementation should validate this limit before generation.
- Open issue: exact visual layout, copy text, and styling are not specified; these remain within the architecture/implementation choices, subject to human approval.
- Open issue: target viewports for responsive verification are not specified; implementation and verification should use representative desktop and mobile viewports.

## 11. Traceability
| Requirement | Ticket evidence | Acceptance criteria |
|---|---|---|
| FR-001 to FR-008 | KAN-3 functional requirements | AC-001 to AC-014 |
| NFR-001 to NFR-005 | KAN-3 non-functional requirements | AC-013 to AC-014 and manual usability review |
| EC-001 to EC-009 | KAN-3 edge cases | AC-005 to AC-012 |

Later stages must map these IDs to architecture components, implementation tasks, tests, code review findings, and PR evidence.

## 12. Approval
- [x] Product / ticket owner approved
- [x] Engineering approved
- **Approval date:** 2026-12-18
