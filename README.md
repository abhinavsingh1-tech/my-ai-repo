# Support Ticket Management System

AI Capability Assessment

Tech Stack:
- React
- Express
- TypeScript
- Prisma
- SQLite

## Quick Commands

Run these from project root [ai-practical-assessment](.).

1. Install dependencies
	- `npm install`
2. Initialize and seed database
	- `npm run db:init`
	- `npm run db:seed`
3. Start backend and frontend together
	- `npm run dev:all`
4. Run backend integration tests
	- `npm run test:backend`
5. Build frontend
	- `npm run build:frontend`

## API Documentation

- Human-readable API contract: [api-contract.md](api-contract.md)
- OpenAPI 3.0 spec: [openapi.yaml](openapi.yaml)
- Example payloads: [docs/examples/requests](docs/examples/requests) and [docs/examples/responses](docs/examples/responses)
- cURL examples: [docs/examples/curl-examples.md](docs/examples/curl-examples.md)
- Postman collection: [docs/postman/support-ticket-api.postman_collection.json](docs/postman/support-ticket-api.postman_collection.json)

### How To Use

1. Start the project from root:
	- `npm run db:init`
	- `npm run db:seed`
	- `npm run dev:all`
2. Open API docs in Swagger Editor:
	- Import [openapi.yaml](openapi.yaml)
3. Open Postman:
	- Import [docs/postman/support-ticket-api.postman_collection.json](docs/postman/support-ticket-api.postman_collection.json)
	- Ensure `baseUrl` variable is `http://localhost:4000`