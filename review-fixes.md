# Review Fixes

This file tracks concrete fixes applied in response to review feedback and verification findings.

## Fix 1: Search and Filter Synchronization

- Problem:
	- Ticket list did not always refresh when keyword/status changed.

- Change made:
	- Added debounced data reload on filter changes.
	- Updated ticket refresh flow to return latest dataset.

- Result:
	- Filter interactions now consistently reflect current query state.

## Fix 2: Stale Selected Ticket After Status Update

- Problem:
	- Selected ticket could point to stale state after status mutation.

- Change made:
	- Resolved selected ticket from refreshed list returned by reload.

- Result:
	- Selected panel remains in sync after status changes.

## Fix 3: Invalid Status Transition Paths

- Problem:
	- Transition map allowed disallowed lifecycle moves.

- Change made:
	- Replaced transition graph with strict allowed matrix:
		- OPEN -> IN_PROGRESS, CANCELLED
		- IN_PROGRESS -> RESOLVED, CANCELLED
		- RESOLVED -> CLOSED
		- CLOSED and CANCELLED terminal

- Result:
	- Invalid transitions return HTTP 409 with INVALID_STATUS_TRANSITION.

## Fix 4: Contract Naming Drift

- Problem:
	- Mixed payload keys across layers (`createdById`, `authorId`, `body`).

- Change made:
	- Standardized API contract fields to:
		- Ticket create: `createdBy`
		- Comment create: `message`, `createdBy`
	- Updated backend validation, frontend service payloads, and types.

- Result:
	- End-to-end contract consistency across backend, frontend, and docs.

## Fix 5: Database Path Inconsistency by Working Directory

- Problem:
	- Runtime and setup commands could target different SQLite files.

- Change made:
	- Added centralized database URL resolver.
	- Wired Prisma client and setup scripts to use consistent path resolution.

- Result:
	- Stable behavior from root and backend execution contexts.

## Fix 6: User Feedback for State Actions

- Problem:
	- No lightweight success/error feedback for key UI actions.

- Change made:
	- Added toast messages for create/update/comment success and request failures.

- Result:
	- Better action visibility without introducing new UI dependencies.

## Verification

- Backend integration tests: pass (10/10)
- Frontend build: pass
- API smoke checks (`/health`, `/api/tickets`): pass
