# Smoke Test Suite

Total test cases: 50

---

### Smoke-AUTH-001: System Availability

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Login |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `POST /api/login` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running on port 3000

**Test Data:** email:admin@test.com, pass:password123

**Request Headers:** Content-Type:application/json

**Steps:**
1. Send POST request to /api/login
2. Verify 200 OK
3. Extract accessToken

**Expected Response:** Status 200, body contains data.accessToken, data.refreshToken, data.user

**Expected DB State:** No DB change

**Expected Business Result:** User authenticated successfully

**Cleanup:** None

**Tags:** `smoke,auth,login`

---
### Smoke-AUTH-002: Invalid Credentials

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Login |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `POST /api/login` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** email:wrong@test.com, pass:wrong

**Request Headers:** Content-Type:application/json

**Steps:**
1. Send POST with wrong credentials
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB change

**Expected Business Result:** Access denied

**Cleanup:** None

**Tags:** `smoke,auth,negative`

---
### Smoke-AUTH-003: API Health Check

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Health |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/health` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** 

**Request Headers:** 

**Steps:**
1. Send GET to /api/health
2. Verify 200 OK

**Expected Response:** Status 200, body.status=healthy, body.database present

**Expected DB State:** No DB change

**Expected Business Result:** System is healthy

**Cleanup:** None

**Tags:** `smoke,system,health`

---
### Smoke-AUTH-004: Token Refresh

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Token |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `POST /api/refresh-token` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Valid refresh token exists

**Test Data:** refreshToken from login

**Request Headers:** Content-Type:application/json

**Steps:**
1. Send POST to /api/refresh-token
2. Verify new tokens returned

**Expected Response:** Status 200, body.data.accessToken and refreshToken

**Expected DB State:** No DB change

**Expected Business Result:** New tokens issued

**Cleanup:** None

**Tags:** `smoke,auth,token`

---
### Smoke-AUTH-005: Get Current User

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Me |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/me` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated with valid token

**Test Data:** accessToken from login

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/me
2. Verify user profile returned

**Expected Response:** Status 200, body.data contains id,email,firstName,lastName,role

**Expected DB State:** No DB change

**Expected Business Result:** User profile retrieved

**Cleanup:** None

**Tags:** `smoke,auth,user`

---
### Smoke-AUTH-006: Swagger Docs Access

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Swagger |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api-docs` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** 

**Request Headers:** 

**Steps:**
1. Open browser to /api-docs
2. Verify Swagger UI loads

**Expected Response:** Status 200, HTML page with Swagger UI

**Expected DB State:** No DB change

**Expected Business Result:** API documentation accessible

**Cleanup:** None

**Tags:** `smoke,docs,swagger`

---
### Smoke-DASH-007: Dashboard Load

| Field | Value |
|-------|-------|
| **Module** | DASH |
| **Sub Module** | Dashboard |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/dashboard
2. Verify response contains summary

**Expected Response:** Status 200, body.data.summary contains totalRevenue,totalCustomers,totalLeads

**Expected DB State:** No DB change

**Expected Business Result:** Dashboard loads successfully

**Cleanup:** None

**Tags:** `smoke,dashboard`

---
### Smoke-USERS-008: User Listing

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | List |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/users
2. Verify paginated user list

**Expected Response:** Status 200, body.pagination.totalElements > 0

**Expected DB State:** No DB change

**Expected Business Result:** Users retrieved

**Cleanup:** None

**Tags:** `smoke,users,crud`

---
### Smoke-CUST-009: Customer Listing

| Field | Value |
|-------|-------|
| **Module** | CUST |
| **Sub Module** | List |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/customers
2. Verify paginated customer list

**Expected Response:** Status 200, body.data is array

**Expected DB State:** No DB change

**Expected Business Result:** Customers retrieved

**Cleanup:** None

**Tags:** `smoke,customers,crud`

---
### Smoke-PROD-010: Product Listing

| Field | Value |
|-------|-------|
| **Module** | PROD |
| **Sub Module** | List |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/products` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/products
2. Verify product list

**Expected Response:** Status 200, body.data is array

**Expected DB State:** No DB change

**Expected Business Result:** Products retrieved

**Cleanup:** None

**Tags:** `smoke,products,crud`

---
### Smoke-AUTH-011: Root Endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Root |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** 

**Request Headers:** 

**Steps:**
1. Send GET to /
2. Verify response

**Expected Response:** Status 200, body.name = CRM Mock Backend

**Expected DB State:** No DB change

**Expected Business Result:** Root accessible

**Cleanup:** None

**Tags:** `smoke,system`

---
### Smoke-AUTH-012: CORS Headers

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | CORS |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `OPTIONS /api/login` |
| **Method** | OPTIONS |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** 

**Request Headers:** 

**Steps:**
1. Send OPTIONS request
2. Verify CORS headers

**Expected Response:** Status 204, Access-Control-Allow-Origin:*

**Expected DB State:** No DB change

**Expected Business Result:** CORS enabled

**Cleanup:** None

**Tags:** `smoke,system,cors`

---
### Smoke-AUTH-013: Missing Token Returns 401

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Auth |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running (no auth)

**Test Data:** 

**Request Headers:** 

**Steps:**
1. Send GET with no Authorization header
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB change

**Expected Business Result:** Access denied without token

**Cleanup:** None

**Tags:** `smoke,auth,security`

---
### Smoke-AUTH-014: Invalid Token Returns 401

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Auth |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** token: invalid_token

**Request Headers:** Authorization:Bearer invalid_token

**Steps:**
1. Send GET with invalid token
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB change

**Expected Business Result:** Access denied with invalid token

**Cleanup:** None

**Tags:** `smoke,auth,security`

---
### Smoke-LEADS-015: Lead Listing

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | List |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/leads

**Expected Response:** Status 200, body.data is array

**Expected DB State:** No DB change

**Expected Business Result:** Leads retrieved

**Cleanup:** None

**Tags:** `smoke,leads`

---
### Smoke-ORDS-016: Order Listing

| Field | Value |
|-------|-------|
| **Module** | ORDS |
| **Sub Module** | List |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/orders

**Expected Response:** Status 200, body.data is array

**Expected DB State:** No DB change

**Expected Business Result:** Orders retrieved

**Cleanup:** None

**Tags:** `smoke,orders`

---
### Smoke-INV-017: Invoice Listing

| Field | Value |
|-------|-------|
| **Module** | INV |
| **Sub Module** | List |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/invoices` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/invoices

**Expected Response:** Status 200, body.data is array

**Expected DB State:** No DB change

**Expected Business Result:** Invoices retrieved

**Cleanup:** None

**Tags:** `smoke,invoices`

---
### Smoke-TICK-018: Ticket Listing

| Field | Value |
|-------|-------|
| **Module** | TICK |
| **Sub Module** | List |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/tickets

**Expected Response:** Status 200, body.data is array

**Expected DB State:** No DB change

**Expected Business Result:** Tickets retrieved

**Cleanup:** None

**Tags:** `smoke,tickets`

---
### Smoke-TASK-019: Task Listing

| Field | Value |
|-------|-------|
| **Module** | TASK |
| **Sub Module** | List |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/tasks

**Expected Response:** Status 200, body.data is array

**Expected DB State:** No DB change

**Expected Business Result:** Tasks retrieved

**Cleanup:** None

**Tags:** `smoke,tasks`

---
### Smoke-PAY-020: Payment Listing

| Field | Value |
|-------|-------|
| **Module** | PAY |
| **Sub Module** | List |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/payments` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/payments

**Expected Response:** Status 200, body.data is array

**Expected DB State:** No DB change

**Expected Business Result:** Payments retrieved

**Cleanup:** None

**Tags:** `smoke,payments`

---
### Smoke-CONT-021: Contact Listing

| Field | Value |
|-------|-------|
| **Module** | CONT |
| **Sub Module** | List |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/contacts` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/contacts

**Expected Response:** Status 200, body.data is array

**Expected DB State:** No DB change

**Expected Business Result:** Contacts retrieved

**Cleanup:** None

**Tags:** `smoke,contacts`

---
### Smoke-OPP-022: Opportunity Listing

| Field | Value |
|-------|-------|
| **Module** | OPP |
| **Sub Module** | List |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/opportunities` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/opportunities

**Expected Response:** Status 200, body.data is array

**Expected DB State:** No DB change

**Expected Business Result:** Opportunities retrieved

**Cleanup:** None

**Tags:** `smoke,opportunities`

---
### Smoke-AUDIT-023: Audit Log Listing

| Field | Value |
|-------|-------|
| **Module** | AUDIT |
| **Sub Module** | List |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/audit-logs` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/audit-logs

**Expected Response:** Status 200, body.pagination present

**Expected DB State:** No DB change

**Expected Business Result:** Audit logs retrieved

**Cleanup:** None

**Tags:** `smoke,audit`

---
### Smoke-SWAG-024: Swagger JSON Export

| Field | Value |
|-------|-------|
| **Module** | SWAG |
| **Sub Module** | JSON |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /swagger.json` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** 

**Request Headers:** 

**Steps:**
1. Send GET to /swagger.json

**Expected Response:** Status 200, body.openapi=3.0.3

**Expected DB State:** No DB change

**Expected Business Result:** Swagger JSON exported

**Cleanup:** None

**Tags:** `smoke,docs`

---
### Smoke-AUTH-025: 404 Handling

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Ping |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/nonexistent` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** 

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to nonexistent endpoint

**Expected Response:** Status 404, error:Not Found

**Expected DB State:** No DB change

**Expected Business Result:** Unknown routes return 404

**Cleanup:** None

**Tags:** `smoke,system`

---
### Smoke-AUTH-026: Logout Functionality

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Logout |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `POST /api/logout` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, refreshToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/logout
2. Verify logout success

**Expected Response:** Status 200, message:Logout successful

**Expected DB State:** No DB change

**Expected Business Result:** User logged out

**Cleanup:** None

**Tags:** `smoke,auth,logout`

---
### Smoke-SYSTEM-027: Module availability check #1

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/users

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-028: Module availability check #2

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/customers

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-029: Module availability check #3

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/contacts` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/contacts

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-030: Module availability check #4

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/addresses` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/addresses

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-031: Module availability check #5

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/leads

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-032: Module availability check #6

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/opportunities` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/opportunities

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-033: Module availability check #7

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/products` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/products

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-034: Module availability check #8

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/quotes` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/quotes

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-035: Module availability check #9

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/orders

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-036: Module availability check #10

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/shipments` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/shipments

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-037: Module availability check #11

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/invoices` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/invoices

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-038: Module availability check #12

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/payments` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/payments

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-039: Module availability check #13

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/tasks

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-040: Module availability check #14

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/meetings` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/meetings

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-041: Module availability check #15

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/calendarEvents` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/calendarEvents

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-042: Module availability check #16

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/tickets

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-043: Module availability check #17

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/activities` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/activities

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-044: Module availability check #18

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/notes` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/notes

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-045: Module availability check #19

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/campaigns` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/campaigns

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-046: Module availability check #20

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/emailTemplates` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/emailTemplates

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-047: Module availability check #21

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/notifications` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/notifications

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-048: Module availability check #22

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/comments` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/comments

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-049: Module availability check #23

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/roles` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/roles

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
### Smoke-SYSTEM-050: Module availability check #24

| Field | Value |
|-------|-------|
| **Module** | SYSTEM |
| **Sub Module** | Module Availability |
| **Priority** | P0 |
| **Severity** | Critical |
| **Test Type** | Smoke |
| **Endpoint** | `GET /api/permissions` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/permissions

**Expected Response:** Status 200

**Expected DB State:** No DB change

**Expected Business Result:** Module accessible

**Cleanup:** None

**Tags:** `smoke,module`

---
