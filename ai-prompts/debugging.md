# AI Prompt History: Debugging

Purpose: show how AI support was used during incident investigation and fixes.

## Prompt B1

Prompt summary:
- Search/filter does not work reliably in UI.

AI response summary:
- Diagnosed stale reload behavior and proposed debounced refresh plus updated state sync after mutations.

Accepted:
- Debounced load on keyword/status changes.
- Refresh-return pattern to update selected ticket from latest list.

Changed:
- Retained manual Apply button while adding auto-refresh.

Rejected:
- Full rewrite of list state management.

Why:
- Small targeted fix solved symptom with minimal regression risk.

## Prompt B2

Prompt summary:
- Transition implementation seems wrong; only specific status transitions are allowed.

AI response summary:
- Compared matrix to implementation and rewrote transition map.

Accepted:
- OPEN -> IN_PROGRESS or CANCELLED
- IN_PROGRESS -> RESOLVED or CANCELLED
- RESOLVED -> CLOSED
- CLOSED/CANCELLED terminal

Changed:
- Removed permissive transitions used in older logic.

Rejected:
- Any reopen flow not listed by requirements.

Why:
- Contract and ticket policy required exact transition guardrails.

## Prompt B3

Prompt summary:
- Backend returning errors due to DB path mismatch depending on command location.

AI response summary:
- Identified process cwd dependence and proposed centralized DB URL resolution.

Accepted:
- New database URL resolver utility.
- Prisma client migration to shared resolver.

Changed:
- Initialization script hardened to drop/create tables in stable order.

Rejected:
- Ad-hoc command-specific environment overrides as permanent fix.

Why:
- Needed deterministic behavior across root/backend executions.

## Prompt B4

Prompt summary:
- CreatedBy/message contract issue across API and UI.

AI response summary:
- Traced mismatched field names and aligned schemas, services, and types.

Accepted:
- Ticket request fields use createdBy.
- Comment request fields use message and createdBy.

Changed:
- Updated tests and typings to lock in contract behavior.

Rejected:
- Compatibility layer keeping old aliases long-term.

Why:
- Single canonical contract reduced ambiguity and breakage.

## Prompt B5

Prompt summary:
- Occasional Windows Prisma engine file lock during generate.

AI response summary:
- Flagged as environment caveat and recommended clean retry workflow.

Accepted:
- Treat as known intermittent issue with operational workaround.

Changed:
- Validation sequence prioritized runtime tests/build over repeated generate loops.

Rejected:
- Risky destructive cleanup commands.

Why:
- Preserve local state while maintaining delivery confidence.
