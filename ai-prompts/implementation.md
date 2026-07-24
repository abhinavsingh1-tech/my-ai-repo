# AI Prompt History: Implementation

Purpose: capture how AI was used while writing and refactoring code.

## Prompt I1

Prompt summary:
- Implement backend modules for tickets and comments with Express, TypeScript, and Prisma.

AI response summary:
- Generated modular route-controller-service-repository structure with central error handling.

Accepted:
- Layered backend structure.
- Shared AppError handling path.

Changed:
- Tightened service checks for user existence and transition validity.

Rejected:
- Monolithic route handlers containing business logic.

Why:
- Separation improved maintainability and testability.

## Prompt I2

Prompt summary:
- Implement strict ticket status transition rules.

AI response summary:
- Added explicit state-machine map and 409 error on invalid moves.

Accepted:
- Strict transition graph with terminal CLOSED and CANCELLED states.

Changed:
- Removed permissive behavior that allowed same-state/no-op transitions.

Rejected:
- Transition shortcuts that skipped process states.

Why:
- Required by assignment rule set and expected in integration tests.

## Prompt I3

Prompt summary:
- Fix createdBy contract mismatch across backend and frontend.

AI response summary:
- Updated validation schemas, frontend API payload types, and comment field names.

Accepted:
- createdBy and message request fields.
- Frontend type alignment for User, Ticket, and Comment models.

Changed:
- Added optional assignedTo and priority in create payload.

Rejected:
- Partial migration leaving mixed field naming in codebase.

Why:
- Mixed naming produced confusion and breakage risk.

## Prompt I4

Prompt summary:
- Ensure database path consistency when running commands from root vs backend directory.

AI response summary:
- Added centralized database URL resolver and wired Prisma client to it.

Accepted:
- Shared resolver used by Prisma runtime and init flow.

Changed:
- SQL init script ordering and constraints were hardened for idempotency.

Rejected:
- Reliance on default relative SQLite path resolution only.

Why:
- Relative path drift caused environment-specific failures.

## Prompt I5

Prompt summary:
- Add toast UI feedback for state-related actions.

AI response summary:
- Implemented transient toast state with auto-dismiss and success/error variants.

Accepted:
- Toasts for create, status update, comment add, and request failures.

Changed:
- Kept existing error banner instead of replacing it.

Rejected:
- Queue and dismiss controls in first pass.

Why:
- Delivered requested UX quickly with minimal complexity.
