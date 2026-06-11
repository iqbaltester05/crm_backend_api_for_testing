# Sanity Test Suite

Total test cases: 150

---

### Sanity-USERS-001: Create Users - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/users with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Users created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/users/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-USERS-002: Get Users by ID

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/users/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/users/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Users exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-USERS-003: Update Users - Full Update

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/users/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/users/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Users updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-USERS-004: Delete Users

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/users/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/users/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Users removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-CUSTOMERS-005: Create Customers - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/customers with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Customers created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/customers/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-CUSTOMERS-006: Get Customers by ID

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/customers/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/customers/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Customers exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-CUSTOMERS-007: Update Customers - Full Update

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/customers/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/customers/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Customers updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-CUSTOMERS-008: Delete Customers

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/customers/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/customers/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Customers removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-CONTACTS-009: Create Contacts - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/contacts with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Contacts created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/contacts/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-CONTACTS-010: Get Contacts by ID

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/contacts/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/contacts/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Contacts exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-CONTACTS-011: Update Contacts - Full Update

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/contacts/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/contacts/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Contacts updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-CONTACTS-012: Delete Contacts

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/contacts/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/contacts/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Contacts removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-ADDRESSES-013: Create Addresses - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/addresses with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Addresses created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/addresses/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-ADDRESSES-014: Get Addresses by ID

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/addresses/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/addresses/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Addresses exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-ADDRESSES-015: Update Addresses - Full Update

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/addresses/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/addresses/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Addresses updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-ADDRESSES-016: Delete Addresses

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/addresses/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/addresses/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Addresses removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-LEADS-017: Create Leads - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/leads with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Leads created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/leads/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-LEADS-018: Get Leads by ID

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/leads/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/leads/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Leads exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-LEADS-019: Update Leads - Full Update

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/leads/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/leads/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Leads updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-LEADS-020: Delete Leads

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/leads/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/leads/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Leads removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-OPPORTUNITIES-021: Create Opportunities - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/opportunities with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Opportunities created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/opportunities/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-OPPORTUNITIES-022: Get Opportunities by ID

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/opportunities/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/opportunities/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Opportunities exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-OPPORTUNITIES-023: Update Opportunities - Full Update

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/opportunities/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/opportunities/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Opportunities updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-OPPORTUNITIES-024: Delete Opportunities

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/opportunities/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/opportunities/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Opportunities removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-PRODUCTS-025: Create Products - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/products with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Products created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/products/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-PRODUCTS-026: Get Products by ID

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/products/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/products/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Products exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-PRODUCTS-027: Update Products - Full Update

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/products/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/products/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Products updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-PRODUCTS-028: Delete Products

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/products/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/products/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Products removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-QUOTES-029: Create Quotes - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/quotes with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Quotes created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/quotes/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-QUOTES-030: Get Quotes by ID

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/quotes/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/quotes/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Quotes exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-QUOTES-031: Update Quotes - Full Update

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/quotes/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/quotes/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Quotes updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-QUOTES-032: Delete Quotes

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/quotes/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/quotes/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Quotes removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-ORDERS-033: Create Orders - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/orders with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Orders created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/orders/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-ORDERS-034: Get Orders by ID

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/orders/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/orders/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Orders exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-ORDERS-035: Update Orders - Full Update

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/orders/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/orders/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Orders updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-ORDERS-036: Delete Orders

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/orders/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/orders/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Orders removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-SHIPMENTS-037: Create Shipments - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/shipments with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Shipments created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/shipments/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-SHIPMENTS-038: Get Shipments by ID

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/shipments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/shipments/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Shipments exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-SHIPMENTS-039: Update Shipments - Full Update

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/shipments/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/shipments/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Shipments updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-SHIPMENTS-040: Delete Shipments

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/shipments/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/shipments/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Shipments removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-INVOICES-041: Create Invoices - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/invoices with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Invoices created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/invoices/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-INVOICES-042: Get Invoices by ID

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/invoices/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/invoices/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Invoices exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-INVOICES-043: Update Invoices - Full Update

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/invoices/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/invoices/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Invoices updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-INVOICES-044: Delete Invoices

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/invoices/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/invoices/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Invoices removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-PAYMENTS-045: Create Payments - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/payments with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Payments created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/payments/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-PAYMENTS-046: Get Payments by ID

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/payments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/payments/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Payments exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-PAYMENTS-047: Update Payments - Full Update

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/payments/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/payments/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Payments updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-PAYMENTS-048: Delete Payments

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/payments/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/payments/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Payments removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-TASKS-049: Create Tasks - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/tasks with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Tasks created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/tasks/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-TASKS-050: Get Tasks by ID

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/tasks/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/tasks/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Tasks exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-TASKS-051: Update Tasks - Full Update

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/tasks/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/tasks/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Tasks updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-TASKS-052: Delete Tasks

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/tasks/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/tasks/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Tasks removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-MEETINGS-053: Create Meetings - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/meetings with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Meetings created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/meetings/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-MEETINGS-054: Get Meetings by ID

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/meetings/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/meetings/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Meetings exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-MEETINGS-055: Update Meetings - Full Update

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/meetings/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/meetings/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Meetings updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-MEETINGS-056: Delete Meetings

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/meetings/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/meetings/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Meetings removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-CALENDAREVENTS-057: Create CalendarEvents - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/calendarEvents with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** CalendarEvents created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/calendarEvents/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-CALENDAREVENTS-058: Get CalendarEvents by ID

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/calendarEvents/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/calendarEvents/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** CalendarEvents exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-CALENDAREVENTS-059: Update CalendarEvents - Full Update

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/calendarEvents/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/calendarEvents/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** CalendarEvents updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-CALENDAREVENTS-060: Delete CalendarEvents

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/calendarEvents/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/calendarEvents/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** CalendarEvents removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-TICKETS-061: Create Tickets - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/tickets with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Tickets created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/tickets/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-TICKETS-062: Get Tickets by ID

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/tickets/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/tickets/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Tickets exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-TICKETS-063: Update Tickets - Full Update

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/tickets/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/tickets/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Tickets updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-TICKETS-064: Delete Tickets

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/tickets/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/tickets/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Tickets removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-ACTIVITIES-065: Create Activities - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/activities with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Activities created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/activities/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-ACTIVITIES-066: Get Activities by ID

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/activities/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/activities/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Activities exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-ACTIVITIES-067: Update Activities - Full Update

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/activities/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/activities/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Activities updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-ACTIVITIES-068: Delete Activities

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/activities/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/activities/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Activities removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-NOTES-069: Create Notes - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/notes with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Notes created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/notes/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-NOTES-070: Get Notes by ID

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/notes/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/notes/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Notes exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-NOTES-071: Update Notes - Full Update

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/notes/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/notes/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Notes updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-NOTES-072: Delete Notes

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/notes/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/notes/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Notes removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-CAMPAIGNS-073: Create Campaigns - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/campaigns with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Campaigns created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/campaigns/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-CAMPAIGNS-074: Get Campaigns by ID

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/campaigns/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/campaigns/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Campaigns exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-CAMPAIGNS-075: Update Campaigns - Full Update

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/campaigns/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/campaigns/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Campaigns updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-CAMPAIGNS-076: Delete Campaigns

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/campaigns/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/campaigns/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Campaigns removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-EMAILTEMPLATES-077: Create EmailTemplates - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/emailTemplates with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** EmailTemplates created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/emailTemplates/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-EMAILTEMPLATES-078: Get EmailTemplates by ID

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/emailTemplates/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/emailTemplates/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** EmailTemplates exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-EMAILTEMPLATES-079: Update EmailTemplates - Full Update

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/emailTemplates/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/emailTemplates/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** EmailTemplates updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-EMAILTEMPLATES-080: Delete EmailTemplates

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/emailTemplates/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/emailTemplates/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** EmailTemplates removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-NOTIFICATIONS-081: Create Notifications - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/notifications with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Notifications created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/notifications/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-NOTIFICATIONS-082: Get Notifications by ID

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/notifications/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/notifications/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Notifications exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-NOTIFICATIONS-083: Update Notifications - Full Update

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/notifications/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/notifications/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Notifications updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-NOTIFICATIONS-084: Delete Notifications

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/notifications/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/notifications/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Notifications removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-COMMENTS-085: Create Comments - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/comments with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Comments created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/comments/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-COMMENTS-086: Get Comments by ID

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/comments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/comments/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Comments exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-COMMENTS-087: Update Comments - Full Update

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/comments/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/comments/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Comments updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-COMMENTS-088: Delete Comments

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/comments/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/comments/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Comments removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-ROLES-089: Create Roles - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/roles with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Roles created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/roles/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-ROLES-090: Get Roles by ID

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/roles/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/roles/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Roles exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-ROLES-091: Update Roles - Full Update

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/roles/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/roles/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Roles updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-ROLES-092: Delete Roles

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/roles/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/roles/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Roles removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-PERMISSIONS-093: Create Permissions - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/permissions with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Permissions created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/permissions/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-PERMISSIONS-094: Get Permissions by ID

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/permissions/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/permissions/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Permissions exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-PERMISSIONS-095: Update Permissions - Full Update

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/permissions/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/permissions/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Permissions updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-PERMISSIONS-096: Delete Permissions

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/permissions/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/permissions/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Permissions removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-DEPARTMENTS-097: Create Departments - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/departments with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Departments created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/departments/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-DEPARTMENTS-098: Get Departments by ID

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/departments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/departments/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Departments exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-DEPARTMENTS-099: Update Departments - Full Update

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/departments/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/departments/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Departments updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-DEPARTMENTS-100: Delete Departments

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/departments/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/departments/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Departments removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-TEAMS-101: Create Teams - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/teams with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Teams created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/teams/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-TEAMS-102: Get Teams by ID

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/teams/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/teams/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Teams exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-TEAMS-103: Update Teams - Full Update

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/teams/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/teams/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Teams updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-TEAMS-104: Delete Teams

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/teams/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/teams/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Teams removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-ATTACHMENTS-105: Create Attachments - Valid Payload

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Create |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/attachments with valid body
2. Verify 201 Created

**Expected Response:** Status 201, body.data.id exists

**Expected DB State:** Attachments created in DB

**Expected Business Result:** Resource created successfully

**Cleanup:** DELETE /api/attachments/{id}

**Tags:** `sanity,crud,create`

---
### Sanity-ATTACHMENTS-106: Get Attachments by ID

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Get |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/attachments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/attachments/{id}
2. Verify 200 OK

**Expected Response:** Status 200, body.data.id matches path param

**Expected DB State:** Attachments exists in DB

**Expected Business Result:** Resource retrieved

**Cleanup:** None

**Tags:** `sanity,crud,read`

---
### Sanity-ATTACHMENTS-107: Update Attachments - Full Update

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Update |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `PUT /api/attachments/{id}` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/attachments/{id} with updated body
2. Verify 200 OK

**Expected Response:** Status 200, body.data.version incremented

**Expected DB State:** Attachments updated in DB

**Expected Business Result:** Resource updated

**Cleanup:** Revert changes if needed

**Tags:** `sanity,crud,update`

---
### Sanity-ATTACHMENTS-108: Delete Attachments

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Delete |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `DELETE /api/attachments/{id}` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; existing resource ID

**Test Data:** resourceId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/attachments/{id}
2. Verify 200 OK

**Expected Response:** Status 200, message contains deleted

**Expected DB State:** Attachments removed from DB

**Expected Business Result:** Resource deleted

**Cleanup:** Re-create if needed

**Tags:** `sanity,crud,delete`

---
### Sanity-LEADS-109: Convert Lead to Customer

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Convert |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/leads/{id}/convert` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; lead with status != WON/LOST/DISQUALIFIED

**Test Data:** leadId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/leads/{id}/convert
2. Verify lead converted

**Expected Response:** Status 200, body.data.customer.id exists

**Expected DB State:** Customer created, lead status=WON

**Expected Business Result:** Lead converted to customer

**Cleanup:** DELETE /api/customers/{customerId}

**Tags:** `sanity,leads,business`

---
### Sanity-LEADS-110: Assign Lead to User

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Assign |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/leads/{id}/assign` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; lead and user exist

**Test Data:** leadId, userId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/leads/{id}/assign

**Expected Response:** Status 200, body.data.owner = userId

**Expected DB State:** Lead owner updated

**Expected Business Result:** Lead assigned

**Cleanup:** None

**Tags:** `sanity,leads,business`

---
### Sanity-LEADS-111: Merge Two Leads

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Merge |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/leads/{id}/merge` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; two leads exist

**Test Data:** sourceLeadId, targetLeadId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/leads/{id}/merge

**Expected Response:** Status 200, body.data.mergedFrom contains source ID

**Expected DB State:** Source lead deleted, target updated

**Expected Business Result:** Leads merged

**Cleanup:** None

**Tags:** `sanity,leads,business`

---
### Sanity-LEADS-112: Lead Duplicate Check

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | DupCheck |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/leads/{id}/duplicate-check` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; lead exists

**Test Data:** leadId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/leads/{id}/duplicate-check

**Expected Response:** Status 200, body.data.isDuplicate is boolean

**Expected DB State:** No DB change

**Expected Business Result:** Duplicate check executed

**Cleanup:** None

**Tags:** `sanity,leads,business`

---
### Sanity-TASKS-113: Assign Task to User

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Assign |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/tasks/{id}/assign` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; task and user exist

**Test Data:** taskId, userId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/tasks/{id}/assign

**Expected Response:** Status 200, body.data.assignee = userId

**Expected DB State:** Task assignee updated

**Expected Business Result:** Task assigned

**Cleanup:** None

**Tags:** `sanity,tasks,business`

---
### Sanity-TASKS-114: Close Task

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Close |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/tasks/{id}/close` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; task with status != DONE

**Test Data:** taskId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/tasks/{id}/close

**Expected Response:** Status 200, body.data.status = DONE, completedDate present

**Expected DB State:** Task status=DONE

**Expected Business Result:** Task closed

**Cleanup:** Reopen if needed

**Tags:** `sanity,tasks,business`

---
### Sanity-TICKETS-115: Escalate Support Ticket

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Escalate |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/tickets/{id}/escalate` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; ticket exists

**Test Data:** ticketId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/tickets/{id}/escalate

**Expected Response:** Status 200, body.data.status=ESCALATED, priority=CRITICAL

**Expected DB State:** Ticket escalated

**Expected Business Result:** Ticket escalated

**Cleanup:** None

**Tags:** `sanity,tickets,business`

---
### Sanity-CUSTOMERS-116: Bulk Delete customers

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Bulk |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/bulk/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; resource IDs exist

**Test Data:** ids, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/bulk/customers

**Expected Response:** Status 200, body.successCount present

**Expected DB State:** Resources deleted

**Expected Business Result:** Bulk delete executed

**Cleanup:** None

**Tags:** `sanity,bulk`

---
### Sanity-LEADS-117: Bulk Delete leads

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Bulk |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/bulk/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; resource IDs exist

**Test Data:** ids, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/bulk/leads

**Expected Response:** Status 200, body.successCount present

**Expected DB State:** Resources deleted

**Expected Business Result:** Bulk delete executed

**Cleanup:** None

**Tags:** `sanity,bulk`

---
### Sanity-TASKS-118: Bulk Delete tasks

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Bulk |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/bulk/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; resource IDs exist

**Test Data:** ids, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/bulk/tasks

**Expected Response:** Status 200, body.successCount present

**Expected DB State:** Resources deleted

**Expected Business Result:** Bulk delete executed

**Cleanup:** None

**Tags:** `sanity,bulk`

---
### Sanity-TICKETS-119: Bulk Delete tickets

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Bulk |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/bulk/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; resource IDs exist

**Test Data:** ids, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/bulk/tickets

**Expected Response:** Status 200, body.successCount present

**Expected DB State:** Resources deleted

**Expected Business Result:** Bulk delete executed

**Cleanup:** None

**Tags:** `sanity,bulk`

---
### Sanity-ATTACH-120: File Upload

| Field | Value |
|-------|-------|
| **Module** | ATTACH |
| **Sub Module** | Upload |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/attachments/upload` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test file, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Upload a test file via multipart

**Expected Response:** Status 201, body.data.id present

**Expected DB State:** Attachment saved to DB and disk

**Expected Business Result:** File uploaded

**Cleanup:** DELETE /api/attachments/{id}

**Tags:** `sanity,attachments`

---
### Sanity-ATTACH-121: Multiple File Upload

| Field | Value |
|-------|-------|
| **Module** | ATTACH |
| **Sub Module** | Upload |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/attachments/upload-multiple` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** multiple test files, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Upload multiple files

**Expected Response:** Status 201, body.data is array

**Expected DB State:** Attachments saved

**Expected Business Result:** Multiple files uploaded

**Cleanup:** Cleanup attachments

**Tags:** `sanity,attachments`

---
### Sanity-AUTH-122: Forgot Password Flow

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Forgot |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/forgot-password` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** email:admin@test.com

**Request Headers:** Content-Type:application/json

**Steps:**
1. Send POST to /api/forgot-password

**Expected Response:** Status 200, message contains reset

**Expected DB State:** No DB change

**Expected Business Result:** Reset link sent

**Cleanup:** None

**Tags:** `sanity,auth`

---
### Sanity-AUTH-123: Reset Password Flow

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Reset |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/reset-password` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Valid reset token

**Test Data:** resetToken, newPassword

**Request Headers:** Content-Type:application/json

**Steps:**
1. Send POST to /api/reset-password

**Expected Response:** Status 200, message contains reset

**Expected DB State:** Password changed in DB

**Expected Business Result:** Password reset

**Cleanup:** Revert password

**Tags:** `sanity,auth`

---
### Sanity-AUTH-124: Change Password Flow

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Change |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/change-password` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated with valid password

**Test Data:** accessToken, currentPassword, newPassword

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST to /api/change-password

**Expected Response:** Status 200, message Password changed

**Expected DB State:** Password updated in DB

**Expected Business Result:** Password changed

**Cleanup:** Revert password

**Tags:** `sanity,auth`

---
### Sanity-CUST-125: Customer Full Profile

| Field | Value |
|-------|-------|
| **Module** | CUST |
| **Sub Module** | FullProfile |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/customers/{id}/full-profile` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; customer exists

**Test Data:** customerId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/customers/{id}/full-profile

**Expected Response:** Status 200, body.data contains customer,contacts,addresses,orders,invoices,payments,tickets

**Expected DB State:** No DB change

**Expected Business Result:** Full profile loaded

**Cleanup:** None

**Tags:** `sanity,customers,aggregation`

---
### Sanity-CUST-126: Customer Timeline

| Field | Value |
|-------|-------|
| **Module** | CUST |
| **Sub Module** | Timeline |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/customers/{id}/timeline` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; customer exists

**Test Data:** customerId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/customers/{id}/timeline

**Expected Response:** Status 200, body.data is array sorted by date

**Expected DB State:** No DB change

**Expected Business Result:** Timeline loaded

**Cleanup:** None

**Tags:** `sanity,customers,aggregation`

---
### Sanity-TICK-127: Ticket Timeline

| Field | Value |
|-------|-------|
| **Module** | TICK |
| **Sub Module** | Timeline |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/tickets/{id}/timeline` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; ticket exists

**Test Data:** ticketId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/tickets/{id}/timeline

**Expected Response:** Status 200, body.data is array

**Expected DB State:** No DB change

**Expected Business Result:** Timeline loaded

**Cleanup:** None

**Tags:** `sanity,tickets,aggregation`

---
### Sanity-LEADS-128: Lead Timeline

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Timeline |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/leads/{id}/timeline` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; lead exists

**Test Data:** leadId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/leads/{id}/timeline

**Expected Response:** Status 200, body.data is array

**Expected DB State:** No DB change

**Expected Business Result:** Timeline loaded

**Cleanup:** None

**Tags:** `sanity,leads,aggregation`

---
### Sanity-AUTH-129: Pagination Metadata

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Pagination |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/users?page=1&size=10` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET with page=1&size=10

**Expected Response:** Status 200, body.pagination.page=1, size=10, totalElements>0

**Expected DB State:** No DB change

**Expected Business Result:** Pagination working

**Cleanup:** None

**Tags:** `sanity,pagination`

---
### Sanity-AUTH-130: Sorting Results

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Sorting |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/users?sort=firstName&order=asc` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET with sort=firstName&order=asc

**Expected Response:** Status 200, data sorted ascending by firstName

**Expected DB State:** No DB change

**Expected Business Result:** Sorting working

**Cleanup:** None

**Tags:** `sanity,pagination`

---
### Sanity-AUTH-131: Filtering by Status

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Filtering |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/users?status=ACTIVE` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET with status=ACTIVE

**Expected Response:** Status 200, all returned users have status=ACTIVE

**Expected DB State:** No DB change

**Expected Business Result:** Filtering working

**Cleanup:** None

**Tags:** `sanity,filtering`

---
### Sanity-AUTH-132: Search Functionality

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Search |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/users?search=admin` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, searchTerm

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET with search=admin

**Expected Response:** Status 200, results matching search term

**Expected DB State:** No DB change

**Expected Business Result:** Search working

**Cleanup:** None

**Tags:** `sanity,search`

---
### Sanity-CUST-133: Customer History

| Field | Value |
|-------|-------|
| **Module** | CUST |
| **Sub Module** | History |
| **Priority** | P1 |
| **Severity** | Low |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/customers/{id}/history` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; customer exists

**Test Data:** customerId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET to /api/customers/{id}/history

**Expected Response:** Status 200, body.data is array of audit entries

**Expected DB State:** No DB change

**Expected Business Result:** Audit history loaded

**Cleanup:** None

**Tags:** `sanity,audit`

---
### Sanity-AUDIT-134: Audit Log Filtering

| Field | Value |
|-------|-------|
| **Module** | AUDIT |
| **Sub Module** | Filter |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/audit-logs?action=CREATE&resourceType=Customer` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET with action and resourceType filters

**Expected Response:** Status 200, filtered audit log results

**Expected DB State:** No DB change

**Expected Business Result:** Audit filtering working

**Cleanup:** None

**Tags:** `sanity,audit`

---
### Sanity-LOGIN-135: Login History Filtering

| Field | Value |
|-------|-------|
| **Module** | LOGIN |
| **Sub Module** | Filter |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/login-history?status=SUCCESS` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET with status filter

**Expected Response:** Status 200, filtered login history

**Expected DB State:** No DB change

**Expected Business Result:** Login history working

**Cleanup:** None

**Tags:** `sanity,login`

---
### Sanity-NOTES-136: Notes CRUD

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | CRUD |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Create note
2. Get note
3. Update note
4. Delete note

**Expected Response:** All CRUD operations return expected status codes

**Expected DB State:** Note created/updated/deleted

**Expected Business Result:** Notes CRUD working

**Cleanup:** Cleanup

**Tags:** `sanity,notes`

---
### Sanity-USERS-137: User Filter by Role

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Filter |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/users?role=ADMIN` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Filter users by role=ADMIN

**Expected Response:** Status 200, all returned users have role=ADMIN

**Expected DB State:** No DB change

**Expected Business Result:** Filter by role works

**Cleanup:** None

**Tags:** `sanity,users,filter`

---
### Sanity-USERS-138: User Filter by Department

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Filter |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/users?department=Sales` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Filter users by department=Sales

**Expected Response:** Status 200, all returned users have department=Sales

**Expected DB State:** No DB change

**Expected Business Result:** Filter by department works

**Cleanup:** None

**Tags:** `sanity,users,filter`

---
### Sanity-USERS-139: User Sort by Name

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Sort |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/users?sort=firstName&order=asc` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Get users sorted by firstName ascending

**Expected Response:** Status 200, results sorted alphabetically

**Expected DB State:** No DB change

**Expected Business Result:** Sort by name works

**Cleanup:** None

**Tags:** `sanity,users,sort`

---
### Sanity-CUST-140: Customer Filter by Industry

| Field | Value |
|-------|-------|
| **Module** | CUST |
| **Sub Module** | Filter |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/customers?industry=Technology` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Filter customers by industry=Technology

**Expected Response:** Status 200, filtered results

**Expected DB State:** No DB change

**Expected Business Result:** Filter by industry works

**Cleanup:** None

**Tags:** `sanity,customers,filter`

---
### Sanity-CUST-141: Customer Filter by Source

| Field | Value |
|-------|-------|
| **Module** | CUST |
| **Sub Module** | Filter |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/customers?source=WEBSITE` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Filter customers by source=WEBSITE

**Expected Response:** Status 200, filtered results

**Expected DB State:** No DB change

**Expected Business Result:** Filter by source works

**Cleanup:** None

**Tags:** `sanity,customers,filter`

---
### Sanity-LEADS-142: Lead Filter by Status

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Filter |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/leads?status=NEW` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Filter leads by status=NEW

**Expected Response:** Status 200, filtered results

**Expected DB State:** No DB change

**Expected Business Result:** Filter by status works

**Cleanup:** None

**Tags:** `sanity,leads,filter`

---
### Sanity-LEADS-143: Lead Search by Email

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Search |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/leads?search=@test.com` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Search leads by email domain

**Expected Response:** Status 200, matching results

**Expected DB State:** No DB change

**Expected Business Result:** Search by email works

**Cleanup:** None

**Tags:** `sanity,leads,search`

---
### Sanity-ORDS-144: Order Filter by Status

| Field | Value |
|-------|-------|
| **Module** | ORDS |
| **Sub Module** | Filter |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/orders?status=PENDING` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Filter orders by status=PENDING

**Expected Response:** Status 200, filtered results

**Expected DB State:** No DB change

**Expected Business Result:** Filter by status works

**Cleanup:** None

**Tags:** `sanity,orders,filter`

---
### Sanity-TICK-145: Ticket Filter by Priority

| Field | Value |
|-------|-------|
| **Module** | TICK |
| **Sub Module** | Filter |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/tickets?priority=HIGH` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Filter tickets by priority=HIGH

**Expected Response:** Status 200, filtered results

**Expected DB State:** No DB change

**Expected Business Result:** Filter by priority works

**Cleanup:** None

**Tags:** `sanity,tickets,filter`

---
### Sanity-TASK-146: Task Filter by Assignee

| Field | Value |
|-------|-------|
| **Module** | TASK |
| **Sub Module** | Filter |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/tasks?assignee={userId}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; user exists

**Test Data:** userId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Filter tasks by assignee

**Expected Response:** Status 200, filtered results

**Expected DB State:** No DB change

**Expected Business Result:** Filter by assignee works

**Cleanup:** None

**Tags:** `sanity,tasks,filter`

---
### Sanity-PROD-147: Product CRUD with Inventory Tracking

| Field | Value |
|-------|-------|
| **Module** | PROD |
| **Sub Module** | CRUD |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Create product
2. Get product by SKU
3. Update price
4. Delete product

**Expected Response:** All CRUD operations succeed

**Expected DB State:** Product created/updated/deleted

**Expected Business Result:** Inventory CRUD works

**Cleanup:** Cleanup

**Tags:** `sanity,products,crud`

---
### Sanity-ROLES-148: Roles and Permissions CRUD

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | CRUD |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated as admin

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Create role
2. Get role
3. Update role
4. Delete role

**Expected Response:** All CRUD operations succeed

**Expected DB State:** Role created/updated/deleted

**Expected Business Result:** Role management works

**Cleanup:** Cleanup

**Tags:** `sanity,roles,crud`

---
### Sanity-TEAMS-149: Teams CRUD with Members

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | CRUD |
| **Priority** | P1 |
| **Severity** | High |
| **Test Type** | Sanity |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; users exist

**Test Data:** userIds, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Create team
2. Add members
3. Update team
4. Delete team

**Expected Response:** All CRUD operations succeed

**Expected DB State:** Team created/updated/deleted

**Expected Business Result:** Team management works

**Cleanup:** Cleanup

**Tags:** `sanity,teams,crud`

---
### Sanity-STST-150: Full System Health Check

| Field | Value |
|-------|-------|
| **Module** | STST |
| **Sub Module** | Health |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Sanity |
| **Endpoint** | `GET /api/health` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** 

**Request Headers:** 

**Steps:**
1. GET /api/health

**Expected Response:** Status 200, body contains status=healthy, uptime, timestamp, database status

**Expected DB State:** No DB change

**Expected Business Result:** System healthy

**Cleanup:** None

**Tags:** `sanity,system,health`

---
