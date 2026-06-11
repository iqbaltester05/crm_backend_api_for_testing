# CRM Mock Backend — Complete API Guide

A step-by-step walkthrough of every API endpoint in sequential order, with explanations and examples.

---

## Table of Contents

1. [Getting Started](#1-getting-started)
2. [Authentication APIs](#2-authentication-apis)
3. [Dashboard](#3-dashboard)
4. [User Management](#4-user-management)
5. [Roles & Permissions](#5-roles--permissions)
6. [Departments & Teams](#6-departments--teams)
7. [Customer Management](#7-customer-management)
8. [Contacts](#8-contacts)
9. [Addresses](#9-addresses)
10. [Leads (Sales Pipeline)](#10-leads-sales-pipeline)
11. [Opportunities](#11-opportunities)
12. [Products](#12-products)
13. [Quotes](#13-quotes)
14. [Orders](#14-orders)
15. [Shipments](#15-shipments)
16. [Invoices](#16-invoices)
17. [Payments](#17-payments)
18. [Tasks](#18-tasks)
19. [Meetings](#19-meetings)
20. [Calendar Events](#20-calendar-events)
21. [Support Tickets](#21-support-tickets)
22. [Activities](#22-activities)
23. [Notes](#23-notes)
24. [Campaigns](#24-campaigns)
25. [Email Templates](#25-email-templates)
26. [Notifications](#26-notifications)
27. [Comments](#27-comments)
28. [Attachments (File Upload)](#28-attachments-file-upload)
29. [Audit Logs](#29-audit-logs)
30. [Login History](#30-login-history)
31. [Bulk Operations](#31-bulk-operations)
32. [Testing Workflow](#32-testing-workflow)

---

## 1. Getting Started

```bash
cd crm-backend
npm install        # Install dependencies
npm run seed       # Generate 92,000+ realistic records
npm start          # Start server on http://localhost:3000
```

**Default login credentials** (every user has this password):
```
email:    myrtle.streich9@yahoo.com    (or any other seeded user)
password: password123
```

**Base URL for all APIs:**
```
http://localhost:3000/api
```

---

## 2. Authentication APIs

All secured endpoints require a Bearer token in the `Authorization` header.

### 2.1 POST /api/login

Authenticate with email or username + password. Returns JWT access token and refresh token.

**Request:**
```json
{
  "email": "myrtle.streich9@yahoo.com",
  "password": "password123"
}
```
*Alternatively use `"username"` instead of `"email"`.*

**Response:**
```json
{
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "8216ac94-a4da-4ef3-a335-97705020e95b",
    "expiresIn": 3600,
    "tokenType": "Bearer",
    "user": {
      "id": "87442566-...",
      "username": "myrtle.streich1",
      "email": "myrtle.streich9@yahoo.com",
      "firstName": "Myrtle",
      "lastName": "Streich",
      "role": "ADMIN",
      "department": "Sales"
    }
  }
}
```

**Error cases:**
| Status | When |
|--------|------|
| 400 | Missing email/username or password |
| 401 | Invalid credentials |
| 403 | Account is SUSPENDED or LOCKED |

### 2.2 POST /api/logout

Invalidates the refresh token.

**Request:**
```json
{ "refreshToken": "8216ac94-..." }
```

### 2.3 POST /api/refresh-token

Get a new access token using a valid refresh token.

**Request:**
```json
{ "refreshToken": "8216ac94-..." }
```

### 2.4 GET /api/me

Get the currently authenticated user's profile.

**Headers:** `Authorization: Bearer <accessToken>`

### 2.5 POST /api/change-password

Change password for authenticated user.

**Request:**
```json
{
  "currentPassword": "password123",
  "newPassword": "newpass456"
}
```

### 2.6 POST /api/forgot-password

Request a password reset token.

**Request:**
```json
{ "email": "myrtle.streich9@yahoo.com" }
```

**Note:** In this mock, it always returns success (whether or not the email exists).

### 2.7 POST /api/reset-password

Reset password using a token.

**Request:**
```json
{
  "token": "jwt-token-from-forgot-password",
  "newPassword": "newpass456"
}
```

---

## 3. Dashboard

### 3.1 GET /api/dashboard

Returns sales summary, top performers, revenue breakdown, and recent activity.

**Response fields:**
| Field | Description |
|-------|-------------|
| summary.totalRevenue | Sum of all paid invoices |
| summary.totalCustomers | Total customer count |
| summary.totalLeads | Total lead count |
| summary.conversionRate | Won leads / total leads % |
| summary.openTickets | Tickets not yet resolved |
| summary.pendingTasks | Tasks not done/cancelled |
| topSales | Top 10 salespeople by revenue |
| topProducts | Top 10 products by quantity sold |
| monthlyRevenue | Revenue per month (current year) |
| quarterlyRevenue | Revenue per quarter (current year) |
| yearlyRevenue | Revenue per year (last 5 years) |
| recentActivities | Last 10 logged activities |
| recentOrders | Last 5 orders placed |

---

## 4. User Management

### 4.1 GET /api/users

List all users with pagination, filtering, and sorting.

**Query parameters:**

| Param | Example | Description |
|-------|---------|-------------|
| page | `1` | Page number (default: 1) |
| size | `20` | Items per page (default: 20, max: 100) |
| sort | `firstName` | Field to sort by |
| order | `asc` or `desc` | Sort direction |
| search | `myrtle` | Search across name, email, username |
| status | `ACTIVE` | Filter by status |
| role | `ADMIN` | Filter by role |
| department | `Sales` | Filter by department |

**Examples:**
```
GET /api/users?page=2&size=20
GET /api/users?status=ACTIVE
GET /api/users?department=QA&role=SALES_REP
GET /api/users?sort=name&order=asc
GET /api/users?search=myrtle
GET /api/users?page=1&size=20&status=ACTIVE&sort=firstName&search=john
```

**Response:**
```json
{
  "data": [ { "id": "...", "username": "...", ... } ],
  "pagination": {
    "page": 1,
    "size": 20,
    "totalElements": 500,
    "totalPages": 25,
    "sort": "firstName",
    "order": "asc",
    "first": true,
    "last": false,
    "empty": false
  },
  "links": {
    "self": "?page=1&size=20&sort=firstName&order=asc",
    "first": "?page=1&size=20&sort=firstName&order=asc",
    "next": "?page=2&size=20&sort=firstName&order=asc",
    "last": "?page=25&size=20&sort=firstName&order=asc"
  }
}
```

### 4.2 POST /api/users

Create a new user.

```json
{
  "username": "jdoe",
  "email": "jdoe@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "role": "SALES_REP",
  "department": "Sales",
  "phone": "+1234567890"
}
```

### 4.3 GET /api/users/{id}

Get a single user by ID.

### 4.4 PUT /api/users/{id}

Full update of a user.

### 4.5 PATCH /api/users/{id}

Partial update — only send the fields to change.

### 4.6 DELETE /api/users/{id}

Delete a user.

---

## 5. Roles & Permissions

### Roles

```
GET    /api/roles          — List all roles (paginated)
POST   /api/roles          — Create role
GET    /api/roles/{id}     — Get role by ID
PUT    /api/roles/{id}     — Update role
DELETE /api/roles/{id}     — Delete role
```

**Create role example:**
```json
{
  "name": "SUPER_ADMIN",
  "description": "Complete system access",
  "permissions": ["ALL"]
}
```

**Seeded roles:** ADMIN, MANAGER, SALES_REP, SUPPORT, VIEWER

### Permissions

```
GET    /api/permissions          — List all permissions
POST   /api/permissions          — Create permission
GET    /api/permissions/{id}     — Get permission
PUT    /api/permissions/{id}     — Update permission
DELETE /api/permissions/{id}     — Delete permission
```

**Seeded permissions:** READ, WRITE, DELETE, MANAGE_USERS, CONVERT_LEADS, MANAGE_TICKETS, MANAGE_ROLES, VIEW_REPORTS, MANAGE_BILLING

---

## 6. Departments & Teams

### Departments

```
GET    /api/departments          — List departments
POST   /api/departments          — Create department
GET    /api/departments/{id}     — Get department
PUT    /api/departments/{id}     — Update department
DELETE /api/departments/{id}     — Delete department
```

**Seeded:** Sales, Marketing, Support, Engineering, HR, Finance, Operations

### Teams

```
GET    /api/teams          — List teams
POST   /api/teams          — Create team
GET    /api/teams/{id}     — Get team
PUT    /api/teams/{id}     — Update team
DELETE /api/teams/{id}     — Delete team
```

---

## 7. Customer Management

The most feature-rich resource. Customers have nested relationships to contacts, addresses, orders, invoices, payments, and tickets.

### 7.1 GET /api/customers

List customers with filtering.

**Query parameters:**
```
page, size, sort, order, search, status, industry, source, city, country
```

### 7.2 POST /api/customers

```json
{
  "name": "Acme Corporation",
  "email": "contact@acme.com",
  "phone": "+1234567890",
  "company": "Acme Corp",
  "industry": "Technology",
  "status": "ACTIVE",
  "source": "WEBSITE"
}
```

### 7.3 GET /api/customers/{id}

### 7.4 PUT /api/customers/{id}

### 7.5 DELETE /api/customers/{id}

### 7.6 Nested Resource Endpoints

Each customer has these sub-resources accessible by `customerId`:

| Endpoint | Description |
|----------|-------------|
| `GET /api/customers/{id}/contacts` | All contacts for this customer |
| `GET /api/customers/{id}/addresses` | All addresses for this customer |
| `GET /api/customers/{id}/notes` | All notes attached to this customer |
| `GET /api/customers/{id}/activities` | All activities logged for this customer |
| `GET /api/customers/{id}/orders` | All orders placed by this customer |
| `GET /api/customers/{id}/invoices` | All invoices for this customer |
| `GET /api/customers/{id}/payments` | All payments from this customer |
| `GET /api/customers/{id}/tickets` | All support tickets from this customer |
| `GET /api/customers/{id}/documents` | Documents endpoint |
| `GET /api/customers/{id}/timeline` | Chronological feed of all activity |
| `GET /api/customers/{id}/history` | Audit trail for this customer |

### 7.7 GET /api/customers/{id}/full-profile

The single most important endpoint for automation testing. Returns the customer with ALL nested data in one response:

```json
{
  "data": {
    "customer": { ... },
    "contacts": [ ... ],
    "addresses": [ ... ],
    "notes": [ ... ],
    "activities": [ ... ],
    "orders": [ ... ],
    "invoices": [ ... ],
    "payments": [ ... ],
    "tickets": [ ... ]
  }
}
```

This response contains deeply nested objects — perfect for practicing JSON path assertions in RestAssured.

---

## 8. Contacts

```
GET    /api/contacts          — List contacts (searchable by firstName, lastName, email)
POST   /api/contacts          — Create contact
GET    /api/contacts/{id}     — Get contact
PUT    /api/contacts/{id}     — Update contact
DELETE /api/contacts/{id}     — Delete contact
```

**Create contact:**
```json
{
  "customerId": "CUSTOMER_ID",
  "firstName": "Alice",
  "lastName": "Johnson",
  "email": "alice@acme.com",
  "phone": "+1234567890",
  "jobTitle": "CTO",
  "isPrimary": true,
  "isDecisionMaker": true
}
```

---

## 9. Addresses

```
GET    /api/addresses          — List addresses
POST   /api/addresses          — Create address
GET    /api/addresses/{id}     — Get address
DELETE /api/addresses/{id}     — Delete address
```

**Create address:**
```json
{
  "customerId": "CUSTOMER_ID",
  "type": "BILLING",
  "addressLine1": "123 Main St",
  "city": "San Francisco",
  "state": "CA",
  "zipCode": "94105",
  "country": "USA",
  "isDefault": true
}
```

`type` values: `BILLING`, `SHIPPING`, `OTHER`

---

## 10. Leads (Sales Pipeline)

Leads represent potential sales opportunities. They can be assigned, converted to customers, merged, and checked for duplicates.

### 10.1 GET /api/leads

**Query parameters:**
```
page, size, sort, order, search, status, source, owner, score
```

**Status values:** NEW, CONTACTED, QUALIFIED, PROPOSAL, NEGOTIATION, WON, LOST, DISQUALIFIED

**Source values:** WEBSITE, REFERRAL, CAMPAIGN, SOCIAL_MEDIA, COLD_CALL, EVENT, PARTNER, OTHER

### 10.2 POST /api/leads

```json
{
  "firstName": "Bob",
  "lastName": "Smith",
  "email": "bob@example.com",
  "phone": "+1234567890",
  "company": "Startup Inc",
  "source": "WEBSITE",
  "status": "NEW",
  "expectedRevenue": 50000,
  "score": 75
}
```

### 10.3 POST /api/leads/{id}/assign

Assign a lead to a sales person.

```json
{ "ownerId": "USER_ID" }
```

### 10.4 POST /api/leads/{id}/convert

Convert a lead into a customer. This:
1. Creates a new Customer record from the lead's data
2. Sets the lead's status to `WON`
3. Links the lead to the new customer

**No request body needed.** If the lead is already WON, LOST, or DISQUALIFIED, the conversion is rejected.

### 10.5 POST /api/leads/{id}/merge

Merge two leads. The source lead's data overwrites the target, and the source is deleted.

```json
{ "targetLeadId": "TARGET_LEAD_ID" }
```

### 10.6 GET /api/leads/{id}/duplicate-check

Checks if any other leads share the same email or phone.

### 10.7 GET /api/leads/{id}/timeline

Chronological feed of all activities and notes related to this lead.

### 10.8 GET /api/leads/{id}/history

Audit log entries specifically for this lead.

---

## 11. Opportunities

Opportunities track deals through pipeline stages: Lead → Qualified → Proposal → Negotiation → Won → Lost

```
GET    /api/opportunities          — List (filter by stage)
POST   /api/opportunities          — Create
GET    /api/opportunities/{id}     — Get
PUT    /api/opportunities/{id}     — Update
DELETE /api/opportunities/{id}     — Delete
```

**Create opportunity:**
```json
{
  "name": "Acme Corp - Cloud Deal",
  "customerId": "CUSTOMER_ID",
  "stage": "Qualified",
  "amount": 150000,
  "probability": 30,
  "expectedCloseDate": "2025-06-30T00:00:00.000Z",
  "competitor": "Competitor Inc",
  "products": [
    { "productId": "PROD_ID", "name": "Cloud License", "quantity": 50, "price": 3000 }
  ]
}
```

Each opportunity includes `stageHistory` — an array of stage transitions with timestamps and user IDs.

---

## 12. Products

```
GET    /api/products          — List (filter by category, search by name/sku)
POST   /api/products          — Create
GET    /api/products/{id}     — Get
PUT    /api/products/{id}     — Update
DELETE /api/products/{id}     — Delete
```

**Create product:**
```json
{
  "name": "Enterprise License",
  "sku": "ENT-LIC-001",
  "category": "Software",
  "price": 9999.99,
  "costPrice": 5000,
  "stock": 100,
  "taxRate": 18,
  "description": "Full enterprise license"
}
```

Products support `variants` (size/color combinations) and `images` arrays.

---

## 13. Quotes

```
GET    /api/quotes          — List
POST   /api/quotes          — Create
GET    /api/quotes/{id}     — Get
PUT    /api/quotes/{id}     — Update
DELETE /api/quotes/{id}     — Delete
```

**Create quote with items:**
```json
{
  "customerId": "CUSTOMER_ID",
  "items": [
    {
      "productId": "PROD_ID",
      "productName": "Consulting Service",
      "quantity": 10,
      "unitPrice": 100,
      "discount": 50,
      "tax": 180,
      "total": 1130
    }
  ],
  "status": "DRAFT",
  "validUntil": "2025-06-30T00:00:00.000Z"
}
```

**Status values:** DRAFT, SENT, APPROVED, REJECTED, EXPIRED

---

## 14. Orders

Orders track purchases with line items, shipping, billing, and payment status.

```
GET    /api/orders          — List (filter by status, search)
POST   /api/orders          — Create
GET    /api/orders/{id}     — Get
PUT    /api/orders/{id}     — Update
DELETE /api/orders/{id}     — Delete
```

**Create order with items:**
```json
{
  "customerId": "CUSTOMER_ID",
  "items": [
    {
      "productId": "PROD_ID",
      "productName": "Product A",
      "sku": "SKU001",
      "quantity": 2,
      "unitPrice": 100,
      "discount": 10,
      "tax": 34.2,
      "totalPrice": 124.2
    }
  ],
  "subtotal": 200,
  "discount": 10,
  "tax": 34.2,
  "shippingCost": 15,
  "total": 239.2,
  "paymentMethod": "Credit Card"
}
```

---

## 15. Shipments

```
GET    /api/shipments          — List
POST   /api/shipments          — Create
GET    /api/shipments/{id}     — Get
PUT    /api/shipments/{id}     — Update
DELETE /api/shipments/{id}     — Delete
```

**Create shipment:**
```json
{
  "orderId": "ORDER_ID",
  "carrier": "FedEx",
  "trackingNumber": "FX1234567890",
  "status": "PENDING"
}
```

---

## 16. Invoices

Invoices support tax breakdown (GST, CGST, SGST, IGST) and payment tracking.

```
GET    /api/invoices          — List (filter by status)
POST   /api/invoices          — Create
GET    /api/invoices/{id}     — Get
PUT    /api/invoices/{id}     — Update
DELETE /api/invoices/{id}     — Delete
```

**Create invoice:**
```json
{
  "customerId": "CUSTOMER_ID",
  "orderId": "ORDER_ID",
  "items": [
    { "description": "Service Fee", "quantity": 1, "unitPrice": 5000, "discount": 0, "tax": 900, "total": 5900 }
  ],
  "subtotal": 5000,
  "tax": 900,
  "gst": 450,
  "cgst": 225,
  "sgst": 225,
  "total": 5900,
  "issueDate": "2024-06-01",
  "dueDate": "2024-07-01"
}
```

**Status values:** DRAFT, SENT, PAID, PARTIALLY_PAID, OVERDUE, CANCELLED, REFUNDED, WRITTEN_OFF

---

## 17. Payments

Supports multiple modes: UPI, CARD, CASH, BANK_TRANSFER, CHEQUE, CRYPTO

```
GET    /api/payments          — List (filter by mode, status)
POST   /api/payments          — Record payment
GET    /api/payments/{id}     — Get payment details
```

**Record payment:**
```json
{
  "customerId": "CUSTOMER_ID",
  "invoiceId": "INVOICE_ID",
  "amount": 5900,
  "mode": "UPI",
  "status": "SUCCESS",
  "transactionId": "TXN1234567890",
  "upiId": "merchant@upi"
}
```

---

## 18. Tasks

Full task management with assignment, priority, recurrence, and comments.

```
GET    /api/tasks                — List (filter by status, priority, assignee)
POST   /api/tasks                — Create
GET    /api/tasks/{id}           — Get
PUT    /api/tasks/{id}           — Update
DELETE /api/tasks/{id}           — Delete
POST   /api/tasks/{id}/assign    — Assign to user
POST   /api/tasks/{id}/close     — Mark as DONE
GET    /api/tasks/{id}/comments  — Get task comments
```

**Create task:**
```json
{
  "title": "Follow up with Acme Corp",
  "description": "Call client for quarterly review",
  "priority": "HIGH",
  "status": "TODO",
  "dueDate": "2025-07-01T00:00:00.000Z",
  "category": "Call",
  "recurrence": "WEEKLY"
}
```

---

## 19. Meetings

```
GET    /api/meetings          — List
POST   /api/meetings          — Schedule
GET    /api/meetings/{id}     — Get
PUT    /api/meetings/{id}     — Update
DELETE /api/meetings/{id}     — Cancel
```

**Schedule meeting:**
```json
{
  "title": "Q3 Review with Client",
  "description": "Quarterly business review",
  "type": "CLIENT",
  "startTime": "2025-07-15T10:00:00.000Z",
  "endTime": "2025-07-15T11:00:00.000Z",
  "attendees": [
    { "userId": "USER_ID", "name": "John Doe", "email": "john@example.com", "status": "PENDING" }
  ],
  "location": "Conference Room A"
}
```

---

## 20. Calendar Events

```
GET    /api/calendarEvents          — List
POST   /api/calendarEvents          — Create
GET    /api/calendarEvents/{id}     — Get
PUT    /api/calendarEvents/{id}     — Update
DELETE /api/calendarEvents/{id}     — Delete
```

---

## 21. Support Tickets

Full ticket lifecycle: create, assign, escalate, add comments, track timeline.

```
GET    /api/tickets                — List (filter by status, priority, category)
POST   /api/tickets                — Create
GET    /api/tickets/{id}           — Get
PUT    /api/tickets/{id}           — Update
DELETE /api/tickets/{id}           — Delete
POST   /api/tickets/{id}/escalate  — Escalate (increases escalation level)
GET    /api/tickets/{id}/comments  — Get comments
GET    /api/tickets/{id}/timeline  — Get timeline
```

**Create ticket:**
```json
{
  "subject": "Unable to login to dashboard",
  "description": "User gets 500 error on login",
  "priority": "HIGH",
  "category": "TECHNICAL",
  "source": "EMAIL"
}
```

**Escalation:** Increments `escalationLevel`, sets status to `ESCALATED`, priority to `CRITICAL`.

---

## 22. Activities

Activity types: CALL, EMAIL, MEETING, VISIT, WHATSAPP

```
GET    /api/activities          — List (filter by type)
POST   /api/activities          — Create
GET    /api/activities/{id}     — Get
PUT    /api/activities/{id}     — Update
DELETE /api/activities/{id}     — Delete
```

**Create activity:**
```json
{
  "type": "CALL",
  "subject": "Discovery call with prospect",
  "customerId": "CUSTOMER_ID",
  "description": "Discussed requirements and budget",
  "status": "COMPLETED",
  "outcome": "Follow-up Required",
  "duration": 45
}
```

---

## 23. Notes

```
GET    /api/notes          — List
POST   /api/notes          — Create
GET    /api/notes/{id}     — Get
PUT    /api/notes/{id}     — Update
DELETE /api/notes/{id}     — Delete
```

**Create note:**
```json
{
  "customerId": "CUSTOMER_ID",
  "title": "Meeting Notes",
  "content": "Client requested proposal for Q3",
  "type": "GENERAL"
}
```

---

## 24. Campaigns

```
GET    /api/campaigns          — List (filter by status)
POST   /api/campaigns          — Create
GET    /api/campaigns/{id}     — Get
PUT    /api/campaigns/{id}     — Update
DELETE /api/campaigns/{id}     — Delete
```

---

## 25. Email Templates

```
GET    /api/emailTemplates          — List
POST   /api/emailTemplates          — Create
GET    /api/emailTemplates/{id}     — Get
PUT    /api/emailTemplates/{id}     — Update
DELETE /api/emailTemplates/{id}     — Delete
```

---

## 26. Notifications

```
GET    /api/notifications          — List (filter by read/unread)
POST   /api/notifications          — Create
GET    /api/notifications/{id}     — Get
PUT    /api/notifications/{id}     — Update
DELETE /api/notifications/{id}     — Delete
```

---

## 27. Comments

Comments are nested under parent resources (tickets, tasks, etc.).

```
GET    /api/comments          — List all comments
POST   /api/comments          — Create comment
GET    /api/comments/{id}     — Get
PUT    /api/comments/{id}     — Update
DELETE /api/comments/{id}     — Delete
```

**Create comment on a ticket/task:**
```json
{
  "parentId": "TICKET_OR_TASK_ID",
  "parentType": "ticket",
  "content": "This issue has been resolved. Please verify."
}
```

---

## 28. Attachments (File Upload)

### 28.1 POST /api/attachments/upload

Upload a single file (max 10MB). Multipart form-data with field name `file`.

### 28.2 POST /api/attachments/upload-multiple

Upload multiple files (up to 10). Multipart form-data with field name `files`.

### 28.3 GET /api/attachments/{id}/download

Download a previously uploaded file.

### 28.4 DELETE /api/attachments/{id}

Delete an attachment (removes file from disk too).

---

## 29. Audit Logs

Read-only. Tracks every CREATE, UPDATE, DELETE, LOGIN, LOGOUT, ASSIGN, APPROVE, CONVERT, MERGE action.

```
GET /api/audit-logs?page=1&size=20&action=CREATE&resourceType=Customer&startDate=2024-01-01&endDate=2024-12-31
```

**Query parameters:**
| Param | Description |
|-------|-------------|
| action | Filter by action type |
| resourceType | Filter by resource (User, Customer, Lead, etc.) |
| performedBy | Filter by user ID |
| startDate | Filter logs after this date |
| endDate | Filter logs before this date |

---

## 30. Login History

Read-only. Tracks every login attempt with device/location info.

```
GET /api/login-history?page=1&size=20&userId=USER_ID&status=SUCCESS
```

---

## 31. Bulk Operations

Perform the same operation on multiple resources at once.

```
POST /api/bulk/{resource}
```

**Bulk delete customers:**
```json
{
  "ids": ["id1", "id2", "id3"],
  "action": "delete"
}
```

**Bulk update tasks:**
```json
{
  "ids": ["id1", "id2"],
  "action": "update",
  "data": { "status": "ACTIVE", "priority": "HIGH" }
}
```

**Response:**
```json
{
  "data": {
    "success": [{"id": "id1", "action": "deleted"}],
    "failed": [{"id": "id2", "reason": "Not found"}]
  },
  "totalRequested": 2,
  "successCount": 1,
  "failedCount": 1
}
```

---

## 32. Testing Workflow

### Recommended API Automation Flow (RestAssured + Cucumber)

```
Step 1: Authentication
   POST /api/login → extract accessToken

Step 2: Dashboard Validation
   GET /api/dashboard → verify summary fields exist

Step 3: CRUD Operations
   POST /api/customers → extract customerId
   GET  /api/customers/{id} → verify customer
   PUT  /api/customers/{id} → update, verify changes
   GET  /api/customers → verify pagination

Step 4: Nested Resources
   GET /api/customers/{id}/full-profile → validate deeply nested JSON

Step 5: Business Workflows
   POST /api/leads → create lead
   POST /api/leads/{id}/convert → convert to customer
   GET  /api/customers → verify new customer exists

Step 6: Filtering & Pagination
   GET /api/users?page=2&size=10&sort=name&status=ACTIVE
   GET /api/leads?search=john&source=WEBSITE

Step 7: Error Handling
   GET  /api/nonexistent → expect 404
   POST /api/login with wrong password → expect 401
   GET  /api/users/999 → expect 404

Step 8: Bulk Operations
   POST /api/bulk/tasks → bulk update/delete
```

### Postman Usage

1. Import `postman_collection.json` into Postman
2. Start with **Authentication > Login** — sets the token automatically
3. All subsequent requests will use the Bearer token
4. Explore endpoints by resource folder

### Swagger UI

Open http://localhost:3000/api-docs in a browser to explore all 200+ endpoints interactively.

---

## Standard Response Formats

### Success with data:
```json
{
  "data": { ... },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Paginated list:
```json
{
  "data": [ ... ],
  "pagination": { "page": 1, "size": 20, "totalElements": 500, "totalPages": 25 },
  "links": { "self": "...", "first": "...", "next": "...", "last": "..." }
}
```

### Error:
```json
{
  "timestamp": "2024-01-01T00:00:00.000Z",
  "status": 404,
  "error": "Not Found",
  "message": "Resource not found",
  "path": "/api/customers/123",
  "traceId": "a1b2c3d4-..."
}
```

### Error status codes:
| Code | Meaning |
|------|---------|
| 400 | Bad request (missing required fields) |
| 401 | Unauthorized (missing/invalid token) |
| 403 | Forbidden (insufficient role) |
| 404 | Resource not found |
| 409 | Conflict |
| 422 | Validation error |
| 500 | Internal server error |

---

## Quick Reference — All Endpoints

```
POST   /api/login
POST   /api/logout
POST   /api/refresh-token
GET    /api/me
POST   /api/change-password
POST   /api/forgot-password
POST   /api/reset-password
GET    /api/dashboard
GET    /api/health

GET    /api/users           POST   /api/users
GET    /api/users/{id}      PUT    /api/users/{id}
                             PATCH  /api/users/{id}
                             DELETE /api/users/{id}

GET    /api/roles           POST   /api/roles
GET    /api/roles/{id}      PUT    /api/roles/{id}
                             DELETE /api/roles/{id}

GET    /api/permissions     POST   /api/permissions
GET    /api/permissions/{id} PUT    /api/permissions/{id}
                             DELETE /api/permissions/{id}

GET    /api/departments     POST   /api/departments
GET    /api/departments/{id} PUT    /api/departments/{id}
                             DELETE /api/departments/{id}

GET    /api/teams            POST   /api/teams
GET    /api/teams/{id}       PUT    /api/teams/{id}
                              DELETE /api/teams/{id}

GET    /api/customers       POST   /api/customers
GET    /api/customers/{id}  PUT    /api/customers/{id}
                              DELETE /api/customers/{id}
GET    /api/customers/{id}/full-profile
GET    /api/customers/{id}/contacts
GET    /api/customers/{id}/addresses
GET    /api/customers/{id}/notes
GET    /api/customers/{id}/activities
GET    /api/customers/{id}/orders
GET    /api/customers/{id}/invoices
GET    /api/customers/{id}/payments
GET    /api/customers/{id}/tickets
GET    /api/customers/{id}/timeline
GET    /api/customers/{id}/history

GET    /api/contacts        POST   /api/contacts
GET    /api/contacts/{id}   PUT    /api/contacts/{id}
                              DELETE /api/contacts/{id}

GET    /api/addresses       POST   /api/addresses
GET    /api/addresses/{id}   DELETE /api/addresses/{id}

GET    /api/leads            POST   /api/leads
GET    /api/leads/{id}       PUT    /api/leads/{id}
                              DELETE /api/leads/{id}
POST   /api/leads/{id}/assign
POST   /api/leads/{id}/convert
POST   /api/leads/{id}/merge
GET    /api/leads/{id}/duplicate-check
GET    /api/leads/{id}/timeline
GET    /api/leads/{id}/history

GET    /api/opportunities   POST   /api/opportunities
GET    /api/opportunities/{id} PUT /api/opportunities/{id}
                              DELETE /api/opportunities/{id}

GET    /api/products        POST   /api/products
GET    /api/products/{id}   PUT    /api/products/{id}
                              DELETE /api/products/{id}

GET    /api/quotes          POST   /api/quotes
GET    /api/quotes/{id}     PUT    /api/quotes/{id}
                              DELETE /api/quotes/{id}

GET    /api/orders          POST   /api/orders
GET    /api/orders/{id}     PUT    /api/orders/{id}
                              DELETE /api/orders/{id}

GET    /api/shipments       POST   /api/shipments
GET    /api/shipments/{id}  PUT    /api/shipments/{id}
                              DELETE /api/shipments/{id}

GET    /api/invoices        POST   /api/invoices
GET    /api/invoices/{id}   PUT    /api/invoices/{id}
                              DELETE /api/invoices/{id}

GET    /api/payments        POST   /api/payments
GET    /api/payments/{id}

GET    /api/tasks           POST   /api/tasks
GET    /api/tasks/{id}      PUT    /api/tasks/{id}
                              DELETE /api/tasks/{id}
POST   /api/tasks/{id}/assign
POST   /api/tasks/{id}/close
GET    /api/tasks/{id}/comments

GET    /api/tickets         POST   /api/tickets
GET    /api/tickets/{id}    PUT    /api/tickets/{id}
                              DELETE /api/tickets/{id}
POST   /api/tickets/{id}/escalate
GET    /api/tickets/{id}/comments
GET    /api/tickets/{id}/timeline

GET    /api/activities      POST   /api/activities
GET    /api/activities/{id} PUT    /api/activities/{id}
                              DELETE /api/activities/{id}

GET    /api/notes           POST   /api/notes
GET    /api/notes/{id}      PUT    /api/notes/{id}
                              DELETE /api/notes/{id}

GET    /api/campaigns       POST   /api/campaigns
GET    /api/campaigns/{id}  PUT    /api/campaigns/{id}
                              DELETE /api/campaigns/{id}

GET    /api/emailTemplates  POST   /api/emailTemplates
GET    /api/emailTemplates/{id} PUT /api/emailTemplates/{id}
                              DELETE /api/emailTemplates/{id}

GET    /api/notifications   POST   /api/notifications
GET    /api/notifications/{id} PUT /api/notifications/{id}
                              DELETE /api/notifications/{id}

GET    /api/meetings        POST   /api/meetings
GET    /api/meetings/{id}   PUT    /api/meetings/{id}
                              DELETE /api/meetings/{id}

GET    /api/calendarEvents  POST   /api/calendarEvents
GET    /api/calendarEvents/{id} PUT /api/calendarEvents/{id}
                              DELETE /api/calendarEvents/{id}

GET    /api/comments        POST   /api/comments
GET    /api/comments/{id}   PUT    /api/comments/{id}
                              DELETE /api/comments/{id}

POST   /api/attachments/upload
POST   /api/attachments/upload-multiple
GET    /api/attachments/{id}/download
DELETE /api/attachments/{id}

GET    /api/audit-logs
GET    /api/login-history

POST   /api/bulk/{resource}
```
