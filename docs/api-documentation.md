# AskMyData AI — API Documentation
**Project:** AskMyData AI
**Base URL:** `http://localhost:5000`
**Backend:** Node.js + Express.js
**Database:** MySQL
---
## 1. Health Check
Checks whether the backend server is running.
**Endpoint:** `GET /api/health`
**Success Response — 200 OK**
```json
{
  "success": true,
  "status": "Healthy",
  "project": "AskMyData AI"
}
```
## 2. Database Connection Test
Checks whether the backend can connect to MySQL.
**Endpoint:** `GET /api/db-test`
**Success Response — 200 OK**
```json
{
  "success": true,
  "message": "MySQL database connected successfully!",
  "database": {
    "database_connected": 1
  }
}
```
**Failure Response — 500 Internal Server Error**
```json
{
  "success": false,
  "message": "Database connection failed"
}
```
## 3. Submit a Natural-Language Question
Receives and validates a user's question.
**Endpoint:** `POST /api/query`
**Content-Type:** `application/json`
**Request Body**
```json
{
  "question": "Show me total sales"
}
```
**Success Response — 200 OK**
```json
{
  "success": true,
  "message": "Question received successfully!",
  "question": "Show me total sales"
}
```
**Validation Rules**
- Question must be a string.
- Minimum length: 3 characters.
- Maximum length: 500 characters.
- Leading and trailing whitespace is trimmed.
## 4. Execute a SQL Query
Validates and executes an SQL SELECT query against the MySQL database.
**Endpoint:** `POST /api/query/execute`
**Content-Type:** `application/json`
**Request Body**
```json
{
  "sql": "SELECT COUNT(*) AS total_customers FROM customers"
}
```
**Success Response — 200 OK**
```json
{
  "success": true,
  "message": "Query executed successfully",
  "data": {
    "success": true,
    "rowCount": 1,
    "rows": [
      {
        "total_customers": 8
      }
    ]
  }
}
```
## 5. Error Responses
| HTTP Status | Meaning |
|---|---|
| 400 | Invalid request or rejected SQL query |
| 500 | Internal database or server error |
| 504 | Query timeout |
Example validation error:
```json
{
  "success": false,
  "message": "Only SELECT queries are allowed"
}
```
## 6. SQL Security Restrictions
The current SQL validation layer implements these restrictions:
- Only SELECT statements are allowed.
- Multiple SQL statements are rejected.
- Only approved database tables are accessible.
- Dangerous SQL operations and functions are blocked.
- JOIN, nested SELECT and CTE queries are supported by the current validator.
- Query results are limited to a maximum of 100 rows.
- Database access uses a dedicated MySQL read-only account.
**Important:** These controls are an initial security layer, not a guarantee against every SQL attack. Production deployment requires further security testing.
## 7. API Rate Limiting
The API currently uses Express Rate Limit.
- Time window: 15 minutes.
- Maximum requests: 100 per window.
- Exceeded requests receive a rate-limit error.
## 8. Available Endpoints Summary
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/api/health` | Server health |
| GET | `/api/db-test` | Database connection |
| POST | `/api/query` | Receive natural-language question |
| POST | `/api/query/execute` | Validate and execute SQL |
---
**Current Development Status:** Backend API and SQL execution foundation implemented. AI-powered natural-language-to-SQL integration is still pending.
