# AI Prompt History: Testing

Purpose: record how AI was used to design, expand, and validate tests.

## Prompt T1

Prompt summary:
- Review current integration tests and suggest missing cases; implement them.

AI response summary:
- Audited coverage and added tests for transition enforcement, cancellation boundaries, search/filter modes, and validation failures.

Accepted:
- Added lifecycle transition tests and invalid-transition assertions.
- Added search-only and filter-only tests.
- Added invalid payload/query validation tests.

Changed:
- Adjusted test payload fields during contract migration (createdBy, message).

Rejected:
- Introducing a large new test framework beyond existing Vitest + Supertest setup.

Why:
- Kept tests consistent with current stack and assignment timeline.

## Prompt T2

Prompt summary:
- Validate backend after major fixes.

AI response summary:
- Recommended repeatable sequence: db init, seed, backend tests, frontend build, API smoke checks.

Accepted:
- End-to-end validation checklist and execution order.

Changed:
- Added explicit root scripts to streamline repeated runs.

Rejected:
- Partial validation that skipped smoke checks.

Why:
- Needed confidence that changes worked beyond isolated tests.

## Prompt T3

Prompt summary:
- Ensure transition policy is test-protected.

AI response summary:
- Added assertions for both valid and invalid paths including CANCELLED terminal behavior.

Accepted:
- 409 + INVALID_STATUS_TRANSITION checks.

Changed:
- Replaced older tests that assumed previous field names and transition graph.

Rejected:
- Soft assertions without status code and error code verification.

Why:
- Error-contract checks are important for API consumers.

## Prompt T4

Prompt summary:
- Document test outcomes for submission.

AI response summary:
- Produced concise test-results summary with command list and pass/fail outcomes.

Accepted:
- Command trace and outcome table style.

Changed:
- Included both integration and smoke-check evidence.

Rejected:
- Verbose raw logs in report file.

Why:
- Needed readable evidence rather than noise.
