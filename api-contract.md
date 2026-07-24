# API Contract: Support Ticket Management System

## Base URL
- Local development: `http://localhost:4000`
- API namespace: `http://localhost:4000/api`

## Content Type
- Request body: `application/json`
- Response body: `application/json` (except `204 No Content`)

## Data Models

### User
- `id`: number
- `name`: string
- `email`: string
- `role`: `AGENT | CUSTOMER`
- `createdAt`: ISO datetime string

### Ticket
- `id`: number
- `title`: string
- `description`: string
- `priority`: `LOW | MEDIUM | HIGH | URGENT`
- `status`: `OPEN | IN_PROGRESS | RESOLVED | CLOSED | CANCELLED`
- `assignedToId`: number | null
- `assignedTo`: User | null
- `createdById`: number
- `createdBy`: User
- `createdAt`: ISO datetime string
- `updatedAt`: ISO datetime string

### Comment
- `id`: number
- `ticketId`: number
- `message`: string
- `createdById`: number
- `createdBy`: User
- `createdAt`: ISO datetime string

---

## Health Endpoint

### GET /health
Returns service liveness.

Response `200 OK`:
```json
{
	"status": "ok"
}
```

---

## Ticket Endpoints

### POST /api/tickets
Create a new ticket.

Request body:
```json
{
	"title": "Cannot login",
	"description": "User cannot access account",
	"priority": "HIGH",
	"status": "OPEN",
	"assignedTo": 2,
	"createdBy": 1
}
```

Validation rules:
- `title`: required, string, min length 1, max length 120
- `description`: required, string, min length 1, max length 5000
- `priority`: optional, one of `LOW | MEDIUM | HIGH | URGENT`
- `status`: optional, one of `OPEN | IN_PROGRESS | RESOLVED | CLOSED | CANCELLED`
- `assignedTo`: optional, positive integer (coerced)
- `createdBy`: required, positive integer (coerced)
- `createdBy` must refer to an existing seeded user
- If provided, `assignedTo` must refer to an existing user

Response `201 Created`:
```json
{
	"id": 1,
	"title": "Cannot login",
	"description": "User cannot access account",
	"priority": "HIGH",
	"status": "OPEN",
	"assignedToId": 2,
	"createdById": 1,
	"createdAt": "2026-07-24T12:00:00.000Z",
	"updatedAt": "2026-07-24T12:00:00.000Z"
}
```

Error responses:
- `400 VALIDATION_ERROR` invalid body
- `404 USER_NOT_FOUND` invalid `createdBy`
- `404 ASSIGNED_USER_NOT_FOUND` invalid `assignedTo`
- `500 INTERNAL_ERROR` unexpected failure

### GET /api/tickets
List tickets with optional search and status filter.

Query parameters:
- `keyword` (optional): string, trimmed, min length 1
- `status` (optional): `OPEN | IN_PROGRESS | RESOLVED | CLOSED | CANCELLED`

Behavior:
- Search applies to `title` and `description` using contains matching
- Results sorted by `updatedAt` descending

Response `200 OK`:
```json
[
	{
		"id": 1,
		"title": "Cannot login",
		"description": "User cannot access account",
		"priority": "HIGH",
		"status": "OPEN",
		"assignedToId": 2,
		"assignedTo": {
			"id": 2,
			"name": "Bob Builder",
			"email": "bob@example.com",
			"role": "AGENT",
			"createdAt": "2026-07-24T11:00:00.000Z"
		},
		"createdById": 1,
		"createdBy": {
			"id": 1,
			"name": "Alice Agent",
			"email": "alice@example.com",
			"role": "AGENT",
			"createdAt": "2026-07-24T11:00:00.000Z"
		},
		"createdAt": "2026-07-24T12:00:00.000Z",
		"updatedAt": "2026-07-24T12:30:00.000Z"
	}
]
```

Error responses:
- `400 VALIDATION_ERROR` invalid query shape/value
- `400 DATABASE_ERROR` persistence/SQL client error
- `500 INTERNAL_ERROR` unexpected failure

### GET /api/tickets/:ticketId
Get a single ticket by id.

Path parameter:
- `ticketId`: number (parsed via `Number()`)

Response `200 OK`:
```json
{
	"id": 1,
	"title": "Cannot login",
	"description": "User cannot access account",
	"priority": "HIGH",
	"status": "OPEN",
	"assignedToId": 2,
	"assignedTo": {
		"id": 2,
		"name": "Bob Builder",
		"email": "bob@example.com",
		"role": "AGENT",
		"createdAt": "2026-07-24T11:00:00.000Z"
	},
	"createdById": 1,
	"createdBy": {
		"id": 1,
		"name": "Alice Agent",
		"email": "alice@example.com",
		"role": "AGENT",
		"createdAt": "2026-07-24T11:00:00.000Z"
	},
	"createdAt": "2026-07-24T12:00:00.000Z",
	"updatedAt": "2026-07-24T12:30:00.000Z"
}
```

Error responses:
- `404 TICKET_NOT_FOUND`
- `500 INTERNAL_ERROR`

### PATCH /api/tickets/:ticketId
Update one or more mutable ticket fields.

Path parameter:
- `ticketId`: number (parsed via `Number()`)

Request body (all fields optional, but at least one required):
```json
{
	"title": "Updated title",
	"description": "Updated description",
	"priority": "MEDIUM",
	"status": "IN_PROGRESS",
	"assignedTo": 2
}
```

Validation rules:
- At least one field must be present
- `title`: min 1, max 120 if present
- `description`: min 1, max 5000 if present
- `priority`: one of `LOW | MEDIUM | HIGH | URGENT` if present
- `status`: one of `OPEN | IN_PROGRESS | RESOLVED | CLOSED | CANCELLED` if present
- `assignedTo`: positive integer or `null` if present
- If `assignedTo` is a positive integer, user must exist

Status transition rules enforced by backend:
- Allowed:
	- `OPEN -> IN_PROGRESS`
	- `OPEN -> CANCELLED`
	- `IN_PROGRESS -> RESOLVED`
	- `IN_PROGRESS -> CANCELLED`
	- `RESOLVED -> CLOSED`
- All other transitions are rejected.

Response `200 OK`:
```json
{
	"id": 1,
	"title": "Updated title",
	"description": "Updated description",
	"priority": "MEDIUM",
	"status": "IN_PROGRESS",
	"assignedToId": 2,
	"createdById": 1,
	"createdAt": "2026-07-24T12:00:00.000Z",
	"updatedAt": "2026-07-24T12:40:00.000Z"
}
```

Error responses:
- `400 VALIDATION_ERROR` invalid body
- `404 TICKET_NOT_FOUND`
- `404 ASSIGNED_USER_NOT_FOUND`
- `409 INVALID_STATUS_TRANSITION`
- `500 INTERNAL_ERROR`

### DELETE /api/tickets/:ticketId
Delete a ticket.

Path parameter:
- `ticketId`: number (parsed via `Number()`)

Response:
- `204 No Content`

Error responses:
- `404 TICKET_NOT_FOUND`
- `500 INTERNAL_ERROR`

---

## Comment Endpoints

### GET /api/tickets/:ticketId/comments
List comments for a ticket.

Path parameter:
- `ticketId`: number (parsed via `Number()`)

Response `200 OK`:
```json
[
	{
		"id": 1,
		"ticketId": 1,
		"message": "Investigating now",
		"createdById": 2,
		"createdBy": {
			"id": 2,
			"name": "Bob Builder",
			"email": "bob@example.com",
			"role": "AGENT",
			"createdAt": "2026-07-24T11:00:00.000Z"
		},
		"createdAt": "2026-07-24T12:10:00.000Z"
	}
]
```

Error responses:
- `404 TICKET_NOT_FOUND`
- `500 INTERNAL_ERROR`

### POST /api/tickets/:ticketId/comments
Create a comment for a ticket.

Path parameter:
- `ticketId`: number (parsed via `Number()`)

Request body:
```json
{
	"message": "Investigating now",
	"createdBy": 2
}
```

Validation rules:
- `message`: required, string, min 1, max 3000
- `createdBy`: required, positive integer (coerced)
- `ticketId` must refer to an existing ticket
- `createdBy` must refer to an existing seeded user

Response `201 Created`:
```json
{
	"id": 1,
	"ticketId": 1,
	"message": "Investigating now",
	"createdById": 2,
	"createdBy": {
		"id": 2,
		"name": "Bob Builder",
		"email": "bob@example.com",
		"role": "AGENT",
		"createdAt": "2026-07-24T11:00:00.000Z"
	},
	"createdAt": "2026-07-24T12:10:00.000Z"
}
```

Error responses:
- `400 VALIDATION_ERROR` invalid body
- `404 TICKET_NOT_FOUND`
- `404 USER_NOT_FOUND`
- `500 INTERNAL_ERROR`

---

## Error Response Contract

All errors are returned in this shape:

```json
{
	"error": {
		"code": "SOME_ERROR_CODE",
		"message": "Human-readable error message",
		"details": []
	}
}
```

Notes:
- `details` is present for validation errors only.
- For non-validation errors, `details` is omitted.

### Error Codes and Status Codes
- `VALIDATION_ERROR` -> `400`
- `DATABASE_ERROR` -> `400`
- `USER_NOT_FOUND` -> `404`
- `ASSIGNED_USER_NOT_FOUND` -> `404`
- `TICKET_NOT_FOUND` -> `404`
- `INVALID_STATUS_TRANSITION` -> `409`
- `NOT_FOUND` -> `404` for unmatched routes
- `INTERNAL_ERROR` -> `500`

---

## Route Summary
- `GET /health`
- `POST /api/tickets`
- `GET /api/tickets`
- `GET /api/tickets/:ticketId`
- `PATCH /api/tickets/:ticketId`
- `DELETE /api/tickets/:ticketId`
- `GET /api/tickets/:ticketId/comments`
- `POST /api/tickets/:ticketId/comments`
