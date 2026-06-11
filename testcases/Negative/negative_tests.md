# Negative Test Suite

Total test cases: 898

---

### Negative-USERS-001: users - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-002: users - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-003: users - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-004: users - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-005: users - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-006: users - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-007: users - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-008: users - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-009: users - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-010: users - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-011: users - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-012: users - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-013: users - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-014: users - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-015: users - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-016: users - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-017: users - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-018: users - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-019: users - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-020: users - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-021: users - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-022: users - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-023: users - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-024: users - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/users with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-025: customers - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-026: customers - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-027: customers - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-028: customers - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-029: customers - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-030: customers - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-031: customers - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-032: customers - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-033: customers - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-034: customers - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-035: customers - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-036: customers - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-037: customers - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-038: customers - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-039: customers - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-040: customers - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-041: customers - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-042: customers - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-043: customers - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-044: customers - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-045: customers - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-046: customers - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-047: customers - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CUSTOMERS-048: customers - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-049: contacts - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-050: contacts - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-051: contacts - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-052: contacts - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-053: contacts - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-054: contacts - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-055: contacts - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-056: contacts - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-057: contacts - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-058: contacts - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-059: contacts - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-060: contacts - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-061: contacts - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-062: contacts - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-063: contacts - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-064: contacts - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-065: contacts - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-066: contacts - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-067: contacts - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-068: contacts - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-069: contacts - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-070: contacts - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-071: contacts - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CONTACTS-072: contacts - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/contacts with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-073: addresses - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-074: addresses - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-075: addresses - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-076: addresses - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-077: addresses - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-078: addresses - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-079: addresses - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-080: addresses - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-081: addresses - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-082: addresses - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-083: addresses - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-084: addresses - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-085: addresses - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-086: addresses - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-087: addresses - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-088: addresses - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-089: addresses - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-090: addresses - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-091: addresses - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-092: addresses - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-093: addresses - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-094: addresses - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-095: addresses - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ADDRESSES-096: addresses - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/addresses` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/addresses with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-097: leads - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-098: leads - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-099: leads - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-100: leads - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-101: leads - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-102: leads - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-103: leads - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-104: leads - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-105: leads - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-106: leads - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-107: leads - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-108: leads - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-109: leads - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-110: leads - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-111: leads - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-112: leads - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-113: leads - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-114: leads - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-115: leads - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-116: leads - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-117: leads - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-118: leads - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-119: leads - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-LEADS-120: leads - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-121: opportunities - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-122: opportunities - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-123: opportunities - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-124: opportunities - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-125: opportunities - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-126: opportunities - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-127: opportunities - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-128: opportunities - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-129: opportunities - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-130: opportunities - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-131: opportunities - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-132: opportunities - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-133: opportunities - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-134: opportunities - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-135: opportunities - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-136: opportunities - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-137: opportunities - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-138: opportunities - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-139: opportunities - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-140: opportunities - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-141: opportunities - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-142: opportunities - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-143: opportunities - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-OPPORTUNITIES-144: opportunities - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/opportunities with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-145: products - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-146: products - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-147: products - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-148: products - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-149: products - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-150: products - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-151: products - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-152: products - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-153: products - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-154: products - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-155: products - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-156: products - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-157: products - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-158: products - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-159: products - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-160: products - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-161: products - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-162: products - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-163: products - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-164: products - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-165: products - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-166: products - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-167: products - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PRODUCTS-168: products - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/products with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-169: quotes - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-170: quotes - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-171: quotes - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-172: quotes - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-173: quotes - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-174: quotes - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-175: quotes - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-176: quotes - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-177: quotes - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-178: quotes - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-179: quotes - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-180: quotes - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-181: quotes - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-182: quotes - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-183: quotes - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-184: quotes - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-185: quotes - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-186: quotes - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-187: quotes - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-188: quotes - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-189: quotes - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-190: quotes - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-191: quotes - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-QUOTES-192: quotes - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/quotes with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-193: orders - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-194: orders - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-195: orders - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-196: orders - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-197: orders - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-198: orders - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-199: orders - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-200: orders - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-201: orders - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-202: orders - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-203: orders - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-204: orders - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-205: orders - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-206: orders - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-207: orders - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-208: orders - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-209: orders - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-210: orders - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-211: orders - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-212: orders - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-213: orders - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-214: orders - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-215: orders - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ORDERS-216: orders - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-217: shipments - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-218: shipments - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-219: shipments - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-220: shipments - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-221: shipments - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-222: shipments - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-223: shipments - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-224: shipments - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-225: shipments - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-226: shipments - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-227: shipments - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-228: shipments - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-229: shipments - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-230: shipments - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-231: shipments - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-232: shipments - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-233: shipments - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-234: shipments - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-235: shipments - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-236: shipments - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-237: shipments - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-238: shipments - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-239: shipments - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-SHIPMENTS-240: shipments - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/shipments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/shipments with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-241: invoices - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-242: invoices - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-243: invoices - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-244: invoices - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-245: invoices - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-246: invoices - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-247: invoices - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-248: invoices - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-249: invoices - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-250: invoices - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-251: invoices - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-252: invoices - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-253: invoices - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-254: invoices - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-255: invoices - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-256: invoices - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-257: invoices - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-258: invoices - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-259: invoices - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-260: invoices - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-261: invoices - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-262: invoices - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-263: invoices - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-INVOICES-264: invoices - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-265: payments - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-266: payments - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-267: payments - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-268: payments - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-269: payments - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-270: payments - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-271: payments - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-272: payments - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-273: payments - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-274: payments - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-275: payments - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-276: payments - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-277: payments - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-278: payments - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-279: payments - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-280: payments - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-281: payments - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-282: payments - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-283: payments - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-284: payments - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-285: payments - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-286: payments - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-287: payments - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PAYMENTS-288: payments - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-289: tasks - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-290: tasks - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-291: tasks - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-292: tasks - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-293: tasks - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-294: tasks - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-295: tasks - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-296: tasks - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-297: tasks - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-298: tasks - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-299: tasks - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-300: tasks - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-301: tasks - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-302: tasks - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-303: tasks - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-304: tasks - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-305: tasks - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-306: tasks - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-307: tasks - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-308: tasks - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-309: tasks - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-310: tasks - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-311: tasks - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TASKS-312: tasks - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-313: meetings - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-314: meetings - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-315: meetings - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-316: meetings - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-317: meetings - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-318: meetings - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-319: meetings - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-320: meetings - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-321: meetings - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-322: meetings - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-323: meetings - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-324: meetings - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-325: meetings - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-326: meetings - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-327: meetings - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-328: meetings - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-329: meetings - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-330: meetings - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-331: meetings - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-332: meetings - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-333: meetings - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-334: meetings - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-335: meetings - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-MEETINGS-336: meetings - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/meetings` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/meetings with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-337: calendarEvents - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-338: calendarEvents - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-339: calendarEvents - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-340: calendarEvents - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-341: calendarEvents - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-342: calendarEvents - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-343: calendarEvents - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-344: calendarEvents - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-345: calendarEvents - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-346: calendarEvents - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-347: calendarEvents - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-348: calendarEvents - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-349: calendarEvents - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-350: calendarEvents - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-351: calendarEvents - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-352: calendarEvents - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-353: calendarEvents - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-354: calendarEvents - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-355: calendarEvents - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-356: calendarEvents - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-357: calendarEvents - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-358: calendarEvents - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-359: calendarEvents - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CALENDAREVENTS-360: calendarEvents - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/calendarEvents` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/calendarEvents with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-361: tickets - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-362: tickets - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-363: tickets - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-364: tickets - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-365: tickets - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-366: tickets - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-367: tickets - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-368: tickets - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-369: tickets - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-370: tickets - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-371: tickets - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-372: tickets - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-373: tickets - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-374: tickets - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-375: tickets - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-376: tickets - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-377: tickets - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-378: tickets - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-379: tickets - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-380: tickets - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-381: tickets - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-382: tickets - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-383: tickets - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TICKETS-384: tickets - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-385: activities - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-386: activities - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-387: activities - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-388: activities - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-389: activities - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-390: activities - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-391: activities - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-392: activities - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-393: activities - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-394: activities - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-395: activities - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-396: activities - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-397: activities - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-398: activities - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-399: activities - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-400: activities - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-401: activities - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-402: activities - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-403: activities - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-404: activities - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-405: activities - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-406: activities - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-407: activities - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ACTIVITIES-408: activities - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/activities with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-409: notes - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-410: notes - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-411: notes - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-412: notes - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-413: notes - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-414: notes - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-415: notes - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-416: notes - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-417: notes - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-418: notes - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-419: notes - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-420: notes - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-421: notes - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-422: notes - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-423: notes - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-424: notes - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-425: notes - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-426: notes - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-427: notes - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-428: notes - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-429: notes - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-430: notes - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-431: notes - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTES-432: notes - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notes with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-433: campaigns - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-434: campaigns - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-435: campaigns - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-436: campaigns - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-437: campaigns - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-438: campaigns - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-439: campaigns - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-440: campaigns - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-441: campaigns - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-442: campaigns - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-443: campaigns - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-444: campaigns - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-445: campaigns - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-446: campaigns - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-447: campaigns - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-448: campaigns - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-449: campaigns - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-450: campaigns - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-451: campaigns - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-452: campaigns - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-453: campaigns - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-454: campaigns - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-455: campaigns - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-CAMPAIGNS-456: campaigns - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/campaigns with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-457: emailTemplates - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-458: emailTemplates - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-459: emailTemplates - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-460: emailTemplates - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-461: emailTemplates - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-462: emailTemplates - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-463: emailTemplates - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-464: emailTemplates - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-465: emailTemplates - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-466: emailTemplates - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-467: emailTemplates - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-468: emailTemplates - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-469: emailTemplates - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-470: emailTemplates - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-471: emailTemplates - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-472: emailTemplates - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-473: emailTemplates - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-474: emailTemplates - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-475: emailTemplates - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-476: emailTemplates - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-477: emailTemplates - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-478: emailTemplates - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-479: emailTemplates - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-EMAILTEMPLATES-480: emailTemplates - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/emailTemplates` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/emailTemplates with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-481: notifications - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-482: notifications - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-483: notifications - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-484: notifications - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-485: notifications - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-486: notifications - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-487: notifications - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-488: notifications - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-489: notifications - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-490: notifications - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-491: notifications - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-492: notifications - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-493: notifications - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-494: notifications - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-495: notifications - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-496: notifications - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-497: notifications - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-498: notifications - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-499: notifications - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-500: notifications - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-501: notifications - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-502: notifications - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-503: notifications - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-NOTIFICATIONS-504: notifications - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/notifications` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/notifications with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-505: comments - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-506: comments - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-507: comments - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-508: comments - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-509: comments - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-510: comments - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-511: comments - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-512: comments - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-513: comments - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-514: comments - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-515: comments - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-516: comments - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-517: comments - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-518: comments - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-519: comments - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-520: comments - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-521: comments - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-522: comments - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-523: comments - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-524: comments - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-525: comments - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-526: comments - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-527: comments - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-COMMENTS-528: comments - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/comments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/comments with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-529: roles - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-530: roles - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-531: roles - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-532: roles - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-533: roles - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-534: roles - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-535: roles - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-536: roles - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-537: roles - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-538: roles - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-539: roles - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-540: roles - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-541: roles - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-542: roles - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-543: roles - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-544: roles - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-545: roles - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-546: roles - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-547: roles - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-548: roles - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-549: roles - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-550: roles - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-551: roles - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ROLES-552: roles - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/roles with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-553: permissions - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-554: permissions - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-555: permissions - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-556: permissions - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-557: permissions - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-558: permissions - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-559: permissions - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-560: permissions - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-561: permissions - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-562: permissions - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-563: permissions - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-564: permissions - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-565: permissions - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-566: permissions - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-567: permissions - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-568: permissions - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-569: permissions - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-570: permissions - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-571: permissions - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-572: permissions - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-573: permissions - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-574: permissions - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-575: permissions - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-PERMISSIONS-576: permissions - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/permissions` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/permissions with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-577: departments - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-578: departments - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-579: departments - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-580: departments - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-581: departments - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-582: departments - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-583: departments - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-584: departments - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-585: departments - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-586: departments - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-587: departments - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-588: departments - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-589: departments - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-590: departments - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-591: departments - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-592: departments - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-593: departments - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-594: departments - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-595: departments - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-596: departments - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-597: departments - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-598: departments - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-599: departments - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-DEPARTMENTS-600: departments - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/departments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/departments with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-601: teams - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-602: teams - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-603: teams - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-604: teams - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-605: teams - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-606: teams - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-607: teams - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-608: teams - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-609: teams - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-610: teams - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-611: teams - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-612: teams - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-613: teams - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-614: teams - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-615: teams - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-616: teams - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-617: teams - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-618: teams - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-619: teams - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-620: teams - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-621: teams - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-622: teams - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-623: teams - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-TEAMS-624: teams - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/teams` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/teams with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-625: attachments - Missing required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Missing required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-626: attachments - Empty string in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Empty string in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-627: attachments - Null value in required field returns 422

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Null value in required field returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-628: attachments - Invalid email format returns 422

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Invalid email format returns 422
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-629: attachments - Number in string field (wrong type)

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Number in string field (wrong type)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-630: attachments - Extremely long string (10K chars)

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Extremely long string (10K chars)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-631: attachments - SQL injection in name field

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with SQL injection in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-632: attachments - XSS script tag in name field

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with XSS script tag in name field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-633: attachments - Duplicate submission (same payload twice)

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Duplicate submission (same payload twice)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-634: attachments - GET non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with GET non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-635: attachments - DELETE non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with DELETE non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-636: attachments - PUT on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with PUT on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-637: attachments - PATCH on non-existent resource returns 404

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with PATCH on non-existent resource returns 404
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-638: attachments - Empty request body {}

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Empty request body {}
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-639: attachments - Malformed JSON (missing brace) returns parse error

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Malformed JSON (missing brace) returns parse error
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-640: attachments - Array instead of object in body

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Array instead of object in body
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-641: attachments - Negative numbers in numeric fields

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Negative numbers in numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-642: attachments - Zero in required numeric fields

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Zero in required numeric fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-643: attachments - Special characters in email field

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Special characters in email field
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-644: attachments - Unicode control characters in name

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Unicode control characters in name
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-645: attachments - HTML tags in text fields

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with HTML tags in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-646: attachments - JavaScript in text fields

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with JavaScript in text fields
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-647: attachments - Very large nested payload (1MB+)

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Very large nested payload (1MB+)
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-ATTACHMENTS-648: attachments - Unexpected deeply nested structure

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | Input Validation Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/attachments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken, invalid data

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Send POST /api/attachments with Unexpected deeply nested structure
2. Verify error response

**Expected Response:** Status 400/422 with error description

**Expected DB State:** No DB change

**Expected Business Result:** Invalid input rejected

**Cleanup:** None

**Tags:** `negative,input`

---
### Negative-USERS-649: users - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/users/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-USERS-650: users - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/users/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/users with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-USERS-651: users - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/users/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/users with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-CUSTOMERS-652: customers - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/customers/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-CUSTOMERS-653: customers - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/customers/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/customers with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-CUSTOMERS-654: customers - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/customers/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/customers with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-CONTACTS-655: contacts - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/contacts/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-CONTACTS-656: contacts - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/contacts/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/contacts with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-CONTACTS-657: contacts - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/contacts/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/contacts with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ADDRESSES-658: addresses - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/addresses/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ADDRESSES-659: addresses - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/addresses/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/addresses with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ADDRESSES-660: addresses - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/addresses/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/addresses with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-LEADS-661: leads - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/leads/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-LEADS-662: leads - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/leads/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/leads with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-LEADS-663: leads - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/leads/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/leads with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-OPPORTUNITIES-664: opportunities - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/opportunities/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-OPPORTUNITIES-665: opportunities - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/opportunities/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/opportunities with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-OPPORTUNITIES-666: opportunities - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/opportunities/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/opportunities with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-PRODUCTS-667: products - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/products/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-PRODUCTS-668: products - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/products/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/products with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-PRODUCTS-669: products - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/products/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/products with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-QUOTES-670: quotes - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/quotes/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-QUOTES-671: quotes - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/quotes/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/quotes with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-QUOTES-672: quotes - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/quotes/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/quotes with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ORDERS-673: orders - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/orders/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ORDERS-674: orders - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/orders/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/orders with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ORDERS-675: orders - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/orders/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/orders with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-SHIPMENTS-676: shipments - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/shipments/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-SHIPMENTS-677: shipments - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/shipments/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/shipments with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-SHIPMENTS-678: shipments - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/shipments/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/shipments with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-INVOICES-679: invoices - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/invoices/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-INVOICES-680: invoices - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/invoices/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/invoices with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-INVOICES-681: invoices - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/invoices/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/invoices with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-PAYMENTS-682: payments - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/payments/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-PAYMENTS-683: payments - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/payments/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/payments with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-PAYMENTS-684: payments - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/payments/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/payments with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-TASKS-685: tasks - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/tasks/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-TASKS-686: tasks - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/tasks/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/tasks with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-TASKS-687: tasks - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/tasks/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/tasks with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-MEETINGS-688: meetings - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/meetings/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-MEETINGS-689: meetings - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/meetings/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/meetings with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-MEETINGS-690: meetings - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | MEETINGS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/meetings/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/meetings with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-CALENDAREVENTS-691: calendarEvents - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/calendarEvents/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-CALENDAREVENTS-692: calendarEvents - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/calendarEvents/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/calendarEvents with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-CALENDAREVENTS-693: calendarEvents - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | CALENDAREVENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/calendarEvents/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/calendarEvents with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-TICKETS-694: tickets - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/tickets/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-TICKETS-695: tickets - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/tickets/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/tickets with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-TICKETS-696: tickets - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/tickets/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/tickets with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ACTIVITIES-697: activities - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/activities/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ACTIVITIES-698: activities - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/activities/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/activities with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ACTIVITIES-699: activities - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | ACTIVITIES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/activities/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/activities with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-NOTES-700: notes - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/notes/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-NOTES-701: notes - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/notes/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/notes with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-NOTES-702: notes - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | NOTES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/notes/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/notes with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-CAMPAIGNS-703: campaigns - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/campaigns/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-CAMPAIGNS-704: campaigns - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/campaigns/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/campaigns with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-CAMPAIGNS-705: campaigns - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | CAMPAIGNS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/campaigns/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/campaigns with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-EMAILTEMPLATES-706: emailTemplates - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/emailTemplates/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-EMAILTEMPLATES-707: emailTemplates - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/emailTemplates/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/emailTemplates with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-EMAILTEMPLATES-708: emailTemplates - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | EMAILTEMPLATES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/emailTemplates/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/emailTemplates with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-NOTIFICATIONS-709: notifications - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/notifications/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-NOTIFICATIONS-710: notifications - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/notifications/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/notifications with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-NOTIFICATIONS-711: notifications - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | NOTIFICATIONS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/notifications/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/notifications with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-COMMENTS-712: comments - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/comments/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-COMMENTS-713: comments - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/comments/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/comments with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-COMMENTS-714: comments - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | COMMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/comments/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/comments with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ROLES-715: roles - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/roles/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ROLES-716: roles - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/roles/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/roles with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ROLES-717: roles - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | ROLES |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/roles/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/roles with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-PERMISSIONS-718: permissions - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/permissions/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-PERMISSIONS-719: permissions - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/permissions/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/permissions with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-PERMISSIONS-720: permissions - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | PERMISSIONS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/permissions/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/permissions with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-DEPARTMENTS-721: departments - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/departments/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-DEPARTMENTS-722: departments - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/departments/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/departments with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-DEPARTMENTS-723: departments - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | DEPARTMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/departments/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/departments with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-TEAMS-724: teams - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/teams/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-TEAMS-725: teams - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/teams/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/teams with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-TEAMS-726: teams - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | TEAMS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/teams/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/teams with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ATTACHMENTS-727: attachments - GET with invalid UUID returns 404

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/${resource}/invalid-uuid-12345` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/attachments/invalid-uuid-12345

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** Invalid path handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ATTACHMENTS-728: attachments - DELETE non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `DELETE /api/attachments/00000000-0000-0000-0000-000000000000` |
| **Method** | DELETE |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. DELETE /api/attachments with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** DELETE on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-ATTACHMENTS-729: attachments - PUT on non-existent returns 404

| Field | Value |
|-------|-------|
| **Module** | ATTACHMENTS |
| **Sub Module** | CRUD Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `PUT /api/attachments/00000000-0000-0000-0000-000000000000` |
| **Method** | PUT |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. PUT /api/attachments with non-existent UUID

**Expected Response:** Status 404

**Expected DB State:** No DB change

**Expected Business Result:** PUT on missing handled

**Cleanup:** None

**Tags:** `negative,crud`

---
### Negative-AUTH-730: Login with empty email returns 400

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Login with empty email returns 400
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-731: Login with empty password returns 400

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Login with empty password returns 400
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-732: Login with both empty returns 400

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Login with both empty returns 400
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-733: Login with SQL injection in email

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Login with SQL injection in email
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-734: Login with extremely long email (1000 chars)

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Login with extremely long email (1000 chars)
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-735: Login with unicode in email

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Login with unicode in email
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-736: Refresh with expired token returns 401

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/refresh-token` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Refresh with expired token returns 401
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-737: Refresh with random string returns 401

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/refresh-token` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Refresh with random string returns 401
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-738: Refresh with null returns 401

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/refresh-token` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Refresh with null returns 401
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-739: Refresh with empty string returns 401

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/refresh-token` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Refresh with empty string returns 401
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-740: Change password with weak password (<6 chars) returns 422

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/change-password` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Change password with weak password (<6 chars) returns 422
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-741: Change password without current password returns 400

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/change-password` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Change password without current password returns 400
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-742: Change password with wrong current returns 400

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/change-password` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Change password with wrong current returns 400
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-743: Change password with empty new password returns 400

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/change-password` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Change password with empty new password returns 400
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-744: Forgot password with invalid email format

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/forgot-password` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Forgot password with invalid email format
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-745: Forgot password with SQL injection email

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/forgot-password` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Forgot password with SQL injection email
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-746: Reset password with tampered token returns 400

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/reset-password` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Reset password with tampered token returns 400
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-747: Reset password with empty token returns 400

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/reset-password` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Reset password with empty token returns 400
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-748: Reset password with short password returns 422

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/reset-password` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Reset password with short password returns 422
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-749: Reset password with expired token returns 400

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/reset-password` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Reset password with expired token returns 400
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-750: Access protected endpoint without token returns 401

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Access protected endpoint without token returns 401
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-751: Access protected endpoint with expired token returns 401

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Access protected endpoint with expired token returns 401
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-752: Access protected endpoint with malformed token returns 401

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Access protected endpoint with malformed token returns 401
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-753: Access protected endpoint with empty Bearer returns 401

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Access protected endpoint with empty Bearer returns 401
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-754: Access protected endpoint with token in wrong format returns 401

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Access protected endpoint with token in wrong format returns 401
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-755: Access protected endpoint with null Authorization header

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Access protected endpoint with null Authorization header
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-756: Access protected endpoint with Bearer undefined

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Access protected endpoint with Bearer undefined
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-AUTH-757: Access protected endpoint with Bearer null string

| Field | Value |
|-------|-------|
| **Module** | AUTH |
| **Sub Module** | Authentication Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** invalid data

**Request Headers:** varies

**Steps:**
1. Execute: Access protected endpoint with Bearer null string
2. Verify error response

**Expected Response:** Status 400/401/422

**Expected DB State:** No DB change

**Expected Business Result:** Auth negative handled

**Cleanup:** None

**Tags:** `negative,auth`

---
### Negative-LEADS-758: Convert lead with status=WON returns 400

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/leads/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Convert lead with status=WON returns 400

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-LEADS-759: Convert lead with status=LOST returns 400

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/leads/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Convert lead with status=LOST returns 400

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-LEADS-760: Convert lead with status=DISQUALIFIED returns 400

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/leads/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Convert lead with status=DISQUALIFIED returns 400

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-LEADS-761: Convert non-existent lead returns 404

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/leads/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Convert non-existent lead returns 404

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-LEADS-762: Assign lead with non-existent userId returns 404

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/leads/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Assign lead with non-existent userId returns 404

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-LEADS-763: Assign lead without ownerId returns 400

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/leads/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Assign lead without ownerId returns 400

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-LEADS-764: Merge non-existent source lead returns 404

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/leads/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Merge non-existent source lead returns 404

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-LEADS-765: Merge non-existent target lead returns 404

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/leads/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Merge non-existent target lead returns 404

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-LEADS-766: Merge without targetLeadId returns 400

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/leads/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Merge without targetLeadId returns 400

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-LEADS-767: Merge with same source and target ID (self-merge)

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/leads/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Merge with same source and target ID (self-merge)

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-LEADS-768: Duplicate check on non-existent lead returns 404

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/leads/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Duplicate check on non-existent lead returns 404

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-TASKS-769: Assign task with non-existent userId returns 404

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/tasks/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Assign task with non-existent userId returns 404

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-TASKS-770: Assign task without assignee returns 400

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/tasks/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Assign task without assignee returns 400

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-TASKS-771: Close already closed task (idempotent check)

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/tasks/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Close already closed task (idempotent check)

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-TASKS-772: Get comments for non-existent task returns 404

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/tasks/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Get comments for non-existent task returns 404

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-TICKETS-773: Escalate non-existent ticket returns 404

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/tickets/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Escalate non-existent ticket returns 404

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-TICKETS-774: Get timeline for non-existent ticket returns 404

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/tickets/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Get timeline for non-existent ticket returns 404

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-TICKETS-775: Get comments for non-existent ticket returns 404

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/tickets/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Get comments for non-existent ticket returns 404

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-ORDERS-776: Create order with negative total returns 400/422

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/orders/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Create order with negative total returns 400/422

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-ORDERS-777: Create order with zero total returns 400/422

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/orders/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Create order with zero total returns 400/422

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-ORDERS-778: Create order with empty items array returns 400/422

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/orders/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Create order with empty items array returns 400/422

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-INVOICES-779: Create invoice with negative total returns 400/422

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/invoices/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Create invoice with negative total returns 400/422

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-INVOICES-780: Create invoice with past due date

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/invoices/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Create invoice with past due date

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-PAYMENTS-781: Record payment with negative amount returns 400/422

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/payments/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Record payment with negative amount returns 400/422

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-PAYMENTS-782: Record payment with zero amount returns 400/422

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/payments/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Record payment with zero amount returns 400/422

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-PAYMENTS-783: Record payment with non-existent invoiceId (orphan ok)

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/payments/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Record payment with non-existent invoiceId (orphan ok)

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-OPPORTUNITIES-784: Create opportunity with negative amount returns 400/422

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/opportunities/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Create opportunity with negative amount returns 400/422

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-OPPORTUNITIES-785: Create opportunity with amount=0

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/opportunities/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Create opportunity with amount=0

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-OPPORTUNITIES-786: Create opportunity with probability < 0

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/opportunities/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Create opportunity with probability < 0

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-OPPORTUNITIES-787: Create opportunity with probability > 100

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Business Logic Negative |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Negative |
| **Endpoint** | `/api/opportunities/...` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** test data

**Request Headers:** varies

**Steps:**
1. Execute: Create opportunity with probability > 100

**Expected Response:** Expected error status (400/404/422)

**Expected DB State:** No unintended DB change

**Expected Business Result:** Business negative handled

**Cleanup:** None

**Tags:** `negative,business`

---
### Negative-PAGINATION-788: Negative page number (-1)

| Field | Value |
|-------|-------|
| **Module** | PAGINATION |
| **Sub Module** | Pagination Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with invalid pagination

**Expected Response:** System handles gracefully (no crash)

**Expected DB State:** No DB change

**Expected Business Result:** Pagination negative handled

**Cleanup:** None

**Tags:** `negative,pagination`

---
### Negative-PAGINATION-789: Zero page number (0)

| Field | Value |
|-------|-------|
| **Module** | PAGINATION |
| **Sub Module** | Pagination Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with invalid pagination

**Expected Response:** System handles gracefully (no crash)

**Expected DB State:** No DB change

**Expected Business Result:** Pagination negative handled

**Cleanup:** None

**Tags:** `negative,pagination`

---
### Negative-PAGINATION-790: Negative size (-1)

| Field | Value |
|-------|-------|
| **Module** | PAGINATION |
| **Sub Module** | Pagination Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with invalid pagination

**Expected Response:** System handles gracefully (no crash)

**Expected DB State:** No DB change

**Expected Business Result:** Pagination negative handled

**Cleanup:** None

**Tags:** `negative,pagination`

---
### Negative-PAGINATION-791: Zero size (0)

| Field | Value |
|-------|-------|
| **Module** | PAGINATION |
| **Sub Module** | Pagination Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with invalid pagination

**Expected Response:** System handles gracefully (no crash)

**Expected DB State:** No DB change

**Expected Business Result:** Pagination negative handled

**Cleanup:** None

**Tags:** `negative,pagination`

---
### Negative-PAGINATION-792: Extremely large page (999999)

| Field | Value |
|-------|-------|
| **Module** | PAGINATION |
| **Sub Module** | Pagination Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with invalid pagination

**Expected Response:** System handles gracefully (no crash)

**Expected DB State:** No DB change

**Expected Business Result:** Pagination negative handled

**Cleanup:** None

**Tags:** `negative,pagination`

---
### Negative-PAGINATION-793: Non-numeric page string ("abc")

| Field | Value |
|-------|-------|
| **Module** | PAGINATION |
| **Sub Module** | Pagination Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with invalid pagination

**Expected Response:** System handles gracefully (no crash)

**Expected DB State:** No DB change

**Expected Business Result:** Pagination negative handled

**Cleanup:** None

**Tags:** `negative,pagination`

---
### Negative-PAGINATION-794: Extremely large size (999999) capped to 100

| Field | Value |
|-------|-------|
| **Module** | PAGINATION |
| **Sub Module** | Pagination Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with invalid pagination

**Expected Response:** System handles gracefully (no crash)

**Expected DB State:** No DB change

**Expected Business Result:** Pagination negative handled

**Cleanup:** None

**Tags:** `negative,pagination`

---
### Negative-PAGINATION-795: Invalid sort field "xyzzy"

| Field | Value |
|-------|-------|
| **Module** | PAGINATION |
| **Sub Module** | Pagination Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with invalid pagination

**Expected Response:** System handles gracefully (no crash)

**Expected DB State:** No DB change

**Expected Business Result:** Pagination negative handled

**Cleanup:** None

**Tags:** `negative,pagination`

---
### Negative-PAGINATION-796: Invalid order value "invalid"

| Field | Value |
|-------|-------|
| **Module** | PAGINATION |
| **Sub Module** | Pagination Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with invalid pagination

**Expected Response:** System handles gracefully (no crash)

**Expected DB State:** No DB change

**Expected Business Result:** Pagination negative handled

**Cleanup:** None

**Tags:** `negative,pagination`

---
### Negative-PAGINATION-797: page with null query param

| Field | Value |
|-------|-------|
| **Module** | PAGINATION |
| **Sub Module** | Pagination Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with invalid pagination

**Expected Response:** System handles gracefully (no crash)

**Expected DB State:** No DB change

**Expected Business Result:** Pagination negative handled

**Cleanup:** None

**Tags:** `negative,pagination`

---
### Negative-PAGINATION-798: size with null query param

| Field | Value |
|-------|-------|
| **Module** | PAGINATION |
| **Sub Module** | Pagination Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with invalid pagination

**Expected Response:** System handles gracefully (no crash)

**Expected DB State:** No DB change

**Expected Business Result:** Pagination negative handled

**Cleanup:** None

**Tags:** `negative,pagination`

---
### Negative-PAGINATION-799: Negative page on nested resource list

| Field | Value |
|-------|-------|
| **Module** | PAGINATION |
| **Sub Module** | Pagination Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with invalid pagination

**Expected Response:** System handles gracefully (no crash)

**Expected DB State:** No DB change

**Expected Business Result:** Pagination negative handled

**Cleanup:** None

**Tags:** `negative,pagination`

---
### Negative-BULK-800: Bulk delete with empty ids array returns 400

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk Operations Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/bulk/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute negative bulk scenario

**Expected Response:** Status 400 or handled gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Bulk negative handled

**Cleanup:** None

**Tags:** `negative,bulk`

---
### Negative-BULK-801: Bulk update without data object

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk Operations Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/bulk/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute negative bulk scenario

**Expected Response:** Status 400 or handled gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Bulk negative handled

**Cleanup:** None

**Tags:** `negative,bulk`

---
### Negative-BULK-802: Bulk operation with invalid action string

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk Operations Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/bulk/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute negative bulk scenario

**Expected Response:** Status 400 or handled gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Bulk negative handled

**Cleanup:** None

**Tags:** `negative,bulk`

---
### Negative-BULK-803: Bulk delete on non-existent resource type

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk Operations Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/bulk/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute negative bulk scenario

**Expected Response:** Status 400 or handled gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Bulk negative handled

**Cleanup:** None

**Tags:** `negative,bulk`

---
### Negative-BULK-804: Bulk delete with null ids

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk Operations Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/bulk/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute negative bulk scenario

**Expected Response:** Status 400 or handled gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Bulk negative handled

**Cleanup:** None

**Tags:** `negative,bulk`

---
### Negative-BULK-805: Bulk with huge ids array (10000 elements)

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk Operations Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/bulk/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute negative bulk scenario

**Expected Response:** Status 400 or handled gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Bulk negative handled

**Cleanup:** None

**Tags:** `negative,bulk`

---
### Negative-BULK-806: Bulk with mixed valid and invalid IDs

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk Operations Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/bulk/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute negative bulk scenario

**Expected Response:** Status 400 or handled gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Bulk negative handled

**Cleanup:** None

**Tags:** `negative,bulk`

---
### Negative-BULK-807: Bulk with duplicate IDs in array

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk Operations Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/bulk/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. Execute negative bulk scenario

**Expected Response:** Status 400 or handled gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Bulk negative handled

**Cleanup:** None

**Tags:** `negative,bulk`

---
### Negative-FILTER-808: Extremely long search string (10000 chars)

| Field | Value |
|-------|-------|
| **Module** | FILTER |
| **Sub Module** | Filter/Search Negative |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users?search=INJECTION` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with problematic filter

**Expected Response:** System handles gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Filter negative handled

**Cleanup:** None

**Tags:** `negative,filter`

---
### Negative-FILTER-809: Special regex characters in search (.+*?^${}()|[])

| Field | Value |
|-------|-------|
| **Module** | FILTER |
| **Sub Module** | Filter/Search Negative |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users?search=INJECTION` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with problematic filter

**Expected Response:** System handles gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Filter negative handled

**Cleanup:** None

**Tags:** `negative,filter`

---
### Negative-FILTER-810: search with only whitespace

| Field | Value |
|-------|-------|
| **Module** | FILTER |
| **Sub Module** | Filter/Search Negative |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users?search=INJECTION` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with problematic filter

**Expected Response:** System handles gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Filter negative handled

**Cleanup:** None

**Tags:** `negative,filter`

---
### Negative-FILTER-811: status with invalid enum value

| Field | Value |
|-------|-------|
| **Module** | FILTER |
| **Sub Module** | Filter/Search Negative |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users?search=INJECTION` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with problematic filter

**Expected Response:** System handles gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Filter negative handled

**Cleanup:** None

**Tags:** `negative,filter`

---
### Negative-FILTER-812: filter with combined invalid values

| Field | Value |
|-------|-------|
| **Module** | FILTER |
| **Sub Module** | Filter/Search Negative |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users?search=INJECTION` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with problematic filter

**Expected Response:** System handles gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Filter negative handled

**Cleanup:** None

**Tags:** `negative,filter`

---
### Negative-FILTER-813: extremely long query string (>8000 chars)

| Field | Value |
|-------|-------|
| **Module** | FILTER |
| **Sub Module** | Filter/Search Negative |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users?search=INJECTION` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with problematic filter

**Expected Response:** System handles gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Filter negative handled

**Cleanup:** None

**Tags:** `negative,filter`

---
### Negative-FILTER-814: SQL injection in query parameter

| Field | Value |
|-------|-------|
| **Module** | FILTER |
| **Sub Module** | Filter/Search Negative |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users?search=INJECTION` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with problematic filter

**Expected Response:** System handles gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Filter negative handled

**Cleanup:** None

**Tags:** `negative,filter`

---
### Negative-FILTER-815: XSS in search parameter

| Field | Value |
|-------|-------|
| **Module** | FILTER |
| **Sub Module** | Filter/Search Negative |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users?search=INJECTION` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with problematic filter

**Expected Response:** System handles gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Filter negative handled

**Cleanup:** None

**Tags:** `negative,filter`

---
### Negative-FILTER-816: Unicode RTL override in search

| Field | Value |
|-------|-------|
| **Module** | FILTER |
| **Sub Module** | Filter/Search Negative |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users?search=INJECTION` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with problematic filter

**Expected Response:** System handles gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Filter negative handled

**Cleanup:** None

**Tags:** `negative,filter`

---
### Negative-FILTER-817: Binary data in search parameter

| Field | Value |
|-------|-------|
| **Module** | FILTER |
| **Sub Module** | Filter/Search Negative |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users?search=INJECTION` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send request with problematic filter

**Expected Response:** System handles gracefully

**Expected DB State:** No DB change

**Expected Business Result:** Filter negative handled

**Cleanup:** None

**Tags:** `negative,filter`

---
### Negative-USERS-818: users - PUT on list endpoint

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/users (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-USERS-819: users - PATCH on list endpoint

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PATCH to /api/users (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-USERS-820: users - DELETE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/users (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-USERS-821: users - OPTIONS on list endpoint

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send OPTIONS to /api/users (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-USERS-822: users - TRACE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send TRACE to /api/users (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-CUSTOMERS-823: customers - PUT on list endpoint

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/customers (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-CUSTOMERS-824: customers - PATCH on list endpoint

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PATCH to /api/customers (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-CUSTOMERS-825: customers - DELETE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/customers (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-CUSTOMERS-826: customers - OPTIONS on list endpoint

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send OPTIONS to /api/customers (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-CUSTOMERS-827: customers - TRACE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send TRACE to /api/customers (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-CONTACTS-828: contacts - PUT on list endpoint

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/contacts` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/contacts (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-CONTACTS-829: contacts - PATCH on list endpoint

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/contacts` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PATCH to /api/contacts (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-CONTACTS-830: contacts - DELETE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/contacts` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/contacts (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-CONTACTS-831: contacts - OPTIONS on list endpoint

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/contacts` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send OPTIONS to /api/contacts (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-CONTACTS-832: contacts - TRACE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | CONTACTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/contacts` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send TRACE to /api/contacts (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-ADDRESSES-833: addresses - PUT on list endpoint

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/addresses` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/addresses (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-ADDRESSES-834: addresses - PATCH on list endpoint

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/addresses` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PATCH to /api/addresses (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-ADDRESSES-835: addresses - DELETE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/addresses` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/addresses (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-ADDRESSES-836: addresses - OPTIONS on list endpoint

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/addresses` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send OPTIONS to /api/addresses (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-ADDRESSES-837: addresses - TRACE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | ADDRESSES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/addresses` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send TRACE to /api/addresses (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-LEADS-838: leads - PUT on list endpoint

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/leads (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-LEADS-839: leads - PATCH on list endpoint

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PATCH to /api/leads (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-LEADS-840: leads - DELETE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/leads (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-LEADS-841: leads - OPTIONS on list endpoint

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send OPTIONS to /api/leads (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-LEADS-842: leads - TRACE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send TRACE to /api/leads (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-OPPORTUNITIES-843: opportunities - PUT on list endpoint

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/opportunities` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/opportunities (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-OPPORTUNITIES-844: opportunities - PATCH on list endpoint

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/opportunities` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PATCH to /api/opportunities (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-OPPORTUNITIES-845: opportunities - DELETE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/opportunities` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/opportunities (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-OPPORTUNITIES-846: opportunities - OPTIONS on list endpoint

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/opportunities` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send OPTIONS to /api/opportunities (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-OPPORTUNITIES-847: opportunities - TRACE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | OPPORTUNITIES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/opportunities` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send TRACE to /api/opportunities (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-PRODUCTS-848: products - PUT on list endpoint

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/products` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/products (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-PRODUCTS-849: products - PATCH on list endpoint

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/products` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PATCH to /api/products (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-PRODUCTS-850: products - DELETE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/products` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/products (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-PRODUCTS-851: products - OPTIONS on list endpoint

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/products` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send OPTIONS to /api/products (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-PRODUCTS-852: products - TRACE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | PRODUCTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/products` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send TRACE to /api/products (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-QUOTES-853: quotes - PUT on list endpoint

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/quotes` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/quotes (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-QUOTES-854: quotes - PATCH on list endpoint

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/quotes` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PATCH to /api/quotes (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-QUOTES-855: quotes - DELETE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/quotes` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/quotes (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-QUOTES-856: quotes - OPTIONS on list endpoint

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/quotes` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send OPTIONS to /api/quotes (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-QUOTES-857: quotes - TRACE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | QUOTES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/quotes` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send TRACE to /api/quotes (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-ORDERS-858: orders - PUT on list endpoint

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/orders (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-ORDERS-859: orders - PATCH on list endpoint

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PATCH to /api/orders (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-ORDERS-860: orders - DELETE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/orders (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-ORDERS-861: orders - OPTIONS on list endpoint

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send OPTIONS to /api/orders (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-ORDERS-862: orders - TRACE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send TRACE to /api/orders (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-SHIPMENTS-863: shipments - PUT on list endpoint

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/shipments` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/shipments (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-SHIPMENTS-864: shipments - PATCH on list endpoint

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/shipments` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PATCH to /api/shipments (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-SHIPMENTS-865: shipments - DELETE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/shipments` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/shipments (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-SHIPMENTS-866: shipments - OPTIONS on list endpoint

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/shipments` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send OPTIONS to /api/shipments (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-SHIPMENTS-867: shipments - TRACE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | SHIPMENTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/shipments` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send TRACE to /api/shipments (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-INVOICES-868: invoices - PUT on list endpoint

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/invoices` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/invoices (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-INVOICES-869: invoices - PATCH on list endpoint

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/invoices` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PATCH to /api/invoices (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-INVOICES-870: invoices - DELETE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/invoices` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/invoices (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-INVOICES-871: invoices - OPTIONS on list endpoint

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/invoices` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send OPTIONS to /api/invoices (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-INVOICES-872: invoices - TRACE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/invoices` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send TRACE to /api/invoices (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-PAYMENTS-873: payments - PUT on list endpoint

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/payments` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PUT to /api/payments (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-PAYMENTS-874: payments - PATCH on list endpoint

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/payments` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send PATCH to /api/payments (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-PAYMENTS-875: payments - DELETE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/payments` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send DELETE to /api/payments (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-PAYMENTS-876: payments - OPTIONS on list endpoint

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/payments` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send OPTIONS to /api/payments (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-PAYMENTS-877: payments - TRACE on list endpoint

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Method Not Allowed |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `GET /api/payments` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send TRACE to /api/payments (list)
2. Verify error response

**Expected Response:** Status 405 Method Not Allowed

**Expected DB State:** No DB change

**Expected Business Result:** Method not allowed handled

**Cleanup:** None

**Tags:** `negative,method`

---
### Negative-CONTENT-878: POST with Content-Type: text/plain

| Field | Value |
|-------|-------|
| **Module** | CONTENT |
| **Sub Module** | Content-Type Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:text/plain,Authorization:Bearer {token}

**Steps:**
1. Send POST with Content-Type: text/plain

**Expected Response:** Status 415 Unsupported Media Type or 200

**Expected DB State:** No DB change

**Expected Business Result:** Content-Type handling verified

**Cleanup:** None

**Tags:** `negative,content-type`

---
### Negative-CONTENT-879: POST with Content-Type: application/xml

| Field | Value |
|-------|-------|
| **Module** | CONTENT |
| **Sub Module** | Content-Type Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/xml,Authorization:Bearer {token}

**Steps:**
1. Send POST with Content-Type: application/xml

**Expected Response:** Status 415 Unsupported Media Type or 200

**Expected DB State:** No DB change

**Expected Business Result:** Content-Type handling verified

**Cleanup:** None

**Tags:** `negative,content-type`

---
### Negative-CONTENT-880: POST with Content-Type: text/html

| Field | Value |
|-------|-------|
| **Module** | CONTENT |
| **Sub Module** | Content-Type Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:text/html,Authorization:Bearer {token}

**Steps:**
1. Send POST with Content-Type: text/html

**Expected Response:** Status 415 Unsupported Media Type or 200

**Expected DB State:** No DB change

**Expected Business Result:** Content-Type handling verified

**Cleanup:** None

**Tags:** `negative,content-type`

---
### Negative-CONTENT-881: POST with Content-Type: multipart/form-data

| Field | Value |
|-------|-------|
| **Module** | CONTENT |
| **Sub Module** | Content-Type Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:multipart/form-data,Authorization:Bearer {token}

**Steps:**
1. Send POST with Content-Type: multipart/form-data

**Expected Response:** Status 415 Unsupported Media Type or 200

**Expected DB State:** No DB change

**Expected Business Result:** Content-Type handling verified

**Cleanup:** None

**Tags:** `negative,content-type`

---
### Negative-CONTENT-882: POST with Content-Type: application/x-www-form-urlencoded

| Field | Value |
|-------|-------|
| **Module** | CONTENT |
| **Sub Module** | Content-Type Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/x-www-form-urlencoded,Authorization:Bearer {token}

**Steps:**
1. Send POST with Content-Type: application/x-www-form-urlencoded

**Expected Response:** Status 415 Unsupported Media Type or 200

**Expected DB State:** No DB change

**Expected Business Result:** Content-Type handling verified

**Cleanup:** None

**Tags:** `negative,content-type`

---
### Negative-USERS-883: users status=INVALID_STATUS should be rejected

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with invalid status value INVALID_STATUS

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-USERS-884: users role=INVALID_ROLE should be rejected

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with invalid role value INVALID_ROLE

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-USERS-885: users department=INVALID_DEPT should be rejected

| Field | Value |
|-------|-------|
| **Module** | USERS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with invalid department value INVALID_DEPT

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-CUSTOMERS-886: customers status=INVALID_STATUS should be rejected

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with invalid status value INVALID_STATUS

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-CUSTOMERS-887: customers source=INVALID_SOURCE should be rejected

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with invalid source value INVALID_SOURCE

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-CUSTOMERS-888: customers industry=NONEXISTENT_INDUSTRY should be rejected

| Field | Value |
|-------|-------|
| **Module** | CUSTOMERS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with invalid industry value NONEXISTENT_INDUSTRY

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-LEADS-889: leads status=INVALID_LEAD_STATUS should be rejected

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/leads with invalid status value INVALID_LEAD_STATUS

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-LEADS-890: leads source=INVALID_LEAD_SOURCE should be rejected

| Field | Value |
|-------|-------|
| **Module** | LEADS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/leads with invalid source value INVALID_LEAD_SOURCE

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-ORDERS-891: orders status=INVALID_ORDER_STATUS should be rejected

| Field | Value |
|-------|-------|
| **Module** | ORDERS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/orders with invalid status value INVALID_ORDER_STATUS

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-INVOICES-892: invoices status=INVALID_INV_STATUS should be rejected

| Field | Value |
|-------|-------|
| **Module** | INVOICES |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/invoices with invalid status value INVALID_INV_STATUS

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-TICKETS-893: tickets status=INVALID_TICKET_STATUS should be rejected

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tickets with invalid status value INVALID_TICKET_STATUS

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-TICKETS-894: tickets priority=INVALID_PRIORITY should be rejected

| Field | Value |
|-------|-------|
| **Module** | TICKETS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tickets with invalid priority value INVALID_PRIORITY

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-TASKS-895: tasks status=INVALID_TASK_STATUS should be rejected

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tasks with invalid status value INVALID_TASK_STATUS

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-TASKS-896: tasks priority=INVALID_PRIORITY should be rejected

| Field | Value |
|-------|-------|
| **Module** | TASKS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tasks with invalid priority value INVALID_PRIORITY

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-PAYMENTS-897: payments mode=INVALID_PAYMENT_MODE should be rejected

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/payments with invalid mode value INVALID_PAYMENT_MODE

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
### Negative-PAYMENTS-898: payments status=INVALID_PAYMENT_STATUS should be rejected

| Field | Value |
|-------|-------|
| **Module** | PAYMENTS |
| **Sub Module** | Enum Negative |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Negative |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** accessToken

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/payments with invalid status value INVALID_PAYMENT_STATUS

**Expected Response:** Status 422 or 400 if validation enforced

**Expected DB State:** No DB change or error state

**Expected Business Result:** Invalid enum rejected

**Cleanup:** None

**Tags:** `negative,enum`

---
