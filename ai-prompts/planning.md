# AI Prompt History: Planning

Purpose: capture planning-stage AI interactions and decision-making.

## Prompt P1

Prompt summary:
- Create folder structure for ai-practical-assessment and list key deliverables.

AI response summary:
- Proposed a workspace layout with backend, frontend, docs, tests, and planning artifacts.

Accepted:
- Core two-app structure (backend + frontend).
- Docs-first approach with explicit analysis/planning files.

Changed:
- Renamed/expanded some top-level docs to match assignment language.

Rejected:
- Any extra scaffolding not required for the practical.

Why:
- Kept scope aligned with evaluation rubric and avoided setup noise.

## Prompt P2

Prompt summary:
- Analyze requirements before coding and do not generate code yet.

AI response summary:
- Produced architecture and requirement breakdown before implementation.

Accepted:
- Separation of functional requirements, validation rules, and non-functional constraints.

Changed:
- Tightened transition rules to the exact matrix expected by the ticket lifecycle.

Rejected:
- Generic backlog-style planning artifacts that were not requested.

Why:
- Needed implementation guidance that maps directly to grading criteria.

## Prompt P3

Prompt summary:
- Start implementation after planning.

AI response summary:
- Suggested backend-first implementation with incremental frontend integration.

Accepted:
- Build backend API and tests first, then wire frontend.

Changed:
- Added explicit root scripts for repeatable run/test/setup from master directory.

Rejected:
- Complex orchestration tooling beyond npm workspaces.

Why:
- Simpler workflow reduced failures when validating from repository root.

## Prompt P4

Prompt summary:
- How to run the project from master directory.

AI response summary:
- Proposed unified root scripts for db init, seed, backend test, frontend build, and dev-all.

Accepted:
- Centralized commands in root package scripts.

Changed:
- Added setup sequence with prisma generate + db init + seed.

Rejected:
- Manual per-folder command sequence as primary guidance.

Why:
- Root-level reproducibility mattered for fast verification.
