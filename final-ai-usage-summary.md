# Final AI Usage Summary

## Primary Tool

- GitHub Copilot

## How AI Was Used

1. Requirement analysis and planning
- Broke down assignment requirements into backend, frontend, testing, and documentation tasks.

2. Implementation support
- Assisted in generating and refining backend modules, frontend flows, and API integration.

3. Debugging assistance
- Helped identify root causes for filter sync issues, status transition mismatches, payload contract drift, and DB path inconsistencies.

4. Testing support
- Suggested and implemented missing integration tests, especially for transition and validation edge cases.

5. Documentation generation
- Produced API contract, OpenAPI spec, Postman usage materials, and architecture/testing/debugging notes.

## Human Decisions and Oversight

- All major AI suggestions were reviewed and adjusted to match explicit requirements.
- Contract and transition rules were manually verified against expected behavior.
- Validation was performed via backend tests, frontend build, and API smoke checks.

## What Was Accepted vs Modified

- Accepted: modular backend architecture, integration-first testing strategy, docs structure.
- Modified: status transition logic, payload field naming, DB URL resolution behavior.
- Rejected: permissive transitions and legacy payload aliases that conflicted with required contract.

## Final Outcome

- AI materially accelerated delivery and debugging while human review ensured correctness and scope alignment.
