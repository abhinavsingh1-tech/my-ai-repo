# Design Notes

## Architecture Overview

The application follows a layered architecture that separates presentation, business logic, and persistence.

Frontend communicates with the backend through REST APIs. The backend contains controllers, services, validation, and persistence logic using Prisma ORM with SQLite.

---

## Frontend Design

- React with TypeScript
- Feature-based folder structure
- Shared API service layer
- React Hook Form for forms
- Centralized type definitions
- Error and loading state handling

---

## Backend Design

- Express with TypeScript
- Route layer
- Controller layer
- Service layer
- Prisma data access
- Validation middleware
- Centralized error handling

Business rules, including ticket status transitions, are implemented in the service layer to ensure consistency across endpoints.

### Ticket Status State Machine

The ticket lifecycle is implemented as a centralized business rule within the service layer.

Allowed transitions are:

Open → In Progress

Open → Cancelled

In Progress → Resolved

In Progress → Cancelled

Resolved → Closed

The backend validates every status change request against these rules before updating the database. Invalid transitions result in an HTTP 400 response with a descriptive error message.

Keeping the transition rules centralized ensures consistency across all endpoints and simplifies testing.

---

## Database Design

Database: SQLite

ORM: Prisma

Entities:

- User
- Ticket
- Comment

Users are seeded during database initialization.

Relationships:

- One User creates many Tickets.
- One User can be assigned many Tickets.
- One Ticket has many Comments.
- One User creates many Comments.

---

## Validation Strategy

- Validate request bodies before processing.
- Validate route parameters.
- Validate query parameters.
- Reject invalid status transitions.
- Reject references to non-existent users or tickets.

---

## Error Handling Strategy

- Centralized Express error middleware.
- Standardized error response format.
- Appropriate HTTP status codes.
- Clear validation messages.
- Prevent exposure of internal server details.

---

## Testing Strategy

The project focuses on integration testing to validate complete request flows, database persistence, and enforcement of business rules, particularly the ticket status state machine.