# AskMyData AI — System Architecture

## 1. Architecture Overview

AskMyData AI follows a full-stack client-server architecture.

The application consists of three main layers:

1. Frontend — React
2. Backend — Node.js and Express.js
3. Database — MySQL

An AI integration layer will convert natural-language questions into SQL queries.

## 2. System Architecture Diagram

```text
          USER
            |
            v
     REACT FRONTEND
            |
            | HTTP / REST API
            v
     EXPRESS BACKEND
            |
            v
    REQUEST VALIDATION
            |
            v
       AI SERVICE
            |
            v
      SQL GENERATION
            |
            v
    SQL SAFETY VALIDATION
            |
            v
     QUERY EXECUTION
            |
            v
       MYSQL DATABASE
            |
            v
      QUERY RESULTS
            |
            v
    AI EXPLANATION SERVICE
            |
            v
      REACT FRONTEND
            |
            v
     TABLES AND CHARTS
```

## 3. Frontend Architecture

**Technology:** React, Vite and Tailwind CSS.

Responsibilities:
- Accept natural-language questions.
- Communicate with backend REST APIs.
- Display query results.
- Render tables, charts and graphs.
- Display AI explanations.
- Manage query history and application navigation.

Main source folders:

- `components/` — Reusable UI components.
- `pages/` — Application pages.
- `hooks/` — Custom React hooks.
- `services/` — API communication.
- `context/` — Shared application state.
- `utils/` — Helper functions.
- `styles/` — Application styling.

## 4. Backend Architecture

**Technology:** Node.js and Express.js.

Responsibilities:
- Receive frontend requests.
- Validate incoming questions.
- Communicate with the AI provider.
- Validate generated SQL.
- Execute approved queries.
- Return structured responses.
- Handle errors and API security.

Main backend folders:

- `config/` — Database configuration.
- `controllers/` — Request handling.
- `middleware/` — Security and request middleware.
- `routes/` — API endpoints.
- `services/` — Business logic.
- `utils/` — Helper functions.
- `validators/` — Input validation.

## 5. Database Architecture

**Database:** MySQL

Initial database: `askmydata_ai`

Tables:
- customers
- categories
- products
- orders
- order_items

A dedicated read-only database account is used for query execution.

## 6. AI Integration Architecture

The planned AI workflow:

1. Receive the user's natural-language question.
2. Provide the question and approved database schema context to the AI service.
3. Generate an SQL query.
4. Pass generated SQL to the SQL safety validator.
5. Reject unsafe or unauthorized queries.
6. Execute only validated queries.
7. Return results for explanation and visualization.

The AI provider integration is pending.

## 7. SQL Security Layer

The SQL safety layer is responsible for:
- Allowing SELECT queries only.
- Restricting access to approved tables.
- Rejecting multiple SQL statements.
- Blocking known dangerous SQL operations.
- Enforcing a maximum result limit.
- Handling database execution errors.

The SQL parser is used to inspect query structure before execution.

## 8. API Communication

The frontend communicates with the backend through REST APIs.

Development backend URL:

`http://localhost:5000`

Current endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Backend health check |
| GET | /api/db-test | Database connection test |
| POST | /api/query | Validate a question |
| POST | /api/query/execute | Execute validated SQL |

## 9. Error Handling

The backend returns structured JSON responses with appropriate HTTP status codes.

- 200 — Successful request.
- 400 — Invalid request or rejected SQL.
- 500 — Internal or database error.
- 504 — Query timeout.

## 10. Deployment Architecture

Planned deployment:

- Frontend: Vercel or equivalent hosting.
- Backend: Node.js-compatible hosting.
- Database: Hosted MySQL service.

Production deployment will require secure environment variables, database network restrictions, TLS, and additional security testing.

## 11. Current Architecture Status

**Completed:**
- React frontend foundation.
- Express backend foundation.
- MySQL connectivity.
- REST API foundation.
- SQL validation and execution foundation.

**Pending:**
- AI provider integration.
- Natural-language-to-SQL generation.
- AI explanations.
- Frontend dashboard integration.
- Production deployment.