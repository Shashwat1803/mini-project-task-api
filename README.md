# mini-project-task-api

## Overview
Small RESTful Task Management API using Node.js + Express and an in-memory array for storage.
Implements CRUD operations, validation, logging, filtering, sorting and pagination.

## Quick start
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
   Server will run on `http://localhost:3000` by default.

## Available scripts
- `npm start` - run the server
- `npm run dev` - run with nodemon (requires dev dependency)

## Endpoints
- `GET /api/tasks` - list tasks (query: `status`, `priority`, `tag`, `search`, `sortBy`, `sortOrder`, `page`, `limit`)
- `GET /api/tasks/:taskId` - get single task
- `POST /api/tasks` - create task
- `PUT /api/tasks/:taskId` - replace task
- `PATCH /api/tasks/:taskId` - update task partially
- `DELETE /api/tasks/:taskId` - delete task

## Validation rules
- `title`: required, max 100 chars
- `description`: optional, max 500 chars
- `status`: `pending`, `in-progress`, `completed`
- `priority`: `low`, `medium`, `high`
- `dueDate`: ISO 8601 date/time
- `tags`: array of strings

## Examples (curl)

Create a task:
```bash
curl -s -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New task from curl",
    "description": "Test task",
    "priority": "low",
    "status": "pending",
    "tags": ["curl","test"]
  }' | jq
```

Get tasks (filter by status and priority):
```bash
curl -s "http://localhost:3000/api/tasks?status=pending&priority=high" | jq
```

Get single task:
```bash
curl -s "http://localhost:3000/api/tasks/d3a8f5e2-0001-4b2e-9f1b-000000000001" | jq
```

Update (PATCH):
```bash
curl -s -X PATCH http://localhost:3000/api/tasks/d3a8f5e2-0001-4b2e-9f1b-000000000001 \
  -H "Content-Type: application/json" \
  -d '{ "status": "completed" }' | jq
```

Replace (PUT) - full body required:
```bash
curl -s -X PUT http://localhost:3000/api/tasks/d3a8f5e2-0001-4b2e-9f1b-000000000001 \
  -H "Content-Type: application/json" \
  -d '{ "title": "Replaced title", "description": "", "status":"pending", "priority":"medium", "tags": [] }' | jq
```

Delete a task:
```bash
curl -s -X DELETE http://localhost:3000/api/tasks/d3a8f5e2-0001-4b2e-9f1b-000000000001 -i
```

## Postman
There's a Postman collection included (`postman_collection.json`) with requests and basic tests for create/get/update/delete.

## Notes & next steps
- This is in-memory; data will reset on server restart.
- Consider adding persistence (file or DB), CI tests, and OpenAPI docs for production.
