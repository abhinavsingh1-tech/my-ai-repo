# UI Flow

This document describes the frontend user experience implemented in the React app.

- Frontend entry: frontend/src/App.tsx
- API client: frontend/src/services/api.ts
- UI model types: frontend/src/types/ticket.ts

## Navigation Model

- Pattern: single-page application (SPA) with no route-based navigation.
- Screen structure: one page composed of independent functional panels.
- Navigation style: state-driven interaction within the same view.

Primary UI sections:

- Hero header (context and purpose)
- Create Ticket panel
- Search and Filter panel
- Tickets list panel
- Comments panel (contextual to selected ticket)
- Global feedback area (error banner + toast)

## Screen and Interaction Architecture

### 1. Initial Load Flow

User flow:

1. App mounts.
2. Debounced effect triggers ticket load after 250ms.
3. UI renders ticket list and status chips based on fetched data.

System behavior:

- API call: GET /api/tickets
- Loading state disables manual refresh button and shows "Refreshing..."
- On failure:
	- Error banner shown
	- Error toast shown

### 2. Create Ticket Flow

Entry point:

- Create Ticket form in left top panel.

Inputs:

- Title (required, max 120)
- Description (required, max 5000)
- Creator ID (required numeric, min 1)

User flow:

1. User fills ticket fields.
2. User clicks Create.
3. App sends create request.
4. On success:
	- Form fields reset (title, description)
	- Ticket list refreshes
	- Success toast: "Ticket created"
5. On failure:
	- Error banner set
	- Error toast displayed

System behavior:

- API call: POST /api/tickets
- Payload uses contract fields: title, description, createdBy

### 3. Search and Filter Flow

Entry point:

- Search and Filter panel.

Controls:

- Keyword input (free text)
- Status dropdown (ALL + enum statuses)
- Apply button

User flow:

1. User types keyword and/or changes status.
2. Debounced auto-fetch runs after 250ms.
3. User may additionally click Apply to force immediate refresh.
4. Tickets list and status chips update.

System behavior:

- API call: GET /api/tickets?keyword=...&status=...
- Query params are omitted when empty/ALL.

### 4. Ticket List and Selection Flow

Entry point:

- Tickets panel.

Displayed per ticket:

- ID and title
- Description
- Creator name
- Status dropdown

User flow:

1. User clicks a ticket row.
2. Selected styling is applied.
3. Comments for that ticket are fetched.
4. Comments panel switches from placeholder to ticket-specific view.

System behavior:

- API call on selection: GET /api/tickets/{ticketId}/comments
- Selection is tracked in local state (selectedTicket)

### 5. Ticket Status Transition Flow

Entry point:

- Status dropdown inside each ticket row.

User flow:

1. User changes status from dropdown.
2. App submits update request for the ticket.
3. App refreshes ticket list to synchronize latest data.
4. If updated ticket is selected, selected detail is refreshed from returned list.
5. Success toast shows status change (for example OPEN -> IN_PROGRESS).
6. On invalid transition or other failure:
	- Error banner shown
	- Error toast shown

System behavior:

- API call: PATCH /api/tickets/{ticketId} with { status }
- Backend enforces allowed transition matrix; UI relays backend error message.

Interaction detail:

- Dropdown click uses stopPropagation to avoid triggering ticket row selection unintentionally.

### 6. Comments Flow

Entry point:

- Comments panel (enabled only when a ticket is selected).

Inputs:

- Comment message (required, max 3000)
- Author ID (required numeric, min 1)

User flow:

1. User selects a ticket.
2. Existing comments load.
3. User writes a comment and submits.
4. On success:
	- Comment field resets
	- Comment list refreshes
	- Success toast: "Comment added"
5. On failure:
	- Error banner shown
	- Error toast shown

System behavior:

- API call to load: GET /api/tickets/{ticketId}/comments
- API call to create: POST /api/tickets/{ticketId}/comments
- Payload uses contract fields: message, createdBy

## Cross-Panel State Synchronization

Key state variables:

- tickets: source for ticket list and status chips
- selectedTicket: drives comments context
- comments: list bound to selected ticket
- keyword, statusFilter: drive ticket query
- loading: controls refresh button state
- errorMessage: persistent inline error feedback
- toast: short-lived success/error/info feedback

Synchronization rules:

- Ticket refresh attempts to preserve selected ticket by id.
- Selecting a different ticket clears draft comment text before loading that ticket's comments.
- Ticket stats are derived from currently loaded ticket collection.

## Feedback and Messaging Flow

Inline feedback:

- Error banner shows latest blocking/non-blocking request error.

Transient feedback:

- Toast appears for success and error events.
- Toast auto-dismisses after 2800ms.
- New toast replaces current toast state.

## Navigation Between "Screens" (Conceptual)

Although there is no route navigation, the user experiences conceptual screen transitions:

1. Overview state:
	- Ticket list visible
	- Comments panel shows placeholder

2. Ticket detail context state:
	- A ticket is selected
	- Comments panel becomes active for that ticket

3. Mutation states:
	- Creating ticket
	- Updating status
	- Creating comment
	- Each mutation returns to the same single page with refreshed data and feedback

## API Interaction Map

- List tickets: getTickets -> GET /api/tickets
- Create ticket: createTicket -> POST /api/tickets
- Update status: updateTicketStatus -> PATCH /api/tickets/{ticketId}
- List comments: getTicketComments -> GET /api/tickets/{ticketId}/comments
- Create comment: createTicketComment -> POST /api/tickets/{ticketId}/comments

## UX Notes and Design Rationale

- Single-page workflow minimizes context switching for support operations.
- Ticket selection acts as the primary context pivot for comments.
- Debounced filtering balances responsiveness and request volume.
- Explicit success/error toasts improve action visibility, especially for status transitions.
- Error banner remains available for persistent diagnostic visibility beyond toast lifetime.
