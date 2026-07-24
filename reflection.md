# Reflection

## What I Built

- Built a full-stack Support Ticket Management system with a React frontend and an Express + TypeScript backend.
- Implemented Prisma + SQLite persistence for User, Ticket, and Comment entities.
- Enforced strict ticket lifecycle transitions, including terminal CANCELLED and CLOSED states.
- Added search/filter, ticket-scoped comments, and lightweight UI feedback (error banner + toasts).
- Delivered complete technical documentation: API contract, OpenAPI, Postman collection, data model, UI flow, test strategy, and debugging notes.

## How I Used AI (across the lifecycle)

- Planning: requirement breakdown, architecture sequencing, and task decomposition.
- Implementation: scaffolding support for backend/frontend, then iterative refinement of business logic.
- Debugging: root-cause hypothesis generation and fast isolation of failure paths.
- Testing: gap analysis and conversion of missing cases into integration assertions.
- Documentation: drafting and refinement of submission-ready artifacts.

## What AI Helped With Most

- Faster iteration during contract and lifecycle refactors.
- Rapid generation of consistent technical documentation.
- Turning vague failures into structured symptom -> cause -> fix workflows.

## What AI Got Wrong

- Some early status-transition suggestions were too permissive.
- Initial payload naming suggestions drifted from the required contract (`createdBy`, `message`).
- A few responses were generic and required repository-specific adaptation.

## How I Validated AI Output

- Ran backend integration tests (10 passing tests).
- Built the frontend in production mode after UI changes.
- Performed API smoke checks (`/health`, `/api/tickets`).
- Cross-checked behavior against acceptance criteria and API contract docs.
- Reviewed commit diffs to keep fixes minimal and traceable.

## What I Would Improve Next

- Add frontend automated tests for key UI flows.
- Add CI checks for coverage and lint.
- Add additional negative-path integration tests for full endpoint matrix completeness.

## Reusable Workflow (prompts, rules, specs, templates)

1. Prompt pattern:
- "Analyze first, no code" -> "Implement smallest safe change" -> "Validate with tests/build/smoke checks" -> "Document decisions and trade-offs".

2. Rules used repeatedly:
- Keep API field names canonical across all layers.
- Encode business workflows (state transitions) as explicit tests.
- Prefer deterministic setup scripts from repository root.

3. Specs and references:
- Requirements analysis, acceptance criteria, OpenAPI, and API contract as single sources of truth.

4. Templates reused:
- Issue log format: symptom, investigation, root cause, fix, validation.
- AI prompt-history format: prompt summary, AI response summary, accepted, changed, rejected, and why.
