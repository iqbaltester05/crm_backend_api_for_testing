# CRM Mock Backend

Production-grade mock CRM backend for API automation testing with Java + RestAssured + Cucumber + Maven.

## Quick Start

```bash
npm install
npm start
```

Server runs on http://localhost:3000

## Generate Seed Data

```bash
npm run seed
```

Generates:
- 500 Users
- 1,000 Customers
- 3,000 Contacts
- 2,000 Leads
- 5,000 Tasks
- 500 Products
- 2,000 Orders
- 2,000 Invoices
- 3,000 Payments
- 1,000 Tickets
- 50,000 Audit Logs
- And more...

## API Documentation

Swagger UI: http://localhost:3000/api-docs

## Authentication

Most endpoints require Bearer token authentication.

```bash
# Login
curl -X POST http://localhost:3000/api/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@example.com","password":"password123"}'

# Use returned accessToken in subsequent requests
curl http://localhost:3000/api/users \
  -H 'Authorization: Bearer <token>'
```

## Resources

### Core CRM
- Authentication: login, logout, refresh-token, me, change-password, forgot-password, reset-password
- Users: CRUD + pagination, filtering, search, sort
- Customers: CRUD + full-profile, contacts, addresses, orders, invoices, payments, tickets, timeline, history
- Contacts: CRUD
- Addresses: CRUD
- Leads: CRUD + assign, convert, merge, duplicate-check, timeline, history
- Opportunities: CRUD + stage history, probability, forecast
- Products: CRUD + categories, inventory, variants
- Quotes: CRUD + items, discount, tax, approval
- Orders: CRUD + items, shipping, billing, tracking
- Shipments: CRUD
- Invoices: CRUD + tax, GST, outstanding
- Payments: CRUD + modes (UPI, Card, Cash, Bank)

### Support
- Tickets: CRUD + escalate, priority, timeline, comments
- Tasks: CRUD + assign, reassign, close, comments
- Activities: CRUD (Call, Email, Meeting, Visit, WhatsApp)
- Notes: CRUD
- Meetings: CRUD + attendees, minutes
- Calendar: CRUD

### Administration
- Roles: CRUD
- Permissions: CRUD
- Departments: CRUD
- Teams: CRUD
- Users: CRUD
- Audit Logs: Read-only
- Login History: Read-only

### Additional
- Campaigns: CRUD
- Email Templates: CRUD
- Notifications: CRUD
- Comments: CRUD (nested)
- Attachments: Upload, Download, Delete
- Dashboard: Sales, Revenue, Customers, Leads, Conversion
- Bulk Operations

## Query Parameters

Supports: page, size, limit, offset, sort, order, status, search, department, role, city, country, assignedTo, ownerId, createdDate, modifiedDate, startDate, endDate, priority, stage, category, source, type

## Response Format

### Success
```json
{
  "data": { ... },
  "pagination": {
    "page": 1,
    "size": 20,
    "totalElements": 100,
    "totalPages": 5,
    "first": true,
    "last": false,
    "empty": false
  },
  "links": { "self": "...", "first": "...", "next": "...", "last": "..." },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Error
```json
{
  "timestamp": "2024-01-01T00:00:00.000Z",
  "status": 404,
  "error": "Not Found",
  "message": "Resource not found",
  "path": "/api/customers/123",
  "traceId": "uuid"
}
```

## Tech Stack

- Node.js + Express.js
- JWT Authentication
- In-memory/file persistence (JSON)
- Swagger/OpenAPI 3.0
- Multer for file uploads
- Faker.js for seed data
