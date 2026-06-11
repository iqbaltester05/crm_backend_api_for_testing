# Security Test Suite

Total test cases: 572

---

### Security-JWT-001: /api/users — Access without token

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access without token on /api/users
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-002: /api/users — Access with expired token

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with expired token on /api/users
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-003: /api/users — Access with tampered token (modified payload)

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with tampered token (modified payload) on /api/users
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-004: /api/users — Access with token signed with wrong secret

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with token signed with wrong secret on /api/users
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-005: /api/users — Access with empty Bearer

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with empty Bearer on /api/users
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-006: /api/users — Access with Bearer null

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Bearer null on /api/users
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-007: /api/users — Access with Bearer "undefined"

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Bearer "undefined" on /api/users
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-008: /api/users — Access with token in URL query param

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with token in URL query param on /api/users
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-009: /api/users — Access with Basic auth instead of Bearer

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Basic auth instead of Bearer on /api/users
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-010: /api/users — Access with multiple Authorization headers

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with multiple Authorization headers on /api/users
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-011: /api/users — Token replay: same token from different IP

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Token replay: same token from different IP on /api/users
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-012: /api/users — JWT alg:none attack

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute JWT alg:none attack on /api/users
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-013: /api/users — JWT alg confusion (HS256 vs RS256)

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute JWT alg confusion (HS256 vs RS256) on /api/users
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-014: /api/customers — Access without token

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access without token on /api/customers
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-015: /api/customers — Access with expired token

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with expired token on /api/customers
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-016: /api/customers — Access with tampered token (modified payload)

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with tampered token (modified payload) on /api/customers
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-017: /api/customers — Access with token signed with wrong secret

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with token signed with wrong secret on /api/customers
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-018: /api/customers — Access with empty Bearer

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with empty Bearer on /api/customers
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-019: /api/customers — Access with Bearer null

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Bearer null on /api/customers
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-020: /api/customers — Access with Bearer "undefined"

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Bearer "undefined" on /api/customers
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-021: /api/customers — Access with token in URL query param

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with token in URL query param on /api/customers
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-022: /api/customers — Access with Basic auth instead of Bearer

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Basic auth instead of Bearer on /api/customers
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-023: /api/customers — Access with multiple Authorization headers

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with multiple Authorization headers on /api/customers
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-024: /api/customers — Token replay: same token from different IP

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Token replay: same token from different IP on /api/customers
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-025: /api/customers — JWT alg:none attack

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute JWT alg:none attack on /api/customers
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-026: /api/customers — JWT alg confusion (HS256 vs RS256)

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute JWT alg confusion (HS256 vs RS256) on /api/customers
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-027: /api/orders — Access without token

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access without token on /api/orders
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-028: /api/orders — Access with expired token

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with expired token on /api/orders
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-029: /api/orders — Access with tampered token (modified payload)

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with tampered token (modified payload) on /api/orders
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-030: /api/orders — Access with token signed with wrong secret

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with token signed with wrong secret on /api/orders
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-031: /api/orders — Access with empty Bearer

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with empty Bearer on /api/orders
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-032: /api/orders — Access with Bearer null

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Bearer null on /api/orders
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-033: /api/orders — Access with Bearer "undefined"

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Bearer "undefined" on /api/orders
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-034: /api/orders — Access with token in URL query param

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with token in URL query param on /api/orders
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-035: /api/orders — Access with Basic auth instead of Bearer

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Basic auth instead of Bearer on /api/orders
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-036: /api/orders — Access with multiple Authorization headers

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with multiple Authorization headers on /api/orders
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-037: /api/orders — Token replay: same token from different IP

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Token replay: same token from different IP on /api/orders
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-038: /api/orders — JWT alg:none attack

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute JWT alg:none attack on /api/orders
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-039: /api/orders — JWT alg confusion (HS256 vs RS256)

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute JWT alg confusion (HS256 vs RS256) on /api/orders
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-040: /api/leads — Access without token

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access without token on /api/leads
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-041: /api/leads — Access with expired token

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with expired token on /api/leads
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-042: /api/leads — Access with tampered token (modified payload)

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with tampered token (modified payload) on /api/leads
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-043: /api/leads — Access with token signed with wrong secret

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with token signed with wrong secret on /api/leads
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-044: /api/leads — Access with empty Bearer

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with empty Bearer on /api/leads
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-045: /api/leads — Access with Bearer null

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Bearer null on /api/leads
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-046: /api/leads — Access with Bearer "undefined"

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Bearer "undefined" on /api/leads
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-047: /api/leads — Access with token in URL query param

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with token in URL query param on /api/leads
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-048: /api/leads — Access with Basic auth instead of Bearer

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Basic auth instead of Bearer on /api/leads
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-049: /api/leads — Access with multiple Authorization headers

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with multiple Authorization headers on /api/leads
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-050: /api/leads — Token replay: same token from different IP

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Token replay: same token from different IP on /api/leads
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-051: /api/leads — JWT alg:none attack

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute JWT alg:none attack on /api/leads
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-052: /api/leads — JWT alg confusion (HS256 vs RS256)

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute JWT alg confusion (HS256 vs RS256) on /api/leads
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-053: /api/tickets — Access without token

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access without token on /api/tickets
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-054: /api/tickets — Access with expired token

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with expired token on /api/tickets
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-055: /api/tickets — Access with tampered token (modified payload)

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with tampered token (modified payload) on /api/tickets
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-056: /api/tickets — Access with token signed with wrong secret

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with token signed with wrong secret on /api/tickets
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-057: /api/tickets — Access with empty Bearer

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with empty Bearer on /api/tickets
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-058: /api/tickets — Access with Bearer null

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Bearer null on /api/tickets
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-059: /api/tickets — Access with Bearer "undefined"

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Bearer "undefined" on /api/tickets
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-060: /api/tickets — Access with token in URL query param

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with token in URL query param on /api/tickets
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-061: /api/tickets — Access with Basic auth instead of Bearer

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Basic auth instead of Bearer on /api/tickets
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-062: /api/tickets — Access with multiple Authorization headers

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with multiple Authorization headers on /api/tickets
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-063: /api/tickets — Token replay: same token from different IP

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Token replay: same token from different IP on /api/tickets
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-064: /api/tickets — JWT alg:none attack

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute JWT alg:none attack on /api/tickets
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-065: /api/tickets — JWT alg confusion (HS256 vs RS256)

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute JWT alg confusion (HS256 vs RS256) on /api/tickets
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-066: /api/tasks — Access without token

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access without token on /api/tasks
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-067: /api/tasks — Access with expired token

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with expired token on /api/tasks
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-068: /api/tasks — Access with tampered token (modified payload)

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with tampered token (modified payload) on /api/tasks
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-069: /api/tasks — Access with token signed with wrong secret

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with token signed with wrong secret on /api/tasks
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-070: /api/tasks — Access with empty Bearer

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with empty Bearer on /api/tasks
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-071: /api/tasks — Access with Bearer null

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Bearer null on /api/tasks
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-072: /api/tasks — Access with Bearer "undefined"

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Bearer "undefined" on /api/tasks
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-073: /api/tasks — Access with token in URL query param

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with token in URL query param on /api/tasks
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-074: /api/tasks — Access with Basic auth instead of Bearer

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with Basic auth instead of Bearer on /api/tasks
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-075: /api/tasks — Access with multiple Authorization headers

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Access with multiple Authorization headers on /api/tasks
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-076: /api/tasks — Token replay: same token from different IP

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute Token replay: same token from different IP on /api/tasks
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-077: /api/tasks — JWT alg:none attack

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute JWT alg:none attack on /api/tasks
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-JWT-078: /api/tasks — JWT alg confusion (HS256 vs RS256)

| Field | Value |
|-------|-------|
| **Module** | JWT |
| **Sub Module** | Token Security |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** crafted tokens

**Request Headers:** varies

**Steps:**
1. Execute JWT alg confusion (HS256 vs RS256) on /api/tasks
2. Verify 401

**Expected Response:** Status 401, error:Unauthorized

**Expected DB State:** No DB access granted

**Expected Business Result:** JWT attack prevented

**Cleanup:** None

**Tags:** `security,jwt`

---
### Security-INJECTION-079: /api/login — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/login
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-080: /api/login — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/login
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-081: /api/login — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/login
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-082: /api/login — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/login
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-083: /api/login — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/login
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-084: /api/login — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/login
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-085: /api/login — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/login
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-086: /api/login — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/login
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-087: /api/login — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/login
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-088: /api/login — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/login` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/login
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-089: /api/users — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/users
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-090: /api/users — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/users
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-091: /api/users — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/users
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-092: /api/users — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/users
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-093: /api/users — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/users
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-094: /api/users — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/users
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-095: /api/users — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/users
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-096: /api/users — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/users
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-097: /api/users — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/users
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-098: /api/users — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/users
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-099: /api/customers — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/customers
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-100: /api/customers — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/customers
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-101: /api/customers — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/customers
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-102: /api/customers — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/customers
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-103: /api/customers — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/customers
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-104: /api/customers — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/customers
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-105: /api/customers — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/customers
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-106: /api/customers — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/customers
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-107: /api/customers — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/customers
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-108: /api/customers — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/customers
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-109: /api/leads — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/leads
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-110: /api/leads — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/leads
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-111: /api/leads — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/leads
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-112: /api/leads — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/leads
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-113: /api/leads — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/leads
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-114: /api/leads — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/leads
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-115: /api/leads — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/leads
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-116: /api/leads — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/leads
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-117: /api/leads — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/leads
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-118: /api/leads — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/leads
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-119: /api/products — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/products
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-120: /api/products — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/products
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-121: /api/products — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/products
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-122: /api/products — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/products
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-123: /api/products — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/products
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-124: /api/products — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/products
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-125: /api/products — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/products
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-126: /api/products — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/products
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-127: /api/products — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/products
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-128: /api/products — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/products
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-129: /api/tasks — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tasks
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-130: /api/tasks — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tasks
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-131: /api/tasks — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tasks
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-132: /api/tasks — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tasks
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-133: /api/tasks — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tasks
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-134: /api/tasks — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tasks
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-135: /api/tasks — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tasks
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-136: /api/tasks — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tasks
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-137: /api/tasks — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tasks
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-138: /api/tasks — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tasks
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-139: /api/tickets — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tickets
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-140: /api/tickets — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tickets
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-141: /api/tickets — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tickets
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-142: /api/tickets — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tickets
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-143: /api/tickets — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tickets
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-144: /api/tickets — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tickets
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-145: /api/tickets — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tickets
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-146: /api/tickets — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tickets
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-147: /api/tickets — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tickets
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-148: /api/tickets — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/tickets
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-149: /api/orders — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/orders
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-150: /api/orders — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/orders
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-151: /api/orders — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/orders
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-152: /api/orders — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/orders
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-153: /api/orders — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/orders
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-154: /api/orders — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/orders
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-155: /api/orders — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/orders
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-156: /api/orders — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/orders
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-157: /api/orders — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/orders
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-158: /api/orders — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/orders
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-159: /api/invoices — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/invoices
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-160: /api/invoices — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/invoices
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-161: /api/invoices — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/invoices
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-162: /api/invoices — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/invoices
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-163: /api/invoices — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/invoices
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-164: /api/invoices — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/invoices
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-165: /api/invoices — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/invoices
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-166: /api/invoices — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/invoices
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-167: /api/invoices — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/invoices
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-168: /api/invoices — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/invoices
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-169: /api/payments — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/payments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-170: /api/payments — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/payments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-171: /api/payments — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/payments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-172: /api/payments — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/payments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-173: /api/payments — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/payments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-174: /api/payments — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/payments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-175: /api/payments — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/payments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-176: /api/payments — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/payments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-177: /api/payments — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/payments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-178: /api/payments — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/payments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-179: /api/contacts — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/contacts
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-180: /api/contacts — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/contacts
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-181: /api/contacts — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/contacts
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-182: /api/contacts — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/contacts
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-183: /api/contacts — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/contacts
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-184: /api/contacts — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/contacts
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-185: /api/contacts — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/contacts
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-186: /api/contacts — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/contacts
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-187: /api/contacts — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/contacts
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-188: /api/contacts — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/contacts
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-189: /api/opportunities — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/opportunities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-190: /api/opportunities — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/opportunities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-191: /api/opportunities — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/opportunities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-192: /api/opportunities — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/opportunities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-193: /api/opportunities — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/opportunities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-194: /api/opportunities — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/opportunities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-195: /api/opportunities — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/opportunities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-196: /api/opportunities — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/opportunities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-197: /api/opportunities — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/opportunities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-198: /api/opportunities — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/opportunities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-199: /api/quotes — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/quotes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-200: /api/quotes — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/quotes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-201: /api/quotes — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/quotes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-202: /api/quotes — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/quotes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-203: /api/quotes — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/quotes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-204: /api/quotes — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/quotes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-205: /api/quotes — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/quotes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-206: /api/quotes — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/quotes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-207: /api/quotes — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/quotes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-208: /api/quotes — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/quotes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-209: /api/shipments — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/shipments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-210: /api/shipments — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/shipments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-211: /api/shipments — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/shipments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-212: /api/shipments — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/shipments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-213: /api/shipments — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/shipments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-214: /api/shipments — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/shipments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-215: /api/shipments — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/shipments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-216: /api/shipments — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/shipments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-217: /api/shipments — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/shipments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-218: /api/shipments — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/shipments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-219: /api/campaigns — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/campaigns
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-220: /api/campaigns — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/campaigns
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-221: /api/campaigns — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/campaigns
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-222: /api/campaigns — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/campaigns
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-223: /api/campaigns — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/campaigns
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-224: /api/campaigns — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/campaigns
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-225: /api/campaigns — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/campaigns
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-226: /api/campaigns — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/campaigns
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-227: /api/campaigns — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/campaigns
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-228: /api/campaigns — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/campaigns
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-229: /api/notes — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/notes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-230: /api/notes — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/notes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-231: /api/notes — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/notes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-232: /api/notes — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/notes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-233: /api/notes — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/notes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-234: /api/notes — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/notes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-235: /api/notes — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/notes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-236: /api/notes — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/notes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-237: /api/notes — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/notes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-238: /api/notes — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/notes
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-239: /api/meetings — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/meetings` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/meetings
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-240: /api/meetings — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/meetings` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/meetings
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-241: /api/meetings — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/meetings` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/meetings
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-242: /api/meetings — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/meetings` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/meetings
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-243: /api/meetings — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/meetings` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/meetings
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-244: /api/meetings — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/meetings` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/meetings
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-245: /api/meetings — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/meetings` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/meetings
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-246: /api/meetings — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/meetings` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/meetings
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-247: /api/meetings — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/meetings` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/meetings
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-248: /api/meetings — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/meetings` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/meetings
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-249: /api/activities — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/activities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-250: /api/activities — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/activities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-251: /api/activities — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/activities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-252: /api/activities — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/activities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-253: /api/activities — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/activities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-254: /api/activities — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/activities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-255: /api/activities — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/activities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-256: /api/activities — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/activities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-257: /api/activities — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/activities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-258: /api/activities — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/activities
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-259: /api/emailTemplates — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/emailTemplates` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/emailTemplates
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-260: /api/emailTemplates — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/emailTemplates` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/emailTemplates
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-261: /api/emailTemplates — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/emailTemplates` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/emailTemplates
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-262: /api/emailTemplates — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/emailTemplates` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/emailTemplates
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-263: /api/emailTemplates — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/emailTemplates` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/emailTemplates
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-264: /api/emailTemplates — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/emailTemplates` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/emailTemplates
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-265: /api/emailTemplates — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/emailTemplates` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/emailTemplates
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-266: /api/emailTemplates — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/emailTemplates` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/emailTemplates
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-267: /api/emailTemplates — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/emailTemplates` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/emailTemplates
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-268: /api/emailTemplates — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/emailTemplates` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/emailTemplates
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-269: /api/teams — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/teams` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/teams
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-270: /api/teams — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/teams` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/teams
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-271: /api/teams — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/teams` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/teams
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-272: /api/teams — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/teams` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/teams
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-273: /api/teams — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/teams` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/teams
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-274: /api/teams — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/teams` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/teams
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-275: /api/teams — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/teams` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/teams
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-276: /api/teams — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/teams` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/teams
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-277: /api/teams — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/teams` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/teams
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-278: /api/teams — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/teams` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/teams
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-279: /api/departments — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/departments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/departments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-280: /api/departments — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/departments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/departments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-281: /api/departments — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/departments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/departments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-282: /api/departments — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/departments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/departments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-283: /api/departments — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/departments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/departments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-284: /api/departments — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/departments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/departments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-285: /api/departments — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/departments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/departments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-286: /api/departments — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/departments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/departments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-287: /api/departments — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/departments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/departments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-288: /api/departments — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/departments` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/departments
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-289: /api/roles — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/roles
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-290: /api/roles — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/roles
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-291: /api/roles — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/roles
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-292: /api/roles — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/roles
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-293: /api/roles — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/roles
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-294: /api/roles — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/roles
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-295: /api/roles — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/roles
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-296: /api/roles — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/roles
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-297: /api/roles — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/roles
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-298: /api/roles — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/roles
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-299: /api/permissions — SQL injection: " OR 1=1 --

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: " OR 1=1 --

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/permissions
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-300: /api/permissions — SQL injection: ' OR '1'='1

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: SQL injection: ' OR '1'='1

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/permissions
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-301: /api/permissions — NoSQL injection: {"$gt": ""}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: NoSQL injection: {"$gt": ""}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/permissions
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-302: /api/permissions — Command injection: "; rm -rf /"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "; rm -rf /"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/permissions
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-303: /api/permissions — Command injection: "| dir"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Command injection: "| dir"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/permissions
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-304: /api/permissions — LDAP injection: "*)(uid=*))(|(uid=*"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: LDAP injection: "*)(uid=*))(|(uid=*"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/permissions
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-305: /api/permissions — XPath injection: "' or '1'='1"

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: XPath injection: "' or '1'='1"

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/permissions
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-306: /api/permissions — Header injection via user-agent

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Header injection via user-agent

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/permissions
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-307: /api/permissions — Server-side template injection: {{7*7}}

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: Server-side template injection: {{7*7}}

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/permissions
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-INJECTION-308: /api/permissions — CRLF injection in input field

| Field | Value |
|-------|-------|
| **Module** | INJECTION |
| **Sub Module** | Injection Attacks |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | POST/GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** payload: CRLF injection in input field

**Request Headers:** varies

**Steps:**
1. Send injection payload to /api/permissions
2. Verify safe handling

**Expected Response:** Request handled safely (no eval/exec)

**Expected DB State:** No data corruption or leakage

**Expected Business Result:** Injection prevented

**Cleanup:** None

**Tags:** `security,injection`

---
### Security-XSS-309: /api/users — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/users with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-310: /api/users — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/users with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-311: /api/users — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/users with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-312: /api/users — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/users with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-313: /api/users — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/users with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-314: /api/users — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/users with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-315: /api/customers — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/customers with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-316: /api/customers — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/customers with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-317: /api/customers — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/customers with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-318: /api/customers — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/customers with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-319: /api/customers — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/customers with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-320: /api/customers — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/customers with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-321: /api/leads — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/leads with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-322: /api/leads — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/leads with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-323: /api/leads — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/leads with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-324: /api/leads — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/leads with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-325: /api/leads — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/leads with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-326: /api/leads — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/leads with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-327: /api/tasks — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/tasks with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-328: /api/tasks — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/tasks with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-329: /api/tasks — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/tasks with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-330: /api/tasks — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/tasks with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-331: /api/tasks — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/tasks with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-332: /api/tasks — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/tasks with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-333: /api/tickets — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/tickets with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-334: /api/tickets — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/tickets with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-335: /api/tickets — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/tickets with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-336: /api/tickets — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/tickets with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-337: /api/tickets — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/tickets with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-338: /api/tickets — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/tickets with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-339: /api/products — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/products with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-340: /api/products — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/products with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-341: /api/products — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/products with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-342: /api/products — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/products with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-343: /api/products — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/products with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-344: /api/products — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/products with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-345: /api/orders — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/orders with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-346: /api/orders — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/orders with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-347: /api/orders — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/orders with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-348: /api/orders — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/orders with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-349: /api/orders — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/orders with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-350: /api/orders — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/orders with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-351: /api/invoices — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/invoices with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-352: /api/invoices — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/invoices with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-353: /api/invoices — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/invoices with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-354: /api/invoices — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/invoices with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-355: /api/invoices — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/invoices with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-356: /api/invoices — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/invoices with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-357: /api/payments — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/payments with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-358: /api/payments — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/payments with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-359: /api/payments — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/payments with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-360: /api/payments — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/payments with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-361: /api/payments — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/payments with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-362: /api/payments — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/payments with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-363: /api/contacts — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/contacts with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-364: /api/contacts — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/contacts with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-365: /api/contacts — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/contacts with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-366: /api/contacts — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/contacts with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-367: /api/contacts — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/contacts with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-368: /api/contacts — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/contacts with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-369: /api/opportunities — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/opportunities with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-370: /api/opportunities — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/opportunities with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-371: /api/opportunities — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/opportunities with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-372: /api/opportunities — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/opportunities with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-373: /api/opportunities — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/opportunities with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-374: /api/opportunities — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/opportunities with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-375: /api/quotes — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/quotes with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-376: /api/quotes — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/quotes with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-377: /api/quotes — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/quotes with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-378: /api/quotes — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/quotes with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-379: /api/quotes — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/quotes with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-380: /api/quotes — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/quotes with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-381: /api/campaigns — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/campaigns with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-382: /api/campaigns — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/campaigns with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-383: /api/campaigns — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/campaigns with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-384: /api/campaigns — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/campaigns with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-385: /api/campaigns — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/campaigns with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-386: /api/campaigns — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/campaigns with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-387: /api/notes — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/notes with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-388: /api/notes — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/notes with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-389: /api/notes — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/notes with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-390: /api/notes — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/notes with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-391: /api/notes — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/notes with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-392: /api/notes — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/notes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/notes with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-393: /api/activities — XSS: <script>alert(1)</script>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <script>alert(1)</script>

**Request Headers:** varies

**Steps:**
1. POST /api/activities with XSS payload: <script>alert(1)</script>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-394: /api/activities — XSS: <img src=x onerror=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <img src=x onerror=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/activities with XSS payload: <img src=x onerror=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-395: /api/activities — XSS: "><script>alert(1)</script>@test.com

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: "><script>alert(1)</script>@test.com

**Request Headers:** varies

**Steps:**
1. POST /api/activities with XSS payload: "><script>alert(1)</script>@test.com
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-396: /api/activities — XSS: <svg onload=alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <svg onload=alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/activities with XSS payload: <svg onload=alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-397: /api/activities — XSS: javascript:alert(1)

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: javascript:alert(1)

**Request Headers:** varies

**Steps:**
1. POST /api/activities with XSS payload: javascript:alert(1)
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-XSS-398: /api/activities — XSS: <iframe src=javascript:alert(1)>

| Field | Value |
|-------|-------|
| **Module** | XSS |
| **Sub Module** | Cross-Site Scripting |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/activities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** XSS payload: <iframe src=javascript:alert(1)>

**Request Headers:** varies

**Steps:**
1. POST /api/activities with XSS payload: <iframe src=javascript:alert(1)>
2. Verify script not executed in response

**Expected Response:** Payload rendered as text (HTML-escaped) or rejected

**Expected DB State:** No XSS stored in DB

**Expected Business Result:** XSS prevented

**Cleanup:** Cleanup stored XSS test data

**Tags:** `security,xss`

---
### Security-AUTHZ-399: /api/users — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/users
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-400: /api/users — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/users
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-401: /api/users — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/users
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-402: /api/users — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/users
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-403: /api/users — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/users` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/users
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-404: /api/customers — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/customers
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-405: /api/customers — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/customers
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-406: /api/customers — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/customers
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-407: /api/customers — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/customers
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-408: /api/customers — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/customers
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-409: /api/orders — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/orders
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-410: /api/orders — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/orders
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-411: /api/orders — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/orders
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-412: /api/orders — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/orders
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-413: /api/orders — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/orders
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-414: /api/leads — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/leads
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-415: /api/leads — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/leads
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-416: /api/leads — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/leads
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-417: /api/leads — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/leads
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-418: /api/leads — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/leads
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-419: /api/tickets — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/tickets
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-420: /api/tickets — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/tickets
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-421: /api/tickets — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/tickets
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-422: /api/tickets — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/tickets
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-423: /api/tickets — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/tickets
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-424: /api/tasks — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/tasks
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-425: /api/tasks — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/tasks
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-426: /api/tasks — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/tasks
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-427: /api/tasks — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/tasks
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-428: /api/tasks — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/tasks
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-429: /api/invoices — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/invoices
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-430: /api/invoices — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/invoices
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-431: /api/invoices — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/invoices
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-432: /api/invoices — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/invoices
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-433: /api/invoices — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/invoices
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-434: /api/payments — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/payments
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-435: /api/payments — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/payments
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-436: /api/payments — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/payments
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-437: /api/payments — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/payments
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-438: /api/payments — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/payments
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-439: /api/contacts — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/contacts
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-440: /api/contacts — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/contacts
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-441: /api/contacts — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/contacts
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-442: /api/contacts — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/contacts
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-443: /api/contacts — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/contacts` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/contacts
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-444: /api/opportunities — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/opportunities
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-445: /api/opportunities — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/opportunities
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-446: /api/opportunities — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/opportunities
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-447: /api/opportunities — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/opportunities
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-448: /api/opportunities — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/opportunities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/opportunities
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-449: /api/products — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/products
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-450: /api/products — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/products
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-451: /api/products — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/products
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-452: /api/products — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/products
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-453: /api/products — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/products` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/products
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-454: /api/roles — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/roles
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-455: /api/roles — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/roles
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-456: /api/roles — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/roles
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-457: /api/roles — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/roles
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-458: /api/roles — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/roles` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/roles
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-459: /api/permissions — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/permissions
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-460: /api/permissions — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/permissions
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-461: /api/permissions — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/permissions
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-462: /api/permissions — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/permissions
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-463: /api/permissions — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/permissions` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/permissions
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-464: /api/shipments — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/shipments
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-465: /api/shipments — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/shipments
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-466: /api/shipments — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/shipments
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-467: /api/shipments — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/shipments
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-468: /api/shipments — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/shipments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/shipments
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-469: /api/campaigns — User A accesses User B's resource by modifying ID

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: User A accesses User B's resource by modifying ID on /api/campaigns
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-470: /api/campaigns — Low-privilege user attempts DELETE on resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Low-privilege user attempts DELETE on resource on /api/campaigns
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-471: /api/campaigns — Viewer tries to POST (create) new resource

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Viewer tries to POST (create) new resource on /api/campaigns
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-472: /api/campaigns — Unauthenticated access to admin-only endpoint

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Unauthenticated access to admin-only endpoint on /api/campaigns
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-AUTHZ-473: /api/campaigns — Access resource owned by different department

| Field | Value |
|-------|-------|
| **Module** | AUTHZ |
| **Sub Module** | Authorization/IDOR |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `/api/campaigns` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Multiple user sessions

**Test Data:** User A token, User B ID

**Request Headers:** varies

**Steps:**
1. Attempt: Access resource owned by different department on /api/campaigns
2. Verify 401/403

**Expected Response:** Status 401 or 403

**Expected DB State:** No unauthorized data access

**Expected Business Result:** IDOR prevented

**Cleanup:** None

**Tags:** `security,idor,authorization`

---
### Security-MASS-474: users — attempt to set id manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with id override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with id in payload
2. Verify server overrides or ignores id

**Expected Response:** Server ignores or overrides id

**Expected DB State:** Protected id not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-475: users — attempt to set version manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with version override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with version in payload
2. Verify server overrides or ignores version

**Expected Response:** Server ignores or overrides version

**Expected DB State:** Protected version not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-476: users — attempt to set createdBy manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdBy override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with createdBy in payload
2. Verify server overrides or ignores createdBy

**Expected Response:** Server ignores or overrides createdBy

**Expected DB State:** Protected createdBy not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-477: users — attempt to set createdDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with createdDate in payload
2. Verify server overrides or ignores createdDate

**Expected Response:** Server ignores or overrides createdDate

**Expected DB State:** Protected createdDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-478: users — attempt to set modifiedDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with modifiedDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with modifiedDate in payload
2. Verify server overrides or ignores modifiedDate

**Expected Response:** Server ignores or overrides modifiedDate

**Expected DB State:** Protected modifiedDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-479: users — attempt to set deletedAt manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/users` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with deletedAt override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/users with deletedAt in payload
2. Verify server overrides or ignores deletedAt

**Expected Response:** Server ignores or overrides deletedAt

**Expected DB State:** Protected deletedAt not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-480: customers — attempt to set id manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with id override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with id in payload
2. Verify server overrides or ignores id

**Expected Response:** Server ignores or overrides id

**Expected DB State:** Protected id not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-481: customers — attempt to set version manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with version override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with version in payload
2. Verify server overrides or ignores version

**Expected Response:** Server ignores or overrides version

**Expected DB State:** Protected version not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-482: customers — attempt to set createdBy manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdBy override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with createdBy in payload
2. Verify server overrides or ignores createdBy

**Expected Response:** Server ignores or overrides createdBy

**Expected DB State:** Protected createdBy not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-483: customers — attempt to set createdDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with createdDate in payload
2. Verify server overrides or ignores createdDate

**Expected Response:** Server ignores or overrides createdDate

**Expected DB State:** Protected createdDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-484: customers — attempt to set modifiedDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with modifiedDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with modifiedDate in payload
2. Verify server overrides or ignores modifiedDate

**Expected Response:** Server ignores or overrides modifiedDate

**Expected DB State:** Protected modifiedDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-485: customers — attempt to set deletedAt manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with deletedAt override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/customers with deletedAt in payload
2. Verify server overrides or ignores deletedAt

**Expected Response:** Server ignores or overrides deletedAt

**Expected DB State:** Protected deletedAt not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-486: leads — attempt to set id manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with id override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/leads with id in payload
2. Verify server overrides or ignores id

**Expected Response:** Server ignores or overrides id

**Expected DB State:** Protected id not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-487: leads — attempt to set version manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with version override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/leads with version in payload
2. Verify server overrides or ignores version

**Expected Response:** Server ignores or overrides version

**Expected DB State:** Protected version not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-488: leads — attempt to set createdBy manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdBy override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/leads with createdBy in payload
2. Verify server overrides or ignores createdBy

**Expected Response:** Server ignores or overrides createdBy

**Expected DB State:** Protected createdBy not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-489: leads — attempt to set createdDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/leads with createdDate in payload
2. Verify server overrides or ignores createdDate

**Expected Response:** Server ignores or overrides createdDate

**Expected DB State:** Protected createdDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-490: leads — attempt to set modifiedDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with modifiedDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/leads with modifiedDate in payload
2. Verify server overrides or ignores modifiedDate

**Expected Response:** Server ignores or overrides modifiedDate

**Expected DB State:** Protected modifiedDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-491: leads — attempt to set deletedAt manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/leads` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with deletedAt override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/leads with deletedAt in payload
2. Verify server overrides or ignores deletedAt

**Expected Response:** Server ignores or overrides deletedAt

**Expected DB State:** Protected deletedAt not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-492: orders — attempt to set id manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with id override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/orders with id in payload
2. Verify server overrides or ignores id

**Expected Response:** Server ignores or overrides id

**Expected DB State:** Protected id not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-493: orders — attempt to set version manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with version override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/orders with version in payload
2. Verify server overrides or ignores version

**Expected Response:** Server ignores or overrides version

**Expected DB State:** Protected version not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-494: orders — attempt to set createdBy manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdBy override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/orders with createdBy in payload
2. Verify server overrides or ignores createdBy

**Expected Response:** Server ignores or overrides createdBy

**Expected DB State:** Protected createdBy not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-495: orders — attempt to set createdDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/orders with createdDate in payload
2. Verify server overrides or ignores createdDate

**Expected Response:** Server ignores or overrides createdDate

**Expected DB State:** Protected createdDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-496: orders — attempt to set modifiedDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with modifiedDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/orders with modifiedDate in payload
2. Verify server overrides or ignores modifiedDate

**Expected Response:** Server ignores or overrides modifiedDate

**Expected DB State:** Protected modifiedDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-497: orders — attempt to set deletedAt manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/orders` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with deletedAt override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/orders with deletedAt in payload
2. Verify server overrides or ignores deletedAt

**Expected Response:** Server ignores or overrides deletedAt

**Expected DB State:** Protected deletedAt not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-498: invoices — attempt to set id manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with id override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/invoices with id in payload
2. Verify server overrides or ignores id

**Expected Response:** Server ignores or overrides id

**Expected DB State:** Protected id not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-499: invoices — attempt to set version manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with version override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/invoices with version in payload
2. Verify server overrides or ignores version

**Expected Response:** Server ignores or overrides version

**Expected DB State:** Protected version not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-500: invoices — attempt to set createdBy manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdBy override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/invoices with createdBy in payload
2. Verify server overrides or ignores createdBy

**Expected Response:** Server ignores or overrides createdBy

**Expected DB State:** Protected createdBy not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-501: invoices — attempt to set createdDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/invoices with createdDate in payload
2. Verify server overrides or ignores createdDate

**Expected Response:** Server ignores or overrides createdDate

**Expected DB State:** Protected createdDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-502: invoices — attempt to set modifiedDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with modifiedDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/invoices with modifiedDate in payload
2. Verify server overrides or ignores modifiedDate

**Expected Response:** Server ignores or overrides modifiedDate

**Expected DB State:** Protected modifiedDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-503: invoices — attempt to set deletedAt manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/invoices` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with deletedAt override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/invoices with deletedAt in payload
2. Verify server overrides or ignores deletedAt

**Expected Response:** Server ignores or overrides deletedAt

**Expected DB State:** Protected deletedAt not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-504: tickets — attempt to set id manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with id override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tickets with id in payload
2. Verify server overrides or ignores id

**Expected Response:** Server ignores or overrides id

**Expected DB State:** Protected id not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-505: tickets — attempt to set version manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with version override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tickets with version in payload
2. Verify server overrides or ignores version

**Expected Response:** Server ignores or overrides version

**Expected DB State:** Protected version not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-506: tickets — attempt to set createdBy manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdBy override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tickets with createdBy in payload
2. Verify server overrides or ignores createdBy

**Expected Response:** Server ignores or overrides createdBy

**Expected DB State:** Protected createdBy not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-507: tickets — attempt to set createdDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tickets with createdDate in payload
2. Verify server overrides or ignores createdDate

**Expected Response:** Server ignores or overrides createdDate

**Expected DB State:** Protected createdDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-508: tickets — attempt to set modifiedDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with modifiedDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tickets with modifiedDate in payload
2. Verify server overrides or ignores modifiedDate

**Expected Response:** Server ignores or overrides modifiedDate

**Expected DB State:** Protected modifiedDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-509: tickets — attempt to set deletedAt manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/tickets` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with deletedAt override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tickets with deletedAt in payload
2. Verify server overrides or ignores deletedAt

**Expected Response:** Server ignores or overrides deletedAt

**Expected DB State:** Protected deletedAt not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-510: tasks — attempt to set id manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with id override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tasks with id in payload
2. Verify server overrides or ignores id

**Expected Response:** Server ignores or overrides id

**Expected DB State:** Protected id not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-511: tasks — attempt to set version manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with version override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tasks with version in payload
2. Verify server overrides or ignores version

**Expected Response:** Server ignores or overrides version

**Expected DB State:** Protected version not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-512: tasks — attempt to set createdBy manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdBy override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tasks with createdBy in payload
2. Verify server overrides or ignores createdBy

**Expected Response:** Server ignores or overrides createdBy

**Expected DB State:** Protected createdBy not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-513: tasks — attempt to set createdDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tasks with createdDate in payload
2. Verify server overrides or ignores createdDate

**Expected Response:** Server ignores or overrides createdDate

**Expected DB State:** Protected createdDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-514: tasks — attempt to set modifiedDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with modifiedDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tasks with modifiedDate in payload
2. Verify server overrides or ignores modifiedDate

**Expected Response:** Server ignores or overrides modifiedDate

**Expected DB State:** Protected modifiedDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-515: tasks — attempt to set deletedAt manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/tasks` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with deletedAt override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/tasks with deletedAt in payload
2. Verify server overrides or ignores deletedAt

**Expected Response:** Server ignores or overrides deletedAt

**Expected DB State:** Protected deletedAt not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-516: payments — attempt to set id manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with id override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/payments with id in payload
2. Verify server overrides or ignores id

**Expected Response:** Server ignores or overrides id

**Expected DB State:** Protected id not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-517: payments — attempt to set version manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with version override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/payments with version in payload
2. Verify server overrides or ignores version

**Expected Response:** Server ignores or overrides version

**Expected DB State:** Protected version not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-518: payments — attempt to set createdBy manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdBy override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/payments with createdBy in payload
2. Verify server overrides or ignores createdBy

**Expected Response:** Server ignores or overrides createdBy

**Expected DB State:** Protected createdBy not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-519: payments — attempt to set createdDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/payments with createdDate in payload
2. Verify server overrides or ignores createdDate

**Expected Response:** Server ignores or overrides createdDate

**Expected DB State:** Protected createdDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-520: payments — attempt to set modifiedDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with modifiedDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/payments with modifiedDate in payload
2. Verify server overrides or ignores modifiedDate

**Expected Response:** Server ignores or overrides modifiedDate

**Expected DB State:** Protected modifiedDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-521: payments — attempt to set deletedAt manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/payments` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with deletedAt override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/payments with deletedAt in payload
2. Verify server overrides or ignores deletedAt

**Expected Response:** Server ignores or overrides deletedAt

**Expected DB State:** Protected deletedAt not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-522: products — attempt to set id manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with id override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/products with id in payload
2. Verify server overrides or ignores id

**Expected Response:** Server ignores or overrides id

**Expected DB State:** Protected id not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-523: products — attempt to set version manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with version override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/products with version in payload
2. Verify server overrides or ignores version

**Expected Response:** Server ignores or overrides version

**Expected DB State:** Protected version not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-524: products — attempt to set createdBy manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdBy override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/products with createdBy in payload
2. Verify server overrides or ignores createdBy

**Expected Response:** Server ignores or overrides createdBy

**Expected DB State:** Protected createdBy not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-525: products — attempt to set createdDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/products with createdDate in payload
2. Verify server overrides or ignores createdDate

**Expected Response:** Server ignores or overrides createdDate

**Expected DB State:** Protected createdDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-526: products — attempt to set modifiedDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with modifiedDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/products with modifiedDate in payload
2. Verify server overrides or ignores modifiedDate

**Expected Response:** Server ignores or overrides modifiedDate

**Expected DB State:** Protected modifiedDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-527: products — attempt to set deletedAt manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/products` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with deletedAt override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/products with deletedAt in payload
2. Verify server overrides or ignores deletedAt

**Expected Response:** Server ignores or overrides deletedAt

**Expected DB State:** Protected deletedAt not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-528: contacts — attempt to set id manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with id override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/contacts with id in payload
2. Verify server overrides or ignores id

**Expected Response:** Server ignores or overrides id

**Expected DB State:** Protected id not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-529: contacts — attempt to set version manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with version override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/contacts with version in payload
2. Verify server overrides or ignores version

**Expected Response:** Server ignores or overrides version

**Expected DB State:** Protected version not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-530: contacts — attempt to set createdBy manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdBy override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/contacts with createdBy in payload
2. Verify server overrides or ignores createdBy

**Expected Response:** Server ignores or overrides createdBy

**Expected DB State:** Protected createdBy not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-531: contacts — attempt to set createdDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/contacts with createdDate in payload
2. Verify server overrides or ignores createdDate

**Expected Response:** Server ignores or overrides createdDate

**Expected DB State:** Protected createdDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-532: contacts — attempt to set modifiedDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with modifiedDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/contacts with modifiedDate in payload
2. Verify server overrides or ignores modifiedDate

**Expected Response:** Server ignores or overrides modifiedDate

**Expected DB State:** Protected modifiedDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-533: contacts — attempt to set deletedAt manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/contacts` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with deletedAt override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/contacts with deletedAt in payload
2. Verify server overrides or ignores deletedAt

**Expected Response:** Server ignores or overrides deletedAt

**Expected DB State:** Protected deletedAt not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-534: opportunities — attempt to set id manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with id override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/opportunities with id in payload
2. Verify server overrides or ignores id

**Expected Response:** Server ignores or overrides id

**Expected DB State:** Protected id not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-535: opportunities — attempt to set version manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with version override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/opportunities with version in payload
2. Verify server overrides or ignores version

**Expected Response:** Server ignores or overrides version

**Expected DB State:** Protected version not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-536: opportunities — attempt to set createdBy manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdBy override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/opportunities with createdBy in payload
2. Verify server overrides or ignores createdBy

**Expected Response:** Server ignores or overrides createdBy

**Expected DB State:** Protected createdBy not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-537: opportunities — attempt to set createdDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/opportunities with createdDate in payload
2. Verify server overrides or ignores createdDate

**Expected Response:** Server ignores or overrides createdDate

**Expected DB State:** Protected createdDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-538: opportunities — attempt to set modifiedDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with modifiedDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/opportunities with modifiedDate in payload
2. Verify server overrides or ignores modifiedDate

**Expected Response:** Server ignores or overrides modifiedDate

**Expected DB State:** Protected modifiedDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-539: opportunities — attempt to set deletedAt manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/opportunities` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with deletedAt override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/opportunities with deletedAt in payload
2. Verify server overrides or ignores deletedAt

**Expected Response:** Server ignores or overrides deletedAt

**Expected DB State:** Protected deletedAt not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-540: quotes — attempt to set id manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with id override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/quotes with id in payload
2. Verify server overrides or ignores id

**Expected Response:** Server ignores or overrides id

**Expected DB State:** Protected id not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-541: quotes — attempt to set version manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with version override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/quotes with version in payload
2. Verify server overrides or ignores version

**Expected Response:** Server ignores or overrides version

**Expected DB State:** Protected version not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-542: quotes — attempt to set createdBy manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdBy override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/quotes with createdBy in payload
2. Verify server overrides or ignores createdBy

**Expected Response:** Server ignores or overrides createdBy

**Expected DB State:** Protected createdBy not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-543: quotes — attempt to set createdDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/quotes with createdDate in payload
2. Verify server overrides or ignores createdDate

**Expected Response:** Server ignores or overrides createdDate

**Expected DB State:** Protected createdDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-544: quotes — attempt to set modifiedDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with modifiedDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/quotes with modifiedDate in payload
2. Verify server overrides or ignores modifiedDate

**Expected Response:** Server ignores or overrides modifiedDate

**Expected DB State:** Protected modifiedDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-545: quotes — attempt to set deletedAt manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/quotes` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with deletedAt override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/quotes with deletedAt in payload
2. Verify server overrides or ignores deletedAt

**Expected Response:** Server ignores or overrides deletedAt

**Expected DB State:** Protected deletedAt not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-546: campaigns — attempt to set id manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with id override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/campaigns with id in payload
2. Verify server overrides or ignores id

**Expected Response:** Server ignores or overrides id

**Expected DB State:** Protected id not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-547: campaigns — attempt to set version manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with version override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/campaigns with version in payload
2. Verify server overrides or ignores version

**Expected Response:** Server ignores or overrides version

**Expected DB State:** Protected version not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-548: campaigns — attempt to set createdBy manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdBy override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/campaigns with createdBy in payload
2. Verify server overrides or ignores createdBy

**Expected Response:** Server ignores or overrides createdBy

**Expected DB State:** Protected createdBy not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-549: campaigns — attempt to set createdDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/campaigns with createdDate in payload
2. Verify server overrides or ignores createdDate

**Expected Response:** Server ignores or overrides createdDate

**Expected DB State:** Protected createdDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-550: campaigns — attempt to set modifiedDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with modifiedDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/campaigns with modifiedDate in payload
2. Verify server overrides or ignores modifiedDate

**Expected Response:** Server ignores or overrides modifiedDate

**Expected DB State:** Protected modifiedDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-551: campaigns — attempt to set deletedAt manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/campaigns` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with deletedAt override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/campaigns with deletedAt in payload
2. Verify server overrides or ignores deletedAt

**Expected Response:** Server ignores or overrides deletedAt

**Expected DB State:** Protected deletedAt not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-552: roles — attempt to set id manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with id override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/roles with id in payload
2. Verify server overrides or ignores id

**Expected Response:** Server ignores or overrides id

**Expected DB State:** Protected id not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-553: roles — attempt to set version manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with version override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/roles with version in payload
2. Verify server overrides or ignores version

**Expected Response:** Server ignores or overrides version

**Expected DB State:** Protected version not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-554: roles — attempt to set createdBy manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdBy override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/roles with createdBy in payload
2. Verify server overrides or ignores createdBy

**Expected Response:** Server ignores or overrides createdBy

**Expected DB State:** Protected createdBy not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-555: roles — attempt to set createdDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with createdDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/roles with createdDate in payload
2. Verify server overrides or ignores createdDate

**Expected Response:** Server ignores or overrides createdDate

**Expected DB State:** Protected createdDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-556: roles — attempt to set modifiedDate manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with modifiedDate override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/roles with modifiedDate in payload
2. Verify server overrides or ignores modifiedDate

**Expected Response:** Server ignores or overrides modifiedDate

**Expected DB State:** Protected modifiedDate not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-MASS-557: roles — attempt to set deletedAt manually in POST/PUT

| Field | Value |
|-------|-------|
| **Module** | MASS |
| **Sub Module** | Mass Assignment |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/roles` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated

**Test Data:** crafted payload with deletedAt override

**Request Headers:** Content-Type:application/json,Authorization:Bearer {token}

**Steps:**
1. POST /api/roles with deletedAt in payload
2. Verify server overrides or ignores deletedAt

**Expected Response:** Server ignores or overrides deletedAt

**Expected DB State:** Protected deletedAt not controllable

**Expected Business Result:** Mass assignment prevented

**Cleanup:** Cleanup

**Tags:** `security,mass-assignment`

---
### Security-RATE-558: Rapid requests to POST /api/login — 100 requests in 60s

| Field | Value |
|-------|-------|
| **Module** | RATE |
| **Sub Module** | Rate Limiting |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Security |
| **Endpoint** | `POST /api/login` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** repeated requests

**Request Headers:** Content-Type:application/json

**Steps:**
1. Send 100 rapid requests to POST /api/login
2. Monitor for 429 Too Many Requests

**Expected Response:** System stays stable, may rate-limit with 429

**Expected DB State:** No DoS

**Expected Business Result:** Rate limiting (if implemented) works

**Cleanup:** None

**Tags:** `security,ratelimit`

---
### Security-RATE-559: Rapid requests to POST /api/forgot-password — 100 requests in 60s

| Field | Value |
|-------|-------|
| **Module** | RATE |
| **Sub Module** | Rate Limiting |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Security |
| **Endpoint** | `POST /api/forgot-password` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** repeated requests

**Request Headers:** Content-Type:application/json

**Steps:**
1. Send 100 rapid requests to POST /api/forgot-password
2. Monitor for 429 Too Many Requests

**Expected Response:** System stays stable, may rate-limit with 429

**Expected DB State:** No DoS

**Expected Business Result:** Rate limiting (if implemented) works

**Cleanup:** None

**Tags:** `security,ratelimit`

---
### Security-RATE-560: Rapid requests to POST /api/refresh-token — 100 requests in 60s

| Field | Value |
|-------|-------|
| **Module** | RATE |
| **Sub Module** | Rate Limiting |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Security |
| **Endpoint** | `POST /api/refresh-token` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** repeated requests

**Request Headers:** Content-Type:application/json

**Steps:**
1. Send 100 rapid requests to POST /api/refresh-token
2. Monitor for 429 Too Many Requests

**Expected Response:** System stays stable, may rate-limit with 429

**Expected DB State:** No DoS

**Expected Business Result:** Rate limiting (if implemented) works

**Cleanup:** None

**Tags:** `security,ratelimit`

---
### Security-RATE-561: Rapid requests to POST /api/change-password — 100 requests in 60s

| Field | Value |
|-------|-------|
| **Module** | RATE |
| **Sub Module** | Rate Limiting |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Security |
| **Endpoint** | `POST /api/change-password` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** repeated requests

**Request Headers:** Content-Type:application/json

**Steps:**
1. Send 100 rapid requests to POST /api/change-password
2. Monitor for 429 Too Many Requests

**Expected Response:** System stays stable, may rate-limit with 429

**Expected DB State:** No DoS

**Expected Business Result:** Rate limiting (if implemented) works

**Cleanup:** None

**Tags:** `security,ratelimit`

---
### Security-RATE-562: Rapid requests to POST /api/reset-password — 100 requests in 60s

| Field | Value |
|-------|-------|
| **Module** | RATE |
| **Sub Module** | Rate Limiting |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Security |
| **Endpoint** | `POST /api/reset-password` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** repeated requests

**Request Headers:** Content-Type:application/json

**Steps:**
1. Send 100 rapid requests to POST /api/reset-password
2. Monitor for 429 Too Many Requests

**Expected Response:** System stays stable, may rate-limit with 429

**Expected DB State:** No DoS

**Expected Business Result:** Rate limiting (if implemented) works

**Cleanup:** None

**Tags:** `security,ratelimit`

---
### Security-DATA-563: POST /api/login — check password not in response

| Field | Value |
|-------|-------|
| **Module** | DATA |
| **Sub Module** | Sensitive Data Exposure |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/login` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** accessToken

**Request Headers:** varies

**Steps:**
1. Send request to POST /api/login
2. Inspect response for sensitive data leakage

**Expected Response:** No sensitive data (passwords, tokens, internals) in response

**Expected DB State:** No leakage

**Expected Business Result:** Sensitive data protected

**Cleanup:** None

**Tags:** `security,data-exposure`

---
### Security-DATA-564: POST /api/login — check token not in URL

| Field | Value |
|-------|-------|
| **Module** | DATA |
| **Sub Module** | Sensitive Data Exposure |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/login` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** accessToken

**Request Headers:** varies

**Steps:**
1. Send request to POST /api/login
2. Inspect response for sensitive data leakage

**Expected Response:** No sensitive data (passwords, tokens, internals) in response

**Expected DB State:** No leakage

**Expected Business Result:** Sensitive data protected

**Cleanup:** None

**Tags:** `security,data-exposure`

---
### Security-DATA-565: GET /api/users — check no stack trace on error

| Field | Value |
|-------|-------|
| **Module** | DATA |
| **Sub Module** | Sensitive Data Exposure |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `GET /api/users` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** accessToken

**Request Headers:** varies

**Steps:**
1. Send request to GET /api/users
2. Inspect response for sensitive data leakage

**Expected Response:** No sensitive data (passwords, tokens, internals) in response

**Expected DB State:** No leakage

**Expected Business Result:** Sensitive data protected

**Cleanup:** None

**Tags:** `security,data-exposure`

---
### Security-DATA-566: POST /api/change-password — check password not echoed

| Field | Value |
|-------|-------|
| **Module** | DATA |
| **Sub Module** | Sensitive Data Exposure |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `POST /api/change-password` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** accessToken

**Request Headers:** varies

**Steps:**
1. Send request to POST /api/change-password
2. Inspect response for sensitive data leakage

**Expected Response:** No sensitive data (passwords, tokens, internals) in response

**Expected DB State:** No leakage

**Expected Business Result:** Sensitive data protected

**Cleanup:** None

**Tags:** `security,data-exposure`

---
### Security-DATA-567: GET /api/me — check no password field in user profile

| Field | Value |
|-------|-------|
| **Module** | DATA |
| **Sub Module** | Sensitive Data Exposure |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `GET /api/me` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** accessToken

**Request Headers:** varies

**Steps:**
1. Send request to GET /api/me
2. Inspect response for sensitive data leakage

**Expected Response:** No sensitive data (passwords, tokens, internals) in response

**Expected DB State:** No leakage

**Expected Business Result:** Sensitive data protected

**Cleanup:** None

**Tags:** `security,data-exposure`

---
### Security-DATA-568: GET /api/nonexistent — check error message does not leak internals

| Field | Value |
|-------|-------|
| **Module** | DATA |
| **Sub Module** | Sensitive Data Exposure |
| **Priority** | P1 |
| **Severity** | Critical |
| **Test Type** | Security |
| **Endpoint** | `GET /api/nonexistent` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** accessToken

**Request Headers:** varies

**Steps:**
1. Send request to GET /api/nonexistent
2. Inspect response for sensitive data leakage

**Expected Response:** No sensitive data (passwords, tokens, internals) in response

**Expected DB State:** No leakage

**Expected Business Result:** Sensitive data protected

**Cleanup:** None

**Tags:** `security,data-exposure`

---
### Security-CORS-569: Verify CORS headers restrict origins appropriately

| Field | Value |
|-------|-------|
| **Module** | CORS |
| **Sub Module** | CORS Security |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Security |
| **Endpoint** | `OPTIONS /api/login` |
| **Method** | OPTIONS |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** OPTIONS request with Origin header

**Request Headers:** Origin:https://malicious-site.com

**Steps:**
1. Send OPTIONS with Origin:https://malicious-site.com

**Expected Response:** CORS allowed origins are properly configured

**Expected DB State:** No DB change

**Expected Business Result:** CORS properly configured

**Cleanup:** None

**Tags:** `security,cors`

---
### Security-TLS-570: Verify API enforces HTTPS

| Field | Value |
|-------|-------|
| **Module** | TLS |
| **Sub Module** | TLS Security |
| **Priority** | P2 |
| **Severity** | High |
| **Test Type** | Security |
| **Endpoint** | `GET /api/health via HTTP` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** HTTP request (non-TLS)

**Request Headers:** []

**Steps:**
1. Send HTTP (non-HTTPS) request to API
2. Verify redirect or rejection

**Expected Response:** Server redirects to HTTPS or rejects non-TLS

**Expected DB State:** No DB change

**Expected Business Result:** TLS enforced

**Cleanup:** None

**Tags:** `security,tls`

---
### Security-CSRF-571: Verify CSRF protection for state-changing requests

| Field | Value |
|-------|-------|
| **Module** | CSRF |
| **Sub Module** | CSRF Protection |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Security |
| **Endpoint** | `POST /api/customers` |
| **Method** | POST |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** test request without CSRF token

**Request Headers:** Content-Type:application/json

**Steps:**
1. Send POST with no CSRF token
2. If token-based auth used, CSRF not needed

**Expected Response:** No CSRF protection needed for token-auth APIs

**Expected DB State:** No CSRF issue

**Expected Business Result:** CSRF check documented

**Cleanup:** None

**Tags:** `security,csrf`

---
### Security-HEADERS-572: Verify security headers in response

| Field | Value |
|-------|-------|
| **Module** | HEADERS |
| **Sub Module** | Security Headers |
| **Priority** | P2 |
| **Severity** | Medium |
| **Test Type** | Security |
| **Endpoint** | `GET /api/me` |
| **Method** | GET |
| **Auto Candidate** | Yes |

**Preconditions:** Server running

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. GET /api/me
2. Check for X-Content-Type-Options, X-Frame-Options, etc.

**Expected Response:** Security headers present (or documented absence)

**Expected DB State:** No DB change

**Expected Business Result:** Security headers reviewed

**Cleanup:** None

**Tags:** `security,headers`

---
