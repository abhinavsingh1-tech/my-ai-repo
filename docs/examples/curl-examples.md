# cURL Examples

Base URL:

```bash
http://localhost:4000
```

## Health

```bash
curl -X GET "http://localhost:4000/health"
```

## Create Ticket

```bash
curl -X POST "http://localhost:4000/api/tickets" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Cannot login",
    "description": "User cannot access account after reset",
    "priority": "HIGH",
    "status": "OPEN",
    "assignedTo": 2,
    "createdBy": 1
  }'
```

## List Tickets

```bash
curl -X GET "http://localhost:4000/api/tickets"
```

## Search + Filter

```bash
curl -X GET "http://localhost:4000/api/tickets?keyword=login&status=OPEN"
```

## Get Ticket by Id

```bash
curl -X GET "http://localhost:4000/api/tickets/1"
```

## Update Ticket Status

```bash
curl -X PATCH "http://localhost:4000/api/tickets/1" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "IN_PROGRESS"
  }'
```

## Add Comment

```bash
curl -X POST "http://localhost:4000/api/tickets/1/comments" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Investigating this now.",
    "createdBy": 2
  }'
```

## List Comments for a Ticket

```bash
curl -X GET "http://localhost:4000/api/tickets/1/comments"
```

## Delete Ticket

```bash
curl -X DELETE "http://localhost:4000/api/tickets/1"
```
