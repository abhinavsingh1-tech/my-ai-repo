# AI Prompt History: Code Review

Purpose: record AI-assisted review cycles and decisions made from findings.

## Prompt R1

Prompt summary:
- Review ticket status transition implementation against allowed matrix only.

AI response summary:
- Identified permissive transitions and terminal-state issues.

Accepted:
- Restrictive transition map and explicit 409 errors for invalid moves.

Changed:
- Added cancellation boundary tests and lifecycle progression tests.

Rejected:
- Keeping reopen pathways present in old implementation.

Why:
- Violated business rule and acceptance criteria.

## Prompt R2

Prompt summary:
- Review current integration tests and focus on missing coverage.

AI response summary:
- Highlighted missing validations and query-mode gaps.

Accepted:
- Added tests for invalid payloads and invalid status query.
- Added search-only and filter-only coverage.

Changed:
- Refactored older test payload keys to match updated contract.

Rejected:
- Coverage additions unrelated to assignment scope.

Why:
- Prioritized highest-risk functional regressions.

## Prompt R3

Prompt summary:
- Verify entity contract presence and alignment across layers.

AI response summary:
- Tracked mismatch between backend DTOs, frontend types, and documented contract.

Accepted:
- Unified field naming and type shape for User, Ticket, Comment.

Changed:
- Added role and priority typing in frontend models.

Rejected:
- Backward-compatible alias fields in final contract.

Why:
- One canonical model reduced integration defects.

## Prompt R4

Prompt summary:
- Review run/build workflow reliability from root workspace.

AI response summary:
- Recommended root command orchestration and deterministic setup scripts.

Accepted:
- dev-all, test-backend, build-frontend, db-init, db-seed orchestration scripts.

Changed:
- Added setup-backend command to chain required setup steps.

Rejected:
- Manual ad-hoc command sequence as official workflow.

Why:
- Reproducibility for reviewer and regression checks was critical.
