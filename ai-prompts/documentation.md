# AI Prompt History: Documentation

Purpose: capture AI-assisted documentation generation and editorial decisions.

## Prompt O1

Prompt summary:
- Analyze existing Express backend and generate api-contract documentation.

AI response summary:
- Produced endpoint-level contract including request schemas, responses, validation outcomes, and transition policy notes.

Accepted:
- Endpoint-by-endpoint structure and error code coverage.

Changed:
- Updated field names to createdBy and message after contract fix.

Rejected:
- Ambiguous examples with outdated payload keys.

Why:
- Contract docs needed to match implementation exactly.

## Prompt O2

Prompt summary:
- Generate OpenAPI spec from implemented API.

AI response summary:
- Created OpenAPI 3 spec covering health, tickets, comments, enums, request/response schemas, and errors.

Accepted:
- Comprehensive schemas and response mapping.

Changed:
- Added explicit transition-rule description on ticket PATCH endpoint.

Rejected:
- Unimplemented endpoints or speculative auth sections.

Why:
- Documentation had to stay implementation-true.

## Prompt O3

Prompt summary:
- Provide Postman collection and usage guidance.

AI response summary:
- Added collection file and instructions using baseUrl variable.

Accepted:
- Import-ready collection layout aligned with current endpoints.

Changed:
- Clarified run order: db init, seed, dev-all before invoking requests.

Rejected:
- Multi-environment complexity not needed for assignment.

Why:
- Keep setup straightforward for reviewer execution.

## Prompt O4

Prompt summary:
- Generate architecture and quality docs: data model, UI flow, test strategy, debugging notes.

AI response summary:
- Produced focused markdown artifacts from current source and git evidence.

Accepted:
- Activity-specific docs with concrete facts and constraints.

Changed:
- Added known limitations sections where applicable.

Rejected:
- Generic template text without traceability to code or commits.

Why:
- Reviewer should be able to correlate docs with implementation reality.
