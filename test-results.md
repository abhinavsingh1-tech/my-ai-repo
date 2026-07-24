# Test Results

## Run Date
- 2026-07-24

## Commands Executed
1. `npm run db:init`
2. `npm run db:seed`
3. `npm run test:backend`
4. `npm run build:frontend`
5. `GET http://localhost:4000/health`
6. `GET http://localhost:4000/api/tickets`

## Outcomes
- Backend DB initialization: PASS
- Backend seed: PASS
- Backend integration tests: PASS
	- Test files: 1 passed
	- Tests: 10 passed, 0 failed
- Frontend build: PASS
	- Vite build completed successfully
- API smoke checks: PASS
	- `/health`: HTTP 200
	- `/api/tickets`: HTTP 200

## Notes
- The app can be started from root with `npm run dev:all`.
- If Vite ports are in use, frontend auto-selects next available port (for example, 5174 or 5175).
