# AI Prompt History: Design

Purpose: document AI-assisted design choices for domain model and UI behavior.

## Prompt D1

Prompt summary:
- Propose backend domain model for users, tickets, comments, and lifecycle states.

AI response summary:
- Suggested Prisma models with enums for status, role, and priority plus relations.

Accepted:
- User, Ticket, Comment entities.
- Enum-based status and priority.
- CreatedBy and AssignedTo as separate relationships.

Changed:
- Added CANCELLED lifecycle state and strict transition paths.

Rejected:
- Any state transitions that allowed reopening or bypassing required sequence.

Why:
- Business rules required a constrained progression.

## Prompt D2

Prompt summary:
- Design API payload contract alignment for ticket/comment ownership fields.

AI response summary:
- Identified mismatch risk between createdBy and createdById naming, and body vs message.

Accepted:
- Contract field names: createdBy and message in request payloads.

Changed:
- Updated validation and client typing to follow required names.

Rejected:
- Keeping legacy names authorId or body in public API surface.

Why:
- Contract consistency was required by the assessment.

## Prompt D3

Prompt summary:
- Design UI interaction model for ticket list plus ticket-scoped comments.

AI response summary:
- Proposed single-page panel layout with selection-driven comment context.

Accepted:
- SPA layout with Create, Search/Filter, Tickets, and Comments panels.
- Selected-ticket context for comments.

Changed:
- Added debounced search/filter refresh behavior.

Rejected:
- Multi-route UI design.

Why:
- Single-screen workflow better fit support-desk operations and assignment scope.

## Prompt D4

Prompt summary:
- Add UI feedback for state updates.

AI response summary:
- Recommended toast messages for success and error outcomes.

Accepted:
- Toast for ticket created, status updated, comment added, and request failures.

Changed:
- Kept existing error banner in addition to toast for persistent diagnostics.

Rejected:
- Over-complex notification framework.

Why:
- Needed lightweight UX improvement without adding dependency overhead.
