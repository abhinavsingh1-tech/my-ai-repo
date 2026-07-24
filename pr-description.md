# PR Description

## Summary

Implements and stabilizes a full-stack Support Ticket Management system using React, Express, TypeScript, Prisma, and SQLite.

## What Changed

- Implemented backend APIs for tickets and comments.
- Enforced strict ticket status transition rules including `CANCELLED` behavior.
- Aligned payload contract fields to `createdBy` and `message`.
- Added deterministic DB URL resolution across root/backend execution contexts.
- Fixed frontend search/filter sync and selected-ticket refresh behavior.
- Added UI toast feedback for action success/error states.
- Expanded backend integration tests for transitions, filtering, and validation errors.
- Added delivery docs: API contract, OpenAPI, Postman collection, examples, and architecture/testing notes.

## Validation

- `npm run db:init` passed
- `npm run db:seed` passed
- `npm run test:backend` passed (10 tests)
- `npm run build:frontend` passed
- API smoke checks passed: `GET /health`, `GET /api/tickets`

## Breaking/Contract Notes

- Request field normalization:
	- ticket create uses `createdBy`
	- comment create uses `message` and `createdBy`

## Follow-up

- Add frontend automated tests.
- Add more negative-path integration tests (404/delete/update variants).
