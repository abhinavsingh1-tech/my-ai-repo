# Test Strategy

This document describes the current testing strategy implemented in the repository.

## Scope and Philosophy

Current strategy emphasizes API-level integration testing for the backend.

- Primary objective: validate end-to-end request/response behavior for ticket and comment workflows.
- Test type in use: integration tests only (no dedicated unit-test suite in current repo).
- Frontend status: no automated frontend tests are currently present.

Rationale:

- The backend exposes business rules (validation, status transitions, persistence behavior) through HTTP endpoints.
- Integration tests provide high confidence that routing, controllers, services, repositories, validation, and DB interactions work together.

## Tooling and Test Runtime

- Test runner: Vitest
- HTTP assertions: Supertest
- Runtime environment: Node
- Test discovery: tests/**/*.test.ts

Configuration (backend/vitest.config.ts):

- globals: true
- environment: node
- hookTimeout: 30000
- setupFiles: tests/setup.ts

Setup behavior:

- tests/setup.ts sets DATABASE_URL to file:./test.db.
- Database initialization runs once before all tests via initializeDatabase(prisma).
- Data isolation per test is achieved by clearing tables before each test:
	- Comment deleteMany
	- Ticket deleteMany
	- User deleteMany

## Test Suite Inventory

Active test file:

- backend/tests/integration/ticket-api.test.ts

Total tests currently implemented:

- 10 integration tests

High-level grouped coverage:

- Ticket create/read
- Ticket status transition rules
- Ticket search/filter queries
- Comment create/list
- Validation error handling

## Integration Coverage Details

### A. Ticket Lifecycle and Retrieval

Covered:

- Create ticket via POST /api/tickets returns 201.
- Newly created ticket defaults to OPEN when not explicitly overridden.
- Retrieve ticket by ID via GET /api/tickets/{ticketId} returns expected fields.

Confidence provided:

- Basic persistence and retrieval paths work through the API stack.

### B. Status Transition Enforcement

Covered:

- Valid path OPEN -> IN_PROGRESS -> RESOLVED -> CLOSED succeeds.
- Invalid reverse/reopen transition after closure fails with:
	- HTTP 409
	- error.code = INVALID_STATUS_TRANSITION

- Cancellation policy coverage:
	- OPEN -> CANCELLED allowed
	- IN_PROGRESS -> CANCELLED allowed
	- RESOLVED -> CANCELLED rejected with 409

Confidence provided:

- Domain state machine rules are enforced at API level, including cancellation boundaries.

### C. Search and Filter Behavior

Covered:

- Combined keyword + status filtering returns only matching ticket(s).
- Keyword-only search path returns expected subset.
- Status-only filter path returns expected subset.

Confidence provided:

- Query parsing and repository filtering logic function for principal use cases.

### D. Comments Workflow

Covered:

- Create comment via POST /api/tickets/{ticketId}/comments returns 201.
- List comments via GET /api/tickets/{ticketId}/comments returns created comment.

Confidence provided:

- Ticket discussion workflow is operational and linked to ticket/user relationships.

### E. Validation and Error Handling

Covered:

- Invalid ticket creation payload (empty title) returns:
	- HTTP 400
	- error.code = VALIDATION_ERROR

- Invalid status query value returns:
	- HTTP 400
	- error.code = VALIDATION_ERROR

- Invalid comment payload (empty message) returns:
	- HTTP 400
	- error.code = VALIDATION_ERROR

Confidence provided:

- Core input validation hooks are wired and mapped to standardized error responses.

## Edge Cases Currently Covered

- Invalid status transitions after reaching terminal/advanced states.
- Cancellation allowed only from specific states (OPEN, IN_PROGRESS).
- Invalid enum value in query parameter.
- Empty-string validation failures for ticket title and comment message.
- End-to-end behavior with multiple users as creator/comment author in seeded fixtures.

## Known Limitations

### 1. No Frontend Automated Tests

- No component, integration, or E2E tests for the React UI.
- UI flows are currently validated manually and via build success.

### 2. No Dedicated Unit-Test Layer

- Business logic is tested indirectly via API integration only.
- Failures can be less localized than unit tests when debugging.

### 3. Endpoint Coverage Gaps

Not explicitly covered in current suite:

- DELETE /api/tickets/{ticketId}
- 404 cases for missing ticket on GET/PATCH/comment endpoints
- 404 for missing createdBy/assignedTo user paths
- PATCH updates for non-status fields (title/description/priority/assignedTo nulling)
- Empty PATCH body behavior (minProperties validation)

### 4. Data and Constraint Edge Gaps

Not explicitly covered:

- Duplicate user email constraint behavior
- Max-length boundary tests (title 120, description 5000, message 3000)
- Timestamp field semantics (createdAt/updatedAt expectations)
- Behavior around nullable assignment transitions (assignedTo set/unset)

### 5. Non-Functional Coverage Gaps

- No performance/load tests
- No security-focused tests (rate limits, abuse patterns, authn/authz; auth is not part of current scope)
- No concurrency/race-condition tests (simultaneous status changes/comments)

### 6. Coverage Metrics Not Enforced

- No statement/branch coverage thresholds configured.
- CI-level coverage gates are not currently defined in repository scripts.

## Reliability Characteristics of Current Suite

Strengths:

- Fast feedback on core backend behavior.
- Good regression protection for status transition rules and query filtering.
- Realistic end-to-end API execution with actual DB interactions.

Trade-offs:

- Broader integration tests can make failure triage slower than targeted unit tests.
- Important negative paths remain untested and may regress silently.

## Recommended Next Expansion Areas

Priority 1:

- Add missing endpoint/error-path integration tests (404/409/400 boundaries, delete behavior).

Priority 2:

- Add integration tests for non-status PATCH fields and assignment nullability.

Priority 3:

- Add frontend test baseline (at least rendering + key flow smoke tests).

Priority 4:

- Enable coverage reporting and set baseline thresholds.
