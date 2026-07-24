# Data Model

This document describes the persisted data model for the Support Ticket Management backend, based on:

- Prisma schema: backend/prisma/schema.prisma
- SQLite initialization script: backend/prisma/init-db.ts

## Storage and ORM

- Database engine: SQLite
- ORM: Prisma Client
- Datasource URL: DATABASE_URL environment variable
- Primary key strategy: integer auto-increment IDs for all entities
- Referential integrity: foreign keys enabled with PRAGMA foreign_keys = ON

## Enums

### UserRole

- AGENT
- CUSTOMER

Default:

- User.role defaults to CUSTOMER

### TicketPriority

- LOW
- MEDIUM
- HIGH
- URGENT

Default:

- Ticket.priority defaults to MEDIUM

### TicketStatus

- OPEN
- IN_PROGRESS
- RESOLVED
- CLOSED
- CANCELLED

Default:

- Ticket.status defaults to OPEN

Lifecycle rule (domain-level state machine):

- OPEN -> IN_PROGRESS
- OPEN -> CANCELLED
- IN_PROGRESS -> RESOLVED
- IN_PROGRESS -> CANCELLED
- RESOLVED -> CLOSED
- CLOSED -> no transitions
- CANCELLED -> no transitions

## Entities

### User

Purpose:

- Represents agents and customers who create tickets and comments, and may be assigned to tickets.

Fields:

- id: Int, primary key, auto-increment
- name: String, required
- email: String, required, unique
- role: UserRole, required, default CUSTOMER
- createdAt: DateTime, required, default now/current timestamp

Relations:

- createdTickets: one-to-many with Ticket via Ticket.createdById
- assignedTickets: one-to-many with Ticket via Ticket.assignedToId
- comments: one-to-many with Comment via Comment.createdById

### Ticket

Purpose:

- Core support work item with ownership, optional assignment, lifecycle status, and discussion thread.

Fields:

- id: Int, primary key, auto-increment
- title: String, required
- description: String, required
- priority: TicketPriority, required, default MEDIUM
- status: TicketStatus, required, default OPEN
- assignedToId: Int, nullable
- createdById: Int, required
- createdAt: DateTime, required, default now/current timestamp
- updatedAt: DateTime, required, auto-updated by Prisma; initialized to current timestamp in SQL setup

Relations:

- assignedTo: many-to-one to User via assignedToId (optional)
- createdBy: many-to-one to User via createdById (required)
- comments: one-to-many to Comment

Indexes:

- Prisma schema defines index on status
- Prisma schema defines index on title
- SQL init script creates idx_ticket_status on Ticket(status)

### Comment

Purpose:

- Ticket conversation record authored by a user.

Fields:

- id: Int, primary key, auto-increment
- ticketId: Int, required
- message: String, required
- createdById: Int, required
- createdAt: DateTime, required, default now/current timestamp

Relations:

- ticket: many-to-one to Ticket via ticketId
- createdBy: many-to-one to User via createdById

Indexes:

- Prisma schema defines index on ticketId
- SQL init script creates idx_comment_ticket_id on Comment(ticketId)

## Relationship Summary

- User (1) -> (N) Ticket as creator via createdById
- User (1) -> (N) Ticket as assignee via assignedToId (nullable)
- Ticket (1) -> (N) Comment via ticketId
- User (1) -> (N) Comment via createdById

## Delete Behavior and Referential Constraints

Defined in both Prisma relations and SQL foreign keys:

- Ticket.assignedToId -> User.id: ON DELETE SET NULL
- Ticket.createdById -> User.id: ON DELETE RESTRICT
- Comment.ticketId -> Ticket.id: ON DELETE CASCADE
- Comment.createdById -> User.id: ON DELETE RESTRICT

Implications:

- Deleting an assigned user does not delete tickets; assignment is cleared.
- A user who created tickets or comments cannot be deleted while those records exist.
- Deleting a ticket removes all of its comments automatically.

## Integrity and Validation Constraints

Database-level constraints:

- Primary keys on all id columns
- Unique constraint on User.email
- NOT NULL constraints on all required fields
- CHECK constraints on enum-backed SQLite text columns:
	- User.role in (AGENT, CUSTOMER)
	- Ticket.priority in (LOW, MEDIUM, HIGH, URGENT)
	- Ticket.status in (OPEN, IN_PROGRESS, RESOLVED, CLOSED, CANCELLED)

Application-level constraints (outside schema.prisma):

- Controlled ticket status transitions enforced by domain state machine
- Request payload validation (lengths, required fields, IDs) handled in API validation layer

## Design Decisions

- Separate creator and assignee semantics:
	- createdById is mandatory for accountability and auditability.
	- assignedToId is optional to support unassigned backlog tickets.

- Enum-backed workflows:
	- Status and priority are explicit enums to reduce invalid state values.
	- Transition rules are enforced in business logic rather than in database triggers for clearer API errors.

- Safe deletion model:
	- Ticket deletion cascades to comments to prevent orphaned discussions.
	- User deletion is restricted when user-authored records exist, preserving historical integrity.

- Read performance optimization:
	- Indexes are present for common access paths: ticket status filtering and comment lookup by ticket.

- SQLite compatibility with explicit SQL bootstrap:
	- The project uses an explicit initializer script to ensure deterministic schema creation in this environment.
	- Note: Prisma defines an index on Ticket.title, but the current SQL init script does not create an equivalent title index. If title search performance becomes critical, add a matching SQL index for parity.
