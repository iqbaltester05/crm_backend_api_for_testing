# Integration Test Suite

Total test cases: 137

---

### Integration-CUSTOMERS_CONTACTS-001: Create customers then create contacts linked via customerId

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_CONTACTS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/customers then POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with valid data
2. Capture customers.id
3. POST /api/contacts with customerId=customers.id
4. Verify contacts created with correct link

**Expected Response:** Status 201 for both, contacts.customerId === customers.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/contacts/{id}, DELETE /api/customers/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CUSTOMERS_ADDRESSES-002: Create customers then create addresses linked via customerId

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_ADDRESSES |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/customers then POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with valid data
2. Capture customers.id
3. POST /api/addresses with customerId=customers.id
4. Verify addresses created with correct link

**Expected Response:** Status 201 for both, addresses.customerId === customers.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/addresses/{id}, DELETE /api/customers/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CUSTOMERS_NOTES-003: Create customers then create notes linked via customerId

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_NOTES |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/customers then POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with valid data
2. Capture customers.id
3. POST /api/notes with customerId=customers.id
4. Verify notes created with correct link

**Expected Response:** Status 201 for both, notes.customerId === customers.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/notes/{id}, DELETE /api/customers/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CUSTOMERS_ACTIVITIES-004: Create customers then create activities linked via customerId

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_ACTIVITIES |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/customers then POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with valid data
2. Capture customers.id
3. POST /api/activities with customerId=customers.id
4. Verify activities created with correct link

**Expected Response:** Status 201 for both, activities.customerId === customers.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/activities/{id}, DELETE /api/customers/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CUSTOMERS_ORDERS-005: Create customers then create orders linked via customerId

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_ORDERS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/customers then POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with valid data
2. Capture customers.id
3. POST /api/orders with customerId=customers.id
4. Verify orders created with correct link

**Expected Response:** Status 201 for both, orders.customerId === customers.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/orders/{id}, DELETE /api/customers/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CUSTOMERS_INVOICES-006: Create customers then create invoices linked via customerId

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_INVOICES |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/customers then POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with valid data
2. Capture customers.id
3. POST /api/invoices with customerId=customers.id
4. Verify invoices created with correct link

**Expected Response:** Status 201 for both, invoices.customerId === customers.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/invoices/{id}, DELETE /api/customers/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CUSTOMERS_PAYMENTS-007: Create customers then create payments linked via customerId

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_PAYMENTS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/customers then POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with valid data
2. Capture customers.id
3. POST /api/payments with customerId=customers.id
4. Verify payments created with correct link

**Expected Response:** Status 201 for both, payments.customerId === customers.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/payments/{id}, DELETE /api/customers/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CUSTOMERS_TICKETS-008: Create customers then create tickets linked via customerId

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_TICKETS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/customers then POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with valid data
2. Capture customers.id
3. POST /api/tickets with customerId=customers.id
4. Verify tickets created with correct link

**Expected Response:** Status 201 for both, tickets.customerId === customers.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/tickets/{id}, DELETE /api/customers/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CUSTOMERS_OPPORTUNITIES-009: Create customers then create opportunities linked via customerId

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_OPPORTUNITIES |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/customers then POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with valid data
2. Capture customers.id
3. POST /api/opportunities with customerId=customers.id
4. Verify opportunities created with correct link

**Expected Response:** Status 201 for both, opportunities.customerId === customers.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/opportunities/{id}, DELETE /api/customers/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CUSTOMERS_QUOTES-010: Create customers then create quotes linked via customerId

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_QUOTES |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/customers then POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with valid data
2. Capture customers.id
3. POST /api/quotes with customerId=customers.id
4. Verify quotes created with correct link

**Expected Response:** Status 201 for both, quotes.customerId === customers.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/quotes/{id}, DELETE /api/customers/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CUSTOMERS_CAMPAIGNS-011: Create customers then create campaigns linked via customerId

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_CAMPAIGNS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/customers then POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with valid data
2. Capture customers.id
3. POST /api/campaigns with customerId=customers.id
4. Verify campaigns created with correct link

**Expected Response:** Status 201 for both, campaigns.customerId === customers.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/campaigns/{id}, DELETE /api/customers/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CUSTOMERS_LEADS-012: Create customers then create leads linked via customerId

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_LEADS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/customers then POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with valid data
2. Capture customers.id
3. POST /api/leads with customerId=customers.id
4. Verify leads created with correct link

**Expected Response:** Status 201 for both, leads.customerId === customers.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/leads/{id}, DELETE /api/customers/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-ORDERS_SHIPMENTS-013: Create orders then create shipments linked via orderId

| Field | Value |
|-------|-------|
| **Module** | ORDERS_SHIPMENTS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/orders then POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/orders with valid data
2. Capture orders.id
3. POST /api/shipments with orderId=orders.id
4. Verify shipments created with correct link

**Expected Response:** Status 201 for both, shipments.orderId === orders.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/shipments/{id}, DELETE /api/orders/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-ORDERS_INVOICES-014: Create orders then create invoices linked via orderId

| Field | Value |
|-------|-------|
| **Module** | ORDERS_INVOICES |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/orders then POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/orders with valid data
2. Capture orders.id
3. POST /api/invoices with orderId=orders.id
4. Verify invoices created with correct link

**Expected Response:** Status 201 for both, invoices.orderId === orders.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/invoices/{id}, DELETE /api/orders/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-ORDERS_PAYMENTS-015: Create orders then create payments linked via orderId

| Field | Value |
|-------|-------|
| **Module** | ORDERS_PAYMENTS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/orders then POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/orders with valid data
2. Capture orders.id
3. POST /api/payments with orderId=orders.id
4. Verify payments created with correct link

**Expected Response:** Status 201 for both, payments.orderId === orders.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/payments/{id}, DELETE /api/orders/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-INVOICES_PAYMENTS-016: Create invoices then create payments linked via invoiceId

| Field | Value |
|-------|-------|
| **Module** | INVOICES_PAYMENTS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/invoices then POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/invoices with valid data
2. Capture invoices.id
3. POST /api/payments with invoiceId=invoices.id
4. Verify payments created with correct link

**Expected Response:** Status 201 for both, payments.invoiceId === invoices.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/payments/{id}, DELETE /api/invoices/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-TASKS_COMMENTS-017: Create tasks then create comments linked via parentId

| Field | Value |
|-------|-------|
| **Module** | TASKS_COMMENTS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/tasks then POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tasks with valid data
2. Capture tasks.id
3. POST /api/comments with parentId=tasks.id
4. Verify comments created with correct link

**Expected Response:** Status 201 for both, comments.parentId === tasks.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/comments/{id}, DELETE /api/tasks/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-TICKETS_COMMENTS-018: Create tickets then create comments linked via parentId

| Field | Value |
|-------|-------|
| **Module** | TICKETS_COMMENTS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/tickets then POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tickets with valid data
2. Capture tickets.id
3. POST /api/comments with parentId=tickets.id
4. Verify comments created with correct link

**Expected Response:** Status 201 for both, comments.parentId === tickets.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/comments/{id}, DELETE /api/tickets/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-LEADS_COMMENTS-019: Create leads then create comments linked via parentId

| Field | Value |
|-------|-------|
| **Module** | LEADS_COMMENTS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/leads then POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/leads with valid data
2. Capture leads.id
3. POST /api/comments with parentId=leads.id
4. Verify comments created with correct link

**Expected Response:** Status 201 for both, comments.parentId === leads.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/comments/{id}, DELETE /api/leads/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CUSTOMERS_COMMENTS-020: Create customers then create comments linked via parentId

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_COMMENTS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/customers then POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with valid data
2. Capture customers.id
3. POST /api/comments with parentId=customers.id
4. Verify comments created with correct link

**Expected Response:** Status 201 for both, comments.parentId === customers.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/comments/{id}, DELETE /api/customers/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-ORDERS_COMMENTS-021: Create orders then create comments linked via parentId

| Field | Value |
|-------|-------|
| **Module** | ORDERS_COMMENTS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/orders then POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/orders with valid data
2. Capture orders.id
3. POST /api/comments with parentId=orders.id
4. Verify comments created with correct link

**Expected Response:** Status 201 for both, comments.parentId === orders.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/comments/{id}, DELETE /api/orders/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CONTACTS_ACTIVITIES-022: Create contacts then create activities linked via contactId

| Field | Value |
|-------|-------|
| **Module** | CONTACTS_ACTIVITIES |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/contacts then POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/contacts with valid data
2. Capture contacts.id
3. POST /api/activities with contactId=contacts.id
4. Verify activities created with correct link

**Expected Response:** Status 201 for both, activities.contactId === contacts.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/activities/{id}, DELETE /api/contacts/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-USERS_TASKS-023: Create users then create tasks linked via assignee

| Field | Value |
|-------|-------|
| **Module** | USERS_TASKS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/users then POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with valid data
2. Capture users.id
3. POST /api/tasks with assignee=users.id
4. Verify tasks created with correct link

**Expected Response:** Status 201 for both, tasks.assignee === users.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/tasks/{id}, DELETE /api/users/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-USERS_TICKETS-024: Create users then create tickets linked via assignee

| Field | Value |
|-------|-------|
| **Module** | USERS_TICKETS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/users then POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with valid data
2. Capture users.id
3. POST /api/tickets with assignee=users.id
4. Verify tickets created with correct link

**Expected Response:** Status 201 for both, tickets.assignee === users.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/tickets/{id}, DELETE /api/users/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-USERS_LEADS-025: Create users then create leads linked via ownerId

| Field | Value |
|-------|-------|
| **Module** | USERS_LEADS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/users then POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with valid data
2. Capture users.id
3. POST /api/leads with ownerId=users.id
4. Verify leads created with correct link

**Expected Response:** Status 201 for both, leads.ownerId === users.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/leads/{id}, DELETE /api/users/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-LEADS_OPPORTUNITIES-026: Create leads then create opportunities linked via leadId

| Field | Value |
|-------|-------|
| **Module** | LEADS_OPPORTUNITIES |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/leads then POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/leads with valid data
2. Capture leads.id
3. POST /api/opportunities with leadId=leads.id
4. Verify opportunities created with correct link

**Expected Response:** Status 201 for both, opportunities.leadId === leads.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/opportunities/{id}, DELETE /api/leads/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CAMPAIGNS_LEADS-027: Create campaigns then create leads linked via campaignId

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS_LEADS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/campaigns then POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/campaigns with valid data
2. Capture campaigns.id
3. POST /api/leads with campaignId=campaigns.id
4. Verify leads created with correct link

**Expected Response:** Status 201 for both, leads.campaignId === campaigns.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/leads/{id}, DELETE /api/campaigns/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-PRODUCTS_QUOTES-028: Create products then create quotes linked via productId

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS_QUOTES |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/products then POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/products with valid data
2. Capture products.id
3. POST /api/quotes with productId=products.id
4. Verify quotes created with correct link

**Expected Response:** Status 201 for both, quotes.productId === products.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/quotes/{id}, DELETE /api/products/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-PRODUCTS_ORDERS-029: Create products then create orders linked via productId

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS_ORDERS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/products then POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/products with valid data
2. Capture products.id
3. POST /api/orders with productId=products.id
4. Verify orders created with correct link

**Expected Response:** Status 201 for both, orders.productId === products.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/orders/{id}, DELETE /api/products/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CONTACTS_LEADS-030: Create contacts then create leads linked via contactId

| Field | Value |
|-------|-------|
| **Module** | CONTACTS_LEADS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/contacts then POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/contacts with valid data
2. Capture contacts.id
3. POST /api/leads with contactId=contacts.id
4. Verify leads created with correct link

**Expected Response:** Status 201 for both, leads.contactId === contacts.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/leads/{id}, DELETE /api/contacts/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-USERS_MEETINGS-031: Create users then create meetings linked via organizerId

| Field | Value |
|-------|-------|
| **Module** | USERS_MEETINGS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/users then POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with valid data
2. Capture users.id
3. POST /api/meetings with organizerId=users.id
4. Verify meetings created with correct link

**Expected Response:** Status 201 for both, meetings.organizerId === users.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/meetings/{id}, DELETE /api/users/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-USERS_CALENDAREVENTS-032: Create users then create calendarEvents linked via userId

| Field | Value |
|-------|-------|
| **Module** | USERS_CALENDAREVENTS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/users then POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with valid data
2. Capture users.id
3. POST /api/calendarEvents with userId=users.id
4. Verify calendarEvents created with correct link

**Expected Response:** Status 201 for both, calendarEvents.userId === users.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/calendarEvents/{id}, DELETE /api/users/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CUSTOMERS_SHIPMENTS-033: Create customers then create shipments linked via customerId

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_SHIPMENTS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/customers then POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with valid data
2. Capture customers.id
3. POST /api/shipments with customerId=customers.id
4. Verify shipments created with correct link

**Expected Response:** Status 201 for both, shipments.customerId === customers.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/shipments/{id}, DELETE /api/customers/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-LEADS_TASKS-034: Create leads then create tasks linked via leadId

| Field | Value |
|-------|-------|
| **Module** | LEADS_TASKS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/leads then POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/leads with valid data
2. Capture leads.id
3. POST /api/tasks with leadId=leads.id
4. Verify tasks created with correct link

**Expected Response:** Status 201 for both, tasks.leadId === leads.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/tasks/{id}, DELETE /api/leads/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-TICKETS_TASKS-035: Create tickets then create tasks linked via ticketId

| Field | Value |
|-------|-------|
| **Module** | TICKETS_TASKS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/tickets then POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tickets with valid data
2. Capture tickets.id
3. POST /api/tasks with ticketId=tickets.id
4. Verify tasks created with correct link

**Expected Response:** Status 201 for both, tasks.ticketId === tickets.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/tasks/{id}, DELETE /api/tickets/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-USERS_NOTIFICATIONS-036: Create users then create notifications linked via userId

| Field | Value |
|-------|-------|
| **Module** | USERS_NOTIFICATIONS |
| **Sub Module** | Cross-Resource Create-Link |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/users then POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with valid data
2. Capture users.id
3. POST /api/notifications with userId=users.id
4. Verify notifications created with correct link

**Expected Response:** Status 201 for both, notifications.userId === users.id

**Expected DB State:** Both resources created and linked in DB

**Expected Business Result:** Resources integrated correctly

**Cleanup:** DELETE /api/notifications/{id}, DELETE /api/users/{id}

**Tags:** `integration,cross-resource,flow`

---
### Integration-CUSTOMERS_CONTACTS-037: Verify contacts linked to customers via GET

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_CONTACTS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/contacts/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/contacts/{id}
2. Verify customerId matches customers.id

**Expected Response:** Status 200, body.data.customerId === expected customersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CUSTOMERS_ADDRESSES-038: Verify addresses linked to customers via GET

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_ADDRESSES |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/addresses/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/addresses/{id}
2. Verify customerId matches customers.id

**Expected Response:** Status 200, body.data.customerId === expected customersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CUSTOMERS_NOTES-039: Verify notes linked to customers via GET

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_NOTES |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/notes/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/notes/{id}
2. Verify customerId matches customers.id

**Expected Response:** Status 200, body.data.customerId === expected customersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CUSTOMERS_ACTIVITIES-040: Verify activities linked to customers via GET

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_ACTIVITIES |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/activities/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/activities/{id}
2. Verify customerId matches customers.id

**Expected Response:** Status 200, body.data.customerId === expected customersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CUSTOMERS_ORDERS-041: Verify orders linked to customers via GET

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_ORDERS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/orders/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/orders/{id}
2. Verify customerId matches customers.id

**Expected Response:** Status 200, body.data.customerId === expected customersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CUSTOMERS_INVOICES-042: Verify invoices linked to customers via GET

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_INVOICES |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/invoices/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/invoices/{id}
2. Verify customerId matches customers.id

**Expected Response:** Status 200, body.data.customerId === expected customersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CUSTOMERS_PAYMENTS-043: Verify payments linked to customers via GET

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_PAYMENTS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/payments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/payments/{id}
2. Verify customerId matches customers.id

**Expected Response:** Status 200, body.data.customerId === expected customersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CUSTOMERS_TICKETS-044: Verify tickets linked to customers via GET

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_TICKETS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/tickets/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/tickets/{id}
2. Verify customerId matches customers.id

**Expected Response:** Status 200, body.data.customerId === expected customersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CUSTOMERS_OPPORTUNITIES-045: Verify opportunities linked to customers via GET

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_OPPORTUNITIES |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/opportunities/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/opportunities/{id}
2. Verify customerId matches customers.id

**Expected Response:** Status 200, body.data.customerId === expected customersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CUSTOMERS_QUOTES-046: Verify quotes linked to customers via GET

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_QUOTES |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/quotes/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/quotes/{id}
2. Verify customerId matches customers.id

**Expected Response:** Status 200, body.data.customerId === expected customersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CUSTOMERS_CAMPAIGNS-047: Verify campaigns linked to customers via GET

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_CAMPAIGNS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/campaigns/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/campaigns/{id}
2. Verify customerId matches customers.id

**Expected Response:** Status 200, body.data.customerId === expected customersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CUSTOMERS_LEADS-048: Verify leads linked to customers via GET

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_LEADS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/leads/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/leads/{id}
2. Verify customerId matches customers.id

**Expected Response:** Status 200, body.data.customerId === expected customersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-ORDERS_SHIPMENTS-049: Verify shipments linked to orders via GET

| Field | Value |
|-------|-------|
| **Module** | ORDERS_SHIPMENTS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/shipments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/shipments/{id}
2. Verify orderId matches orders.id

**Expected Response:** Status 200, body.data.orderId === expected ordersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-ORDERS_INVOICES-050: Verify invoices linked to orders via GET

| Field | Value |
|-------|-------|
| **Module** | ORDERS_INVOICES |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/invoices/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/invoices/{id}
2. Verify orderId matches orders.id

**Expected Response:** Status 200, body.data.orderId === expected ordersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-ORDERS_PAYMENTS-051: Verify payments linked to orders via GET

| Field | Value |
|-------|-------|
| **Module** | ORDERS_PAYMENTS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/payments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/payments/{id}
2. Verify orderId matches orders.id

**Expected Response:** Status 200, body.data.orderId === expected ordersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-INVOICES_PAYMENTS-052: Verify payments linked to invoices via GET

| Field | Value |
|-------|-------|
| **Module** | INVOICES_PAYMENTS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/payments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/payments/{id}
2. Verify invoiceId matches invoices.id

**Expected Response:** Status 200, body.data.invoiceId === expected invoicesId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-TASKS_COMMENTS-053: Verify comments linked to tasks via GET

| Field | Value |
|-------|-------|
| **Module** | TASKS_COMMENTS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/comments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/comments/{id}
2. Verify parentId matches tasks.id

**Expected Response:** Status 200, body.data.parentId === expected tasksId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-TICKETS_COMMENTS-054: Verify comments linked to tickets via GET

| Field | Value |
|-------|-------|
| **Module** | TICKETS_COMMENTS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/comments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/comments/{id}
2. Verify parentId matches tickets.id

**Expected Response:** Status 200, body.data.parentId === expected ticketsId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-LEADS_COMMENTS-055: Verify comments linked to leads via GET

| Field | Value |
|-------|-------|
| **Module** | LEADS_COMMENTS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/comments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/comments/{id}
2. Verify parentId matches leads.id

**Expected Response:** Status 200, body.data.parentId === expected leadsId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CUSTOMERS_COMMENTS-056: Verify comments linked to customers via GET

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_COMMENTS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/comments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/comments/{id}
2. Verify parentId matches customers.id

**Expected Response:** Status 200, body.data.parentId === expected customersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-ORDERS_COMMENTS-057: Verify comments linked to orders via GET

| Field | Value |
|-------|-------|
| **Module** | ORDERS_COMMENTS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/comments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/comments/{id}
2. Verify parentId matches orders.id

**Expected Response:** Status 200, body.data.parentId === expected ordersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CONTACTS_ACTIVITIES-058: Verify activities linked to contacts via GET

| Field | Value |
|-------|-------|
| **Module** | CONTACTS_ACTIVITIES |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/activities/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/activities/{id}
2. Verify contactId matches contacts.id

**Expected Response:** Status 200, body.data.contactId === expected contactsId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-USERS_TASKS-059: Verify tasks linked to users via GET

| Field | Value |
|-------|-------|
| **Module** | USERS_TASKS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/tasks/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/tasks/{id}
2. Verify assignee matches users.id

**Expected Response:** Status 200, body.data.assignee === expected usersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-USERS_TICKETS-060: Verify tickets linked to users via GET

| Field | Value |
|-------|-------|
| **Module** | USERS_TICKETS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/tickets/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/tickets/{id}
2. Verify assignee matches users.id

**Expected Response:** Status 200, body.data.assignee === expected usersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-USERS_LEADS-061: Verify leads linked to users via GET

| Field | Value |
|-------|-------|
| **Module** | USERS_LEADS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/leads/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/leads/{id}
2. Verify ownerId matches users.id

**Expected Response:** Status 200, body.data.ownerId === expected usersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-LEADS_OPPORTUNITIES-062: Verify opportunities linked to leads via GET

| Field | Value |
|-------|-------|
| **Module** | LEADS_OPPORTUNITIES |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/opportunities/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/opportunities/{id}
2. Verify leadId matches leads.id

**Expected Response:** Status 200, body.data.leadId === expected leadsId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CAMPAIGNS_LEADS-063: Verify leads linked to campaigns via GET

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS_LEADS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/leads/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/leads/{id}
2. Verify campaignId matches campaigns.id

**Expected Response:** Status 200, body.data.campaignId === expected campaignsId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-PRODUCTS_QUOTES-064: Verify quotes linked to products via GET

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS_QUOTES |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/quotes/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/quotes/{id}
2. Verify productId matches products.id

**Expected Response:** Status 200, body.data.productId === expected productsId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-PRODUCTS_ORDERS-065: Verify orders linked to products via GET

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS_ORDERS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/orders/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/orders/{id}
2. Verify productId matches products.id

**Expected Response:** Status 200, body.data.productId === expected productsId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CONTACTS_LEADS-066: Verify leads linked to contacts via GET

| Field | Value |
|-------|-------|
| **Module** | CONTACTS_LEADS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/leads/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/leads/{id}
2. Verify contactId matches contacts.id

**Expected Response:** Status 200, body.data.contactId === expected contactsId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-USERS_MEETINGS-067: Verify meetings linked to users via GET

| Field | Value |
|-------|-------|
| **Module** | USERS_MEETINGS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/meetings/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/meetings/{id}
2. Verify organizerId matches users.id

**Expected Response:** Status 200, body.data.organizerId === expected usersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-USERS_CALENDAREVENTS-068: Verify calendarEvents linked to users via GET

| Field | Value |
|-------|-------|
| **Module** | USERS_CALENDAREVENTS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/calendarEvents/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/calendarEvents/{id}
2. Verify userId matches users.id

**Expected Response:** Status 200, body.data.userId === expected usersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-CUSTOMERS_SHIPMENTS-069: Verify shipments linked to customers via GET

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS_SHIPMENTS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/shipments/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/shipments/{id}
2. Verify customerId matches customers.id

**Expected Response:** Status 200, body.data.customerId === expected customersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-LEADS_TASKS-070: Verify tasks linked to leads via GET

| Field | Value |
|-------|-------|
| **Module** | LEADS_TASKS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/tasks/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/tasks/{id}
2. Verify leadId matches leads.id

**Expected Response:** Status 200, body.data.leadId === expected leadsId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-TICKETS_TASKS-071: Verify tasks linked to tickets via GET

| Field | Value |
|-------|-------|
| **Module** | TICKETS_TASKS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/tasks/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/tasks/{id}
2. Verify ticketId matches tickets.id

**Expected Response:** Status 200, body.data.ticketId === expected ticketsId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-USERS_NOTIFICATIONS-072: Verify notifications linked to users via GET

| Field | Value |
|-------|-------|
| **Module** | USERS_NOTIFICATIONS |
| **Sub Module** | Cross-Resource Read-Verify |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/notifications/{id}` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; both resources exist

**Test Data:** ${parent}Id, ${child}Id, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/notifications/{id}
2. Verify userId matches users.id

**Expected Response:** Status 200, body.data.userId === expected usersId

**Expected DB State:** No DB change

**Expected Business Result:** Link relationship verified via read

**Cleanup:** None

**Tags:** `integration,cross-resource,read`

---
### Integration-SALES-073: Create Lead (source=WEBSITE)

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Standard) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Lead (source=WEBSITE)
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 1/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-074: Assign Lead to Sales Rep

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Standard) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Assign Lead to Sales Rep
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 2/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-075: Convert Lead to Customer

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Standard) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Convert Lead to Customer
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 3/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-076: Create Opportunity (stage=Proposal)

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Standard) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Opportunity (stage=Proposal)
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 4/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-077: Create Quote with line items

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Standard) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Quote with line items
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 5/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-078: Create Order linked to Customer

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Standard) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Order linked to Customer
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 6/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-079: Create Invoice linked to Order

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Standard) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Invoice linked to Order
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 7/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-080: Record UPI Payment against Invoice

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Standard) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Record UPI Payment against Invoice
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 8/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-081: Create Lead (source=REFERRAL)

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Referral Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Lead (source=REFERRAL)
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 1/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-082: Assign Lead to Sales Rep

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Referral Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Assign Lead to Sales Rep
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 2/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-083: Convert Lead to Customer

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Referral Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Convert Lead to Customer
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 3/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-084: Create Opportunity (stage=Proposal)

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Referral Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Opportunity (stage=Proposal)
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 4/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-085: Create Quote with line items

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Referral Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Quote with line items
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 5/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-086: Create Order linked to Customer

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Referral Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Order linked to Customer
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 6/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-087: Create Invoice linked to Order

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Referral Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Invoice linked to Order
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 7/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-088: Record CARD Payment against Invoice

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Referral Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Record CARD Payment against Invoice
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 8/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-089: Create Lead (source=PARTNER)

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Partner Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Lead (source=PARTNER)
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 1/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-090: Assign Lead to Sales Rep

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Partner Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Assign Lead to Sales Rep
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 2/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-091: Convert Lead to Customer

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Partner Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Convert Lead to Customer
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 3/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-092: Create Opportunity (stage=Proposal)

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Partner Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Opportunity (stage=Proposal)
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 4/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-093: Create Quote with line items

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Partner Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Quote with line items
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 5/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-094: Create Order linked to Customer

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Partner Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Order linked to Customer
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 6/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-095: Create Invoice linked to Order

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Partner Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create Invoice linked to Order
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 7/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SALES-096: Record BANK_TRANSFER Payment against Invoice

| Field | Value |
|-------|-------|
| **Module** | SALES |
| **Sub Module** | Lead-to-Payment (Partner Flow) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; previous step data chained

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Record BANK_TRANSFER Payment against Invoice
2. Chain data from previous step

**Expected Response:** Status 2xx, data passes to next step

**Expected DB State:** DB updated per flow

**Expected Business Result:** Sales process step 8/8 complete

**Cleanup:** Rollback all if needed

**Tags:** `integration,sales`

---
### Integration-SUPPORT-097: Create HIGH BUG ticket, add comment, escalate

| Field | Value |
|-------|-------|
| **Module** | SUPPORT |
| **Sub Module** | Ticket Flow (HIGH/BUG) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Create ticket with priority=HIGH category=BUG
2. Add comment to ticket
3. Escalate ticket
4. Get timeline

**Expected Response:** All operations succeed, timeline shows all events

**Expected DB State:** Ticket, comments, escalation entries in DB

**Expected Business Result:** Support flow complete

**Cleanup:** Cleanup

**Tags:** `integration,support`

---
### Integration-SUPPORT-098: Create MEDIUM FEATURE_REQUEST ticket, add comment, escalate

| Field | Value |
|-------|-------|
| **Module** | SUPPORT |
| **Sub Module** | Ticket Flow (MEDIUM/FEATURE_REQUEST) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Create ticket with priority=MEDIUM category=FEATURE_REQUEST
2. Add comment to ticket
3. Escalate ticket
4. Get timeline

**Expected Response:** All operations succeed, timeline shows all events

**Expected DB State:** Ticket, comments, escalation entries in DB

**Expected Business Result:** Support flow complete

**Cleanup:** Cleanup

**Tags:** `integration,support`

---
### Integration-SUPPORT-099: Create CRITICAL ACCOUNT ticket, add comment, escalate

| Field | Value |
|-------|-------|
| **Module** | SUPPORT |
| **Sub Module** | Ticket Flow (CRITICAL/ACCOUNT) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Create ticket with priority=CRITICAL category=ACCOUNT
2. Add comment to ticket
3. Escalate ticket
4. Get timeline

**Expected Response:** All operations succeed, timeline shows all events

**Expected DB State:** Ticket, comments, escalation entries in DB

**Expected Business Result:** Support flow complete

**Cleanup:** Cleanup

**Tags:** `integration,support`

---
### Integration-SUPPORT-100: Create LOW BILLING ticket, add comment, escalate

| Field | Value |
|-------|-------|
| **Module** | SUPPORT |
| **Sub Module** | Ticket Flow (LOW/BILLING) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Create ticket with priority=LOW category=BILLING
2. Add comment to ticket
3. Escalate ticket
4. Get timeline

**Expected Response:** All operations succeed, timeline shows all events

**Expected DB State:** Ticket, comments, escalation entries in DB

**Expected Business Result:** Support flow complete

**Cleanup:** Cleanup

**Tags:** `integration,support`

---
### Integration-SUPPORT-101: Create HIGH TECHNICAL ticket, add comment, escalate

| Field | Value |
|-------|-------|
| **Module** | SUPPORT |
| **Sub Module** | Ticket Flow (HIGH/TECHNICAL) |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Create ticket with priority=HIGH category=TECHNICAL
2. Add comment to ticket
3. Escalate ticket
4. Get timeline

**Expected Response:** All operations succeed, timeline shows all events

**Expected DB State:** Ticket, comments, escalation entries in DB

**Expected Business Result:** Support flow complete

**Cleanup:** Cleanup

**Tags:** `integration,support`

---
### Integration-DASHBOARD-102: Create resource then verify totalCustomers reflects change

| Field | Value |
|-------|-------|
| **Module** | DASHBOARD |
| **Sub Module** | Dashboard Data Consistency |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/dashboard + Create customer` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; initial dashboard state known

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Get dashboard before (baseline)
2. Perform: Create customer
3. Get dashboard after
4. Compare totalCustomers values

**Expected Response:** Dashboard totalCustomers increments by 1

**Expected DB State:** DB and dashboard consistent

**Expected Business Result:** Dashboard reflects real-time data

**Cleanup:** Cleanup

**Tags:** `integration,dashboard`

---
### Integration-DASHBOARD-103: Create resource then verify totalLeads reflects change

| Field | Value |
|-------|-------|
| **Module** | DASHBOARD |
| **Sub Module** | Dashboard Data Consistency |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/dashboard + Create lead` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; initial dashboard state known

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Get dashboard before (baseline)
2. Perform: Create lead
3. Get dashboard after
4. Compare totalLeads values

**Expected Response:** Dashboard totalLeads increments by 1

**Expected DB State:** DB and dashboard consistent

**Expected Business Result:** Dashboard reflects real-time data

**Cleanup:** Cleanup

**Tags:** `integration,dashboard`

---
### Integration-DASHBOARD-104: Create resource then verify totalRevenue reflects change

| Field | Value |
|-------|-------|
| **Module** | DASHBOARD |
| **Sub Module** | Dashboard Data Consistency |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/dashboard + Create order` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; initial dashboard state known

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Get dashboard before (baseline)
2. Perform: Create order
3. Get dashboard after
4. Compare totalRevenue values

**Expected Response:** Dashboard totalRevenue increments by 1

**Expected DB State:** DB and dashboard consistent

**Expected Business Result:** Dashboard reflects real-time data

**Cleanup:** Cleanup

**Tags:** `integration,dashboard`

---
### Integration-DASHBOARD-105: Create resource then verify openTickets reflects change

| Field | Value |
|-------|-------|
| **Module** | DASHBOARD |
| **Sub Module** | Dashboard Data Consistency |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/dashboard + Create open ticket` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; initial dashboard state known

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Get dashboard before (baseline)
2. Perform: Create open ticket
3. Get dashboard after
4. Compare openTickets values

**Expected Response:** Dashboard openTickets increments by 1

**Expected DB State:** DB and dashboard consistent

**Expected Business Result:** Dashboard reflects real-time data

**Cleanup:** Cleanup

**Tags:** `integration,dashboard`

---
### Integration-DASHBOARD-106: Create resource then verify pendingTasks reflects change

| Field | Value |
|-------|-------|
| **Module** | DASHBOARD |
| **Sub Module** | Dashboard Data Consistency |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/dashboard + Create task` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; initial dashboard state known

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Get dashboard before (baseline)
2. Perform: Create task
3. Get dashboard after
4. Compare pendingTasks values

**Expected Response:** Dashboard pendingTasks increments by 1

**Expected DB State:** DB and dashboard consistent

**Expected Business Result:** Dashboard reflects real-time data

**Cleanup:** Cleanup

**Tags:** `integration,dashboard`

---
### Integration-LIFECYCLE-107: POST /api/leads, assign, convert, verify customer created

| Field | Value |
|-------|-------|
| **Module** | LIFECYCLE |
| **Sub Module** | Lead lifecycle Integration |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST/GET/PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; initial data seeded

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute multi-step lifecycle for leads
2. Verify state at each step

**Expected Response:** All steps complete successfully

**Expected DB State:** DB state transitions correct

**Expected Business Result:** Lifecycle flow verified

**Cleanup:** Cleanup all resources

**Tags:** `integration,lifecycle`

---
### Integration-LIFECYCLE-108: POST /api/tasks, assign, close, verify completedDate

| Field | Value |
|-------|-------|
| **Module** | LIFECYCLE |
| **Sub Module** | Task lifecycle Integration |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST/GET/PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; initial data seeded

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute multi-step lifecycle for tasks
2. Verify state at each step

**Expected Response:** All steps complete successfully

**Expected DB State:** DB state transitions correct

**Expected Business Result:** Lifecycle flow verified

**Cleanup:** Cleanup all resources

**Tags:** `integration,lifecycle`

---
### Integration-LIFECYCLE-109: POST /api/tickets, assign, escalate, close, verify timeline

| Field | Value |
|-------|-------|
| **Module** | LIFECYCLE |
| **Sub Module** | Ticket lifecycle Integration |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST/GET/PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; initial data seeded

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute multi-step lifecycle for tickets
2. Verify state at each step

**Expected Response:** All steps complete successfully

**Expected DB State:** DB state transitions correct

**Expected Business Result:** Lifecycle flow verified

**Cleanup:** Cleanup all resources

**Tags:** `integration,lifecycle`

---
### Integration-LIFECYCLE-110: POST /api/orders, create shipment, create invoice, record payment

| Field | Value |
|-------|-------|
| **Module** | LIFECYCLE |
| **Sub Module** | Order lifecycle Integration |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST/GET/PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; initial data seeded

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute multi-step lifecycle for orders
2. Verify state at each step

**Expected Response:** All steps complete successfully

**Expected DB State:** DB state transitions correct

**Expected Business Result:** Lifecycle flow verified

**Cleanup:** Cleanup all resources

**Tags:** `integration,lifecycle`

---
### Integration-LIFECYCLE-111: POST /api/invoices, record payment, verify status change

| Field | Value |
|-------|-------|
| **Module** | LIFECYCLE |
| **Sub Module** | Invoice lifecycle Integration |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST/GET/PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; initial data seeded

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute multi-step lifecycle for invoices
2. Verify state at each step

**Expected Response:** All steps complete successfully

**Expected DB State:** DB state transitions correct

**Expected Business Result:** Lifecycle flow verified

**Cleanup:** Cleanup all resources

**Tags:** `integration,lifecycle`

---
### Integration-LIFECYCLE-112: POST /api/users, assign role, assign dept, update, verify

| Field | Value |
|-------|-------|
| **Module** | LIFECYCLE |
| **Sub Module** | User lifecycle Integration |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST/GET/PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; initial data seeded

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute multi-step lifecycle for users
2. Verify state at each step

**Expected Response:** All steps complete successfully

**Expected DB State:** DB state transitions correct

**Expected Business Result:** Lifecycle flow verified

**Cleanup:** Cleanup all resources

**Tags:** `integration,lifecycle`

---
### Integration-LIFECYCLE-113: POST /api/campaigns, associate leads, update status, verify

| Field | Value |
|-------|-------|
| **Module** | LIFECYCLE |
| **Sub Module** | Campaign lifecycle Integration |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST/GET/PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; initial data seeded

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute multi-step lifecycle for campaigns
2. Verify state at each step

**Expected Response:** All steps complete successfully

**Expected DB State:** DB state transitions correct

**Expected Business Result:** Lifecycle flow verified

**Cleanup:** Cleanup all resources

**Tags:** `integration,lifecycle`

---
### Integration-LIFECYCLE-114: POST /api/opportunities, update stage, create quote, verify

| Field | Value |
|-------|-------|
| **Module** | LIFECYCLE |
| **Sub Module** | Opportunity lifecycle Integration |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `varies` |
| **Method** | POST/GET/PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; initial data seeded

**Test Data:** test data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute multi-step lifecycle for opportunities
2. Verify state at each step

**Expected Response:** All steps complete successfully

**Expected DB State:** DB state transitions correct

**Expected Business Result:** Lifecycle flow verified

**Cleanup:** Cleanup all resources

**Tags:** `integration,lifecycle`

---
### Integration-ATTACH-115: Upload file then verify user notified

| Field | Value |
|-------|-------|
| **Module** | ATTACH |
| **Sub Module** | File-Notification Flow |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/attachments/upload then GET /api/notifications` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test file, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Upload file via POST /api/attachments/upload
2. Verify attachment created
3. Check user notifications for upload confirmation

**Expected Response:** Status 201 for upload, notification present

**Expected DB State:** File saved, notification created

**Expected Business Result:** Upload triggers notification

**Cleanup:** Delete attachment

**Tags:** `integration,attachment`

---
### Integration-CROSS-116: Get customers list then get contacts for first customer

| Field | Value |
|-------|-------|
| **Module** | CROSS |
| **Sub Module** | Cross-Resource Listing |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/customers then GET /api/customers/{id}/contacts` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; multiple customers exist

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/customers?size=1
2. Capture first customer ID
3. GET /api/customers/{id}/contacts
4. Verify contacts belong to that customer

**Expected Response:** Contacts filtered by customerId match

**Expected DB State:** No DB change

**Expected Business Result:** Nested listing works correctly

**Cleanup:** None

**Tags:** `integration,cross,listing`

---
### Integration-CROSS-117: Create order with non-existent customerId (orphan allowed)

| Field | Value |
|-------|-------|
| **Module** | CROSS |
| **Sub Module** | Orphan Record Creation |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/...` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** non-existent UUID, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create order with non-existent customerId (orphan allowed)
2. Verify resource created despite missing parent

**Expected Response:** Status 201 (no FK enforcement)

**Expected DB State:** Orphan resource created in DB

**Expected Business Result:** No cascade constraints enforced

**Cleanup:** Delete created resource

**Tags:** `integration,orphan`

---
### Integration-CROSS-118: Create invoice with non-existent orderId (orphan allowed)

| Field | Value |
|-------|-------|
| **Module** | CROSS |
| **Sub Module** | Orphan Record Creation |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/...` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** non-existent UUID, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create invoice with non-existent orderId (orphan allowed)
2. Verify resource created despite missing parent

**Expected Response:** Status 201 (no FK enforcement)

**Expected DB State:** Orphan resource created in DB

**Expected Business Result:** No cascade constraints enforced

**Cleanup:** Delete created resource

**Tags:** `integration,orphan`

---
### Integration-CROSS-119: Create contact with non-existent customerId (orphan allowed)

| Field | Value |
|-------|-------|
| **Module** | CROSS |
| **Sub Module** | Orphan Record Creation |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/...` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** non-existent UUID, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create contact with non-existent customerId (orphan allowed)
2. Verify resource created despite missing parent

**Expected Response:** Status 201 (no FK enforcement)

**Expected DB State:** Orphan resource created in DB

**Expected Business Result:** No cascade constraints enforced

**Cleanup:** Delete created resource

**Tags:** `integration,orphan`

---
### Integration-CROSS-120: Create payment with non-existent invoiceId (orphan allowed)

| Field | Value |
|-------|-------|
| **Module** | CROSS |
| **Sub Module** | Orphan Record Creation |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/...` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** non-existent UUID, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create payment with non-existent invoiceId (orphan allowed)
2. Verify resource created despite missing parent

**Expected Response:** Status 201 (no FK enforcement)

**Expected DB State:** Orphan resource created in DB

**Expected Business Result:** No cascade constraints enforced

**Cleanup:** Delete created resource

**Tags:** `integration,orphan`

---
### Integration-CROSS-121: Create ticket with non-existent customerId (orphan allowed)

| Field | Value |
|-------|-------|
| **Module** | CROSS |
| **Sub Module** | Orphan Record Creation |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/...` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** non-existent UUID, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create ticket with non-existent customerId (orphan allowed)
2. Verify resource created despite missing parent

**Expected Response:** Status 201 (no FK enforcement)

**Expected DB State:** Orphan resource created in DB

**Expected Business Result:** No cascade constraints enforced

**Cleanup:** Delete created resource

**Tags:** `integration,orphan`

---
### Integration-CROSS-122: Create opportunity with non-existent customerId (orphan allowed)

| Field | Value |
|-------|-------|
| **Module** | CROSS |
| **Sub Module** | Orphan Record Creation |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/...` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** non-existent UUID, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create opportunity with non-existent customerId (orphan allowed)
2. Verify resource created despite missing parent

**Expected Response:** Status 201 (no FK enforcement)

**Expected DB State:** Orphan resource created in DB

**Expected Business Result:** No cascade constraints enforced

**Cleanup:** Delete created resource

**Tags:** `integration,orphan`

---
### Integration-CROSS-123: Create shipment with non-existent orderId (orphan allowed)

| Field | Value |
|-------|-------|
| **Module** | CROSS |
| **Sub Module** | Orphan Record Creation |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/...` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** non-existent UUID, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create shipment with non-existent orderId (orphan allowed)
2. Verify resource created despite missing parent

**Expected Response:** Status 201 (no FK enforcement)

**Expected DB State:** Orphan resource created in DB

**Expected Business Result:** No cascade constraints enforced

**Cleanup:** Delete created resource

**Tags:** `integration,orphan`

---
### Integration-CROSS-124: Create comment with non-existent parentId (orphan allowed)

| Field | Value |
|-------|-------|
| **Module** | CROSS |
| **Sub Module** | Orphan Record Creation |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/...` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** non-existent UUID, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Create comment with non-existent parentId (orphan allowed)
2. Verify resource created despite missing parent

**Expected Response:** Status 201 (no FK enforcement)

**Expected DB State:** Orphan resource created in DB

**Expected Business Result:** No cascade constraints enforced

**Cleanup:** Delete created resource

**Tags:** `integration,orphan`

---
### Integration-BULK-125: Bulk delete customers after verifying related contacts survive

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk Cross-Resource |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/bulk` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; data exists

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Bulk delete customers after verifying related contacts survive
2. Verify state across resources

**Expected Response:** Bulk operation succeeds, related resources unaffected

**Expected DB State:** Correct DB state after bulk op

**Expected Business Result:** Bulk cross-resource integrity maintained

**Cleanup:** Cleanup

**Tags:** `integration,bulk`

---
### Integration-BULK-126: Bulk update tasks after closing related tickets

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk Cross-Resource |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/bulk` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; data exists

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Bulk update tasks after closing related tickets
2. Verify state across resources

**Expected Response:** Bulk operation succeeds, related resources unaffected

**Expected DB State:** Correct DB state after bulk op

**Expected Business Result:** Bulk cross-resource integrity maintained

**Cleanup:** Cleanup

**Tags:** `integration,bulk`

---
### Integration-BULK-127: Bulk update lead statuses then verify opportunity counts

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk Cross-Resource |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/bulk` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; data exists

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Bulk update lead statuses then verify opportunity counts
2. Verify state across resources

**Expected Response:** Bulk operation succeeds, related resources unaffected

**Expected DB State:** Correct DB state after bulk op

**Expected Business Result:** Bulk cross-resource integrity maintained

**Cleanup:** Cleanup

**Tags:** `integration,bulk`

---
### Integration-BULK-128: Bulk reassign tickets from one user to another

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk Cross-Resource |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/bulk` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; data exists

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute: Bulk reassign tickets from one user to another
2. Verify state across resources

**Expected Response:** Bulk operation succeeds, related resources unaffected

**Expected DB State:** Correct DB state after bulk op

**Expected Business Result:** Bulk cross-resource integrity maintained

**Cleanup:** Cleanup

**Tags:** `integration,bulk`

---
### Integration-CUSTOMERS-129: Get full-profile for customers and verify nested associations

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | customers Full-Profile Integration |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/customers/{id}/full-profile` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; customers with related data exists

**Test Data:** customersId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/customers/{id}/full-profile
2. Verify all nested associations present

**Expected Response:** Status 200, nested data arrays valid

**Expected DB State:** No DB change

**Expected Business Result:** Full-profile aggregation works

**Cleanup:** None

**Tags:** `integration,fullprofile`

---
### Integration-LEADS-130: Get full-profile for leads and verify nested associations

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | leads Full-Profile Integration |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/leads/{id}/full-profile` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; leads with related data exists

**Test Data:** leadsId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/leads/{id}/full-profile
2. Verify all nested associations present

**Expected Response:** Status 200, nested data arrays valid

**Expected DB State:** No DB change

**Expected Business Result:** Full-profile aggregation works

**Cleanup:** None

**Tags:** `integration,fullprofile`

---
### Integration-ORDERS-131: Get full-profile for orders and verify nested associations

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | orders Full-Profile Integration |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/orders/{id}/full-profile` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; orders with related data exists

**Test Data:** ordersId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/orders/{id}/full-profile
2. Verify all nested associations present

**Expected Response:** Status 200, nested data arrays valid

**Expected DB State:** No DB change

**Expected Business Result:** Full-profile aggregation works

**Cleanup:** None

**Tags:** `integration,fullprofile`

---
### Integration-INVOICES-132: Get full-profile for invoices and verify nested associations

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | invoices Full-Profile Integration |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/invoices/{id}/full-profile` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; invoices with related data exists

**Test Data:** invoicesId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/invoices/{id}/full-profile
2. Verify all nested associations present

**Expected Response:** Status 200, nested data arrays valid

**Expected DB State:** No DB change

**Expected Business Result:** Full-profile aggregation works

**Cleanup:** None

**Tags:** `integration,fullprofile`

---
### Integration-TICKETS-133: Get full-profile for tickets and verify nested associations

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | tickets Full-Profile Integration |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/tickets/{id}/full-profile` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; tickets with related data exists

**Test Data:** ticketsId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/tickets/{id}/full-profile
2. Verify all nested associations present

**Expected Response:** Status 200, nested data arrays valid

**Expected DB State:** No DB change

**Expected Business Result:** Full-profile aggregation works

**Cleanup:** None

**Tags:** `integration,fullprofile`

---
### Integration-CUSTOMERS-134: Get timeline for customers and verify chronological order

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | customers Timeline Integration |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/customers/{id}/timeline` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; customers with multiple events

**Test Data:** customersId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/customers/{id}/timeline
2. Verify events sorted chronologically
3. Verify multiple event types present

**Expected Response:** Status 200, data array sorted by date

**Expected DB State:** No DB change

**Expected Business Result:** Timeline correctly aggregated

**Cleanup:** None

**Tags:** `integration,timeline`

---
### Integration-LEADS-135: Get timeline for leads and verify chronological order

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | leads Timeline Integration |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/leads/{id}/timeline` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; leads with multiple events

**Test Data:** leadsId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/leads/{id}/timeline
2. Verify events sorted chronologically
3. Verify multiple event types present

**Expected Response:** Status 200, data array sorted by date

**Expected DB State:** No DB change

**Expected Business Result:** Timeline correctly aggregated

**Cleanup:** None

**Tags:** `integration,timeline`

---
### Integration-TICKETS-136: Get timeline for tickets and verify chronological order

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | tickets Timeline Integration |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `GET /api/tickets/{id}/timeline` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; tickets with multiple events

**Test Data:** ticketsId, accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/tickets/{id}/timeline
2. Verify events sorted chronologically
3. Verify multiple event types present

**Expected Response:** Status 200, data array sorted by date

**Expected DB State:** No DB change

**Expected Business Result:** Timeline correctly aggregated

**Cleanup:** None

**Tags:** `integration,timeline`

---
### Integration-ACTIVITY-137: Create activity, add note to customer, verify both in timeline

| Field | Value |
|-------|-------|
| **Module** | ACTIVITY |
| **Sub Module** | Activity-Note Correlation |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Integration |
| **Endpoint** | `POST /api/activities then POST /api/notes then GET timeline` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; customer exists

**Test Data:** customerId, accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/activities with customerId
2. POST /api/notes with customerId
3. GET /api/customers/{id}/timeline
4. Verify both activity and note in timeline

**Expected Response:** Status 201 for creates, timeline contains both

**Expected DB State:** Activity and note created

**Expected Business Result:** Timeline reflects both activity types

**Cleanup:** Cleanup

**Tags:** `integration,activity,note`

---
