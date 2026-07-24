# Acceptance Criteria

## Core

- [x] Backend API is implemented with Express + TypeScript + Prisma + SQLite.
- [x] Frontend is implemented with React + TypeScript and integrated with backend APIs.
- [x] Ticket management supports create, list, retrieve, update, and delete endpoints.
- [x] Comment management supports create and list by ticket.
- [x] Ticket lifecycle transitions are enforced to allowed states only.
- [x] Search and filter functionality works for keyword and status.

## Validation

- [x] Request payloads are validated for required fields and data types.
- [x] Ticket input constraints are enforced (title/description lengths, numeric IDs).
- [x] Comment input constraints are enforced (message length, numeric createdBy).
- [x] Query validation rejects invalid status values.
- [x] At least one field is required for ticket update payload.

## Error Handling

- [x] Validation failures return HTTP 400 with structured error payload.
- [x] Invalid status transitions return HTTP 409 with INVALID_STATUS_TRANSITION.
- [x] Missing resources return HTTP 404 where applicable.
- [x] Unexpected errors return normalized HTTP 500 responses.
- [x] Frontend surfaces failure states via error banner and toast notifications.

## Testing

- [x] Integration test suite exists for core ticket/comment workflows.
- [x] Integration tests cover valid/invalid status transitions, including CANCELLED rules.
- [x] Integration tests cover keyword-only, status-only, and combined filtering.
- [x] Integration tests cover validation failures for ticket/comment payloads and query params.
- [x] Latest reported backend test run passes (10/10 tests).
- [x] Frontend build passes successfully.

## Documentation

- [x] API contract documented in api-contract.md.
- [x] OpenAPI spec available in openapi.yaml.
- [x] Postman collection available under docs/postman.
- [x] Request/response examples and curl examples are documented.
- [x] Data model, UI flow, test strategy, and debugging notes are documented.
- [x] Candidate information and AI prompt history files are present and populated.
