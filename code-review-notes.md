# Code Review Notes

## Scope Reviewed

- Backend ticket and comment modules
- Ticket status state machine
- Prisma schema and DB initialization path
- Frontend API client, state sync, and status update UX
- Integration tests and validation coverage

## Key Findings

1. Status transition rules were initially too permissive.
2. Search/filter behavior in UI was not always synchronized with latest input state.
3. API contract fields had naming drift (`createdById` vs `createdBy`, `body` vs `message`).
4. Database file resolution differed by working directory, causing runtime inconsistency.

## Actions Taken

- Enforced strict transition matrix with 409 error for invalid transitions.
- Added debounced ticket reload on keyword/status changes and fixed selected ticket refresh logic.
- Normalized request/response field names across backend and frontend.
- Added centralized database URL resolver and wired Prisma runtime to it.
- Expanded integration tests for transition and validation edge cases.

## Validation Evidence

- Backend integration tests: pass (10/10)
- Frontend production build: pass
- API smoke checks: `/health` and `/api/tickets` return HTTP 200

## Residual Risks

- Frontend has no automated test suite yet.
- Some negative-path API scenarios remain for future test expansion (404/delete edge paths).
