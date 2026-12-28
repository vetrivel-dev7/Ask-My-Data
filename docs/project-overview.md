# AskMyData AI — Project Overview

## 1. Introduction

AskMyData AI is a full-stack AI application designed to help business owners and developers interact with MySQL databases using natural language.

Instead of manually writing SQL queries, users can ask questions in simple English and receive meaningful data results.

**Tagline:** Just Ask. Your Data Answers.

## 2. Problem Statement

Many business owners need database insights but lack SQL knowledge.

Developers and analysts often spend time writing repetitive SQL queries to retrieve business information.

AskMyData AI aims to simplify database interaction through a natural-language interface.

## 3. Project Objectives

- Convert natural-language questions into SQL queries using AI.
- Validate generated SQL before execution.
- Provide read-only database access.
- Display query results in understandable tables.
- Visualize data through charts and graphs.
- Generate AI-powered explanations and suggestions.

## 4. Target Users

- Small and medium business owners.
- Developers.
- Data analysts.
- Users with limited SQL knowledge.

## 5. Technology Stack

### Frontend
- React
- Vite
- Tailwind CSS
- React Router
- Three.js
- React Three Fiber
- Framer Motion
- GSAP
- Recharts
- Lucide React
- Axios

### Backend
- Node.js
- Express.js
- MySQL2
- Zod
- Helmet
- Express Rate Limit
- Node SQL Parser

### Database
- MySQL

## 6. Core Features

### Planned Features
- Natural-language database querying.
- AI-powered SQL generation.
- SQL security validation.
- Read-only query execution.
- Interactive data tables.
- Charts and visualizations.
- AI explanations and suggestions.
- Query history.

### Implemented Foundation
- React frontend setup.
- Express backend setup.
- MySQL database connection.
- Sample business database.
- SQL SELECT validation.
- Approved table restrictions.
- SQL execution API.
- Initial security testing.

## 7. Database Structure

The initial sample database contains five tables:

| Table | Purpose |
|---|---|
| customers | Customer information |
| categories | Product categories |
| products | Product information |
| orders | Customer orders |
| order_items | Individual order details |

## 8. Security Approach

- Dedicated read-only MySQL account.
- SELECT-only SQL validation.
- Approved table restrictions.
- Multiple-statement rejection.
- Dangerous SQL operation checks.
- Maximum result row limit.
- API rate limiting.
- Environment-based configuration.

Additional security testing is required before production deployment.

## 9. Project Architecture

The planned application workflow:

1. User enters a natural-language question.
2. AI interprets the question.
3. AI generates an SQL query.
4. Backend validates the generated SQL.
5. Validated SQL executes against MySQL.
6. Results return to the frontend.
7. Frontend displays tables and charts.
8. AI provides explanations and suggestions.

## 10. Development Status

**Current Phase:** Backend Foundation Completed.

**Next Phase:** AI Integration and Natural-Language-to-SQL.

AskMyData AI is an actively developing project. Not all planned features are implemented yet.