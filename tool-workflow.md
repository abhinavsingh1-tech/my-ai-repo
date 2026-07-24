# Practical AI Tool Workflow for Engineering Work

This document explains how I use AI in a real engineering workflow. The goal is to use AI as an accelerator for thinking, implementation, and quality, while keeping human ownership of architecture, correctness, and production risk.

## 1. Primary AI Tool Used

Primary tool: GitHub Copilot Chat in VS Code (GPT-5.3-Codex model).

Why this tool:
- It works in-context with the codebase, not in isolation.
- It supports iterative workflows (plan, implement, test, debug, review).
- It can combine code edits, terminal commands, and test feedback loops.

## 2. How I Provide Project Context to the Tool

I provide context in layers instead of dumping everything at once.

Context layers I share:
- Repository structure and module boundaries.
- Key requirement documents (for example, acceptance criteria and API contract).
- Relevant files only (controllers, services, tests, schemas, configs).
- Current errors, failing test output, and reproduction steps.

How I do it practically:
1. Start with task objective and constraints.
2. Point the AI to specific files and expected behavior.
3. Ask for a scoped change plan before generating large code blocks.
4. Expand context only when needed (avoid noise and hallucinations).

## 3. How I Use AI for Requirement Analysis

I use AI to convert ambiguous requirements into checkable engineering items.

Process:
1. Ask AI to restate requirements as explicit behaviors.
2. Request assumptions and edge cases that are implied but not written.
3. Convert requirements into acceptance checks (input, action, expected output).
4. Identify non-functional expectations (validation, error handling, status codes, performance, security basics).

Output I expect:
- A requirement checklist.
- A risk list (unclear areas, potential regressions).
- Questions that need stakeholder clarification.

## 4. How I Use AI for Planning and Design

I use AI as a design assistant, not as the decision-maker.

Planning workflow:
1. Ask for 2 to 3 implementation options with tradeoffs.
2. Evaluate options against current architecture and deadlines.
3. Choose one approach and ask AI to break it into small, reviewable steps.
4. Confirm data flow, API contracts, and failure paths before coding.

Design artifacts AI helps generate:
- Sequence-style request flow summaries.
- Validation and error-handling maps.
- Test strategy drafts linked to requirements.

## 5. How I Use AI for Code Generation

I use AI for focused generation, not full-project blind generation.

Rules I follow:
- Generate small units (one function/module change at a time).
- Reuse existing patterns from the repository (naming, layering, error model).
- Ask AI to explain why each change is needed.
- Reject outputs that add hidden behavior or unnecessary abstractions.

Typical generated targets:
- Request validation logic.
- Service-layer business rules.
- Repository query helpers.
- Integration test scaffolding.

## 6. How I Validate AI-Generated Code

I never accept generated code without verification.

Validation checklist:
1. Static checks: lint and type checks.
2. Behavioral checks: run affected tests.
3. Contract checks: compare responses against API spec.
4. Data checks: confirm schema constraints and migration safety.
5. Readability checks: ensure maintainers can understand the code quickly.

Manual review focus:
- Correctness on edge cases.
- Error propagation consistency.
- Side effects (database writes, status transitions, retries).

## 7. How I Use AI for Testing

I use AI to improve test coverage strategy and speed up test authoring.

Testing workflow:
1. Ask AI to derive test scenarios directly from acceptance criteria.
2. Generate test case skeletons (happy path, validation failures, edge cases).
3. Add property-like and boundary checks where useful.
4. Run tests and iterate with AI on failures.

Important rule:
- AI suggests tests; I verify they are meaningful and not just assertion noise.

## 8. How I Use AI for Debugging

I use AI as a structured debugging partner.

Debugging loop:
1. Provide exact symptom (error text, stack trace, failing request/test).
2. Ask AI for ranked hypotheses with likely root causes.
3. Validate hypotheses with targeted logs or minimal instrumentation.
4. Implement smallest safe fix.
5. Re-run tests and regression checks.

Benefits:
- Faster hypothesis generation.
- Less random trial-and-error.

## 9. How I Use AI for Code Review

I use AI for a second-pass review focused on risk, not style-only comments.

Review prompts I use:
- "Find behavioral regressions introduced by this change."
- "Check for missing validation and error handling paths."
- "Identify security and data integrity risks."
- "Suggest test gaps for this diff."

I prioritize findings by severity:
- Critical: correctness, security, data loss.
- Major: missing edge-case handling, contract mismatch.
- Minor: maintainability and clarity improvements.

## 10. What Information I Avoid Sharing Unnecessarily

I apply minimum necessary disclosure.

I avoid sharing:
- Secrets (API keys, tokens, passwords, private certificates).
- Personal data (customer PII, internal employee data).
- Confidential business logic not needed for the task.
- Full production logs when redacted excerpts are enough.

Safe-sharing practices:
- Redact sensitive values.
- Use synthetic sample data.
- Share only relevant snippets.

## 11. How I Would Reuse This Workflow in a Real Project

I would reuse this as a repeatable team standard:

1. Create a team playbook with approved AI prompts and quality gates.
2. Define mandatory checks before merge (types, tests, contract checks, review checklist).
3. Add AI usage notes to PR templates (what was generated, what was verified manually).
4. Standardize secure prompting practices (redaction rules, no secret sharing).
5. Continuously refine prompts based on real defects and review feedback.

Expected outcome in real projects:
- Faster delivery without sacrificing quality.
- Better consistency across contributors.
- Traceable engineering decisions with human accountability.

## Closing Note

In this workflow, AI is used as an engineering copilot, not an autopilot. Human judgment remains responsible for architecture decisions, risk acceptance, and final production readiness.
