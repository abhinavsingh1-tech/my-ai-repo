# Debugging Notes

This document summarizes the major debugging cycles from recent implementation work, grounded in Git history and the latest validation runs.

## Sources

- Git commits on master
- Integration test suite outcomes
- Build and API smoke-check results

Relevant commits:

- 1168519: initialized folder structure
- 404e98c: implemented plan using plan mode
- 39bb4c1: fixed filter issue
- 9574906: added cancelled state and state transition fixes
- f09d05d: fixed created by issue

## Issue Timeline (Chronological)

## 1) Search and Filter Did Not Behave Reliably

Commit:

- 39bb4c1

Symptoms:

- Ticket list did not consistently reflect current keyword/status input.
- Selected ticket could become stale after status update.

Investigation Process:

1. Reviewed frontend data-loading lifecycle in App component.
2. Compared when filters changed versus when API calls were triggered.
3. Checked status-update flow for stale state usage after refresh.

Root Causes:

- Tickets were not reloaded on filter-state changes.
- Status-update path read from old in-memory list instead of refreshed response.

Fixes Applied:

- Added debounced auto-refresh effect keyed to keyword and status filter.
- Updated load function to return refreshed data.
- Updated status-change flow to resolve selected ticket from refreshed list.
- Added root scripts for consistent multi-workspace startup and validation commands.

Files touched (representative):

- frontend/src/App.tsx
- package.json

Validation:

- Manual query/filter checks in UI.
- Backend tests remained green after change.

## 2) Status Workflow Rules Did Not Match Required Matrix

Commit:

- 9574906

Symptoms:

- Status transitions allowed business-invalid moves.
- CANCELLED state handling was incomplete.

Investigation Process:

1. Compared implemented transition map with required transition rules.
2. Traced validation enum values and API payload acceptance.
3. Added explicit integration tests for valid/invalid paths.

Root Causes:

- Transition graph allowed disallowed moves (for example reopen-style paths).
- CANCELLED not fully represented through validation and tests.

Fixes Applied:

- Replaced transition map with strict allowed transitions:
	- OPEN -> IN_PROGRESS or CANCELLED
	- IN_PROGRESS -> RESOLVED or CANCELLED
	- RESOLVED -> CLOSED
	- CLOSED and CANCELLED terminal
- Extended request validation enum to include CANCELLED.
- Expanded integration tests for cancellation boundaries and invalid transitions.

Files touched (representative):

- backend/src/domain/ticket-status/state-machine.ts
- backend/src/modules/tickets/ticket.validation.ts
- backend/tests/integration/ticket-api.test.ts
- backend/prisma/schema.prisma

Validation:

- Integration suite checks for:
	- valid lifecycle progression
	- invalid transition returning HTTP 409 with INVALID_STATUS_TRANSITION
	- cancellation allowed only from OPEN and IN_PROGRESS

## 3) API Contract Mismatch Around createdBy/message Fields

Commit:

- f09d05d

Symptoms:

- Frontend/backend payload names diverged from required contract.
- Comment payload and response keys were inconsistent with API expectations.

Investigation Process:

1. Compared backend validation schemas with expected contract fields.
2. Traced frontend API client payload builders.
3. Re-ran integration tests to ensure contract behavior remained consistent.

Root Causes:

- Legacy names persisted in some layers:
	- createdById used in create payloads where createdBy was required.
	- body/authorId used for comments where message/createdBy were required.

Fixes Applied:

- Normalized ticket create payload to createdBy.
- Added optional assignedTo and priority support in create payload.
- Normalized comment payload to message and createdBy.
- Updated frontend API typings and data models accordingly.

Files touched (representative):

- backend/src/modules/tickets/ticket.validation.ts
- backend/src/modules/comments/comment.validation.ts
- frontend/src/services/api.ts
- frontend/src/types/ticket.ts

Validation:

- Integration tests updated and passed for ticket/comment creation and validation errors.

## 4) Runtime DB Path Mismatch and SQLite Initialization Friction

Commit:

- f09d05d (plus iterative runtime debugging during the same cycle)

Symptoms:

- Inconsistent behavior between DB init/seed and API runtime (including intermittent 500s).
- Different working directories resolved to different SQLite files.

Investigation Process:

1. Checked execution contexts for root-level and backend-level commands.
2. Traced Prisma client datasource resolution path.
3. Audited SQL initialization script for idempotent creation/drop behavior.

Root Causes:

- Database URL resolution depended on process working directory.
- Initialization and runtime were not guaranteed to point at the same file.

Fixes Applied:

- Added centralized DB URL resolver utility.
- Updated Prisma client construction to use shared resolver.
- Hardened SQL init script with explicit ordering and constraints.

Files touched (representative):

- backend/src/lib/database-url.ts
- backend/src/lib/prisma.ts
- backend/prisma/init-db.ts

Validation:

- DB init and seed completed successfully.
- API smoke checks returned HTTP 200 for /health and /api/tickets.

## Investigation Method Used Across Fixes

Standard loop followed in each cycle:

1. Reproduce symptom with a minimal endpoint/UI action.
2. Isolate layer boundaries (UI state, API contract, service rule, persistence).
3. Verify expected contract or transition matrix.
4. Patch smallest viable surface area.
5. Run targeted integration checks.
6. Run broader smoke checks and frontend build.

## AI Assistance Notes

AI assistance was used as an implementation and validation copilot, with decisions verified against tests and runtime behavior.

AI-assisted tasks:

- Differential analysis between required contract and live code paths.
- Generation and refinement of status transition logic and validation schemas.
- Integration test expansion to cover edge transitions and invalid inputs.
- Root-level developer workflow scripts and command standardization.
- Documentation updates (API contract, OpenAPI, examples, test notes).

Human/verification controls applied:

- All meaningful fixes validated with backend integration tests.
- Frontend changes validated with production build.
- API functionality validated with smoke checks.
- Commit-by-commit review retained as traceable artifact.

## Validation Checklist and Outcomes

Commands used during final verification phase:

1. npm run db:init
2. npm run db:seed
3. npm run test:backend
4. npm run build:frontend
5. GET /health
6. GET /api/tickets

Observed outcomes:

- Database initialization: PASS
- Database seeding: PASS
- Backend integration suite: PASS (10 tests)
- Frontend build: PASS
- API smoke checks: PASS (HTTP 200 on health and ticket list)

## Final Fix Summary

Resolved:

- Search/filter refresh reliability in UI.
- Ticket selection consistency after status mutation.
- Strict status lifecycle enforcement including CANCELLED terminal behavior.
- Contract alignment for createdBy and message fields.
- Deterministic database path resolution across run contexts.
- Test coverage expansion for lifecycle and validation edge cases.

Known environment caveat:

- Intermittent Windows Prisma engine file-lock issues can still appear during some generate cycles; functional runtime paths and tests remain stable after retry/clean run sequence.
