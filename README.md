# Task Manager App

A simple task manager with an Express.js backend (in-memory storage) and a React frontend.

## Backend Setup
1. cd backend
2. npm install
3. npm start (runs on port 4000)

For development with auto-restart: `npm run dev`

## Frontend Setup
1. cd frontend
2. npm install
3. npm start (runs on port 3000)

The backend must be running for the frontend to load tasks.

## API Documentation

Base URL: `http://localhost:4000/api`

| Method | Endpoint | Description | Success | Errors |
|--------|----------|-------------|---------|--------|
| GET | `/tasks` | Get all tasks | 200 | - |
| POST | `/tasks` | Create a new task | 201 | 400 |
| PUT | `/tasks/:id` | Update a task | 200 | 400, 404 |
| DELETE | `/tasks/:id` | Delete a task | 204 | 404 |
| PATCH | `/tasks/:id/toggle` | Toggle completion status | 200 | 404 |

### Task model
```json
{
  "id": 1,
  "title": "Buy milk",
  "description": "From the store",
  "completed": false,
  "createdAt": "2026-12-09T10:00:00.000Z",
  "priority": "low"
}
```

### POST /tasks - request body
```json
{ "title": "Buy milk", "description": "From the store", "priority": "low" }
```
- `title` - required, non-empty string
- `description` - string
- `priority` - one of `low`, `medium`, `high`

`id`, `completed` and `createdAt` are set by the server.

### PUT /tasks/:id - request body
Any subset of `title`, `description`, `priority`, `completed`. Only the fields that are sent are updated. `id` and `createdAt` cannot be changed.

### Errors
Errors are returned as JSON: `{ "error": "Task not found" }`

## Project Structure
```
backend/
  server.js              - app setup, middleware, listen
  routes/tasks.js        - all /api/tasks routes
  middleware/validateTask.js - input validation
frontend/src/
  components/            - TaskList, TaskItem, TaskForm
  services/api.js        - all HTTP requests to the backend
  styles/                - CSS
  App.jsx                - main component, holds the tasks state
```

## Status

### Completed
- Backend: all 5 endpoints, input validation, 400/404 status codes, CORS and JSON middleware
- Frontend: loading tasks from the API with loading and error states
- Frontend: adding tasks with a form (with title validation)
- Frontend: empty list message

### Not completed
- **Endless carousel** - not implemented. Tasks are currently shown as a simple list.
- **Delete and toggle in the UI** - the handlers and API calls are written, but the props are not fully connected between the components yet, so the buttons don't work.
- **Edit task** in the UI
- **Filter** (All / Completed / Pending)
- **Styling, priority colors and responsive design**

## Assumptions and Design Decisions
- **Vite instead of Create React App** - CRA is deprecated. Vite is configured to run on port 3000 with `npm start`, to match the setup instructions.
- **Data is stored in memory** - all tasks are lost when the server restarts.
- **PUT is a partial update** - only the fields sent are changed, so the client doesn't have to send the whole task.
- **Validation on both sides** - the form checks the title before sending, and the server validates every request.
- **Built in order of dependency** - backend first, then a working basic frontend, with the plan to turn the list into a carousel last.

## Time Spent
- Backend: 90 minutes
- Frontend: 130 minutes
- Project setup and structure: 20 minutes