# Performance Test Suite

Total test cases: 270

---

### Performance-LOAD-001: JMeter: 50 users, 5m, GET /api/users (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/users
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/users

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-002: JMeter: 100 users, 10m, GET /api/users (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/users
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/users

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-003: JMeter: 500 users, 15m, GET /api/users (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/users
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/users

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-004: JMeter: 1000 users, 30m, GET /api/users (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/users
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/users

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-005: JMeter: 50 users, 5m, GET /api/customers (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/customers
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/customers

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-006: JMeter: 100 users, 10m, GET /api/customers (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/customers
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/customers

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-007: JMeter: 500 users, 15m, GET /api/customers (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/customers
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/customers

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-008: JMeter: 1000 users, 30m, GET /api/customers (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/customers
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/customers

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-009: JMeter: 50 users, 5m, GET /api/leads (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/leads
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/leads

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-010: JMeter: 100 users, 10m, GET /api/leads (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/leads
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/leads

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-011: JMeter: 500 users, 15m, GET /api/leads (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/leads
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/leads

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-012: JMeter: 1000 users, 30m, GET /api/leads (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/leads
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/leads

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-013: JMeter: 50 users, 5m, GET /api/products (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/products` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/products
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/products

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-014: JMeter: 100 users, 10m, GET /api/products (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/products` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/products
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/products

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-015: JMeter: 500 users, 15m, GET /api/products (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/products` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/products
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/products

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-016: JMeter: 1000 users, 30m, GET /api/products (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/products` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/products
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/products

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-017: JMeter: 50 users, 5m, GET /api/orders (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/orders
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/orders

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-018: JMeter: 100 users, 10m, GET /api/orders (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/orders
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/orders

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-019: JMeter: 500 users, 15m, GET /api/orders (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/orders
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/orders

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-020: JMeter: 1000 users, 30m, GET /api/orders (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/orders
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/orders

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-021: JMeter: 50 users, 5m, GET /api/invoices (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/invoices
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/invoices

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-022: JMeter: 100 users, 10m, GET /api/invoices (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/invoices
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/invoices

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-023: JMeter: 500 users, 15m, GET /api/invoices (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/invoices
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/invoices

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-024: JMeter: 1000 users, 30m, GET /api/invoices (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/invoices
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/invoices

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-025: JMeter: 50 users, 5m, GET /api/tickets (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/tickets
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/tickets

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-026: JMeter: 100 users, 10m, GET /api/tickets (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/tickets
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/tickets

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-027: JMeter: 500 users, 15m, GET /api/tickets (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/tickets
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/tickets

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-028: JMeter: 1000 users, 30m, GET /api/tickets (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/tickets
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/tickets

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-029: JMeter: 50 users, 5m, GET /api/tasks (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/tasks
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/tasks

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-030: JMeter: 100 users, 10m, GET /api/tasks (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/tasks
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/tasks

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-031: JMeter: 500 users, 15m, GET /api/tasks (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/tasks
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/tasks

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-032: JMeter: 1000 users, 30m, GET /api/tasks (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/tasks
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/tasks

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-033: JMeter: 50 users, 5m, GET /api/payments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/payments
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/payments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-034: JMeter: 100 users, 10m, GET /api/payments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/payments
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/payments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-035: JMeter: 500 users, 15m, GET /api/payments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/payments
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/payments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-036: JMeter: 1000 users, 30m, GET /api/payments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/payments
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/payments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-037: JMeter: 50 users, 5m, GET /api/contacts (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/contacts` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/contacts
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/contacts

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-038: JMeter: 100 users, 10m, GET /api/contacts (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/contacts` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/contacts
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/contacts

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-039: JMeter: 500 users, 15m, GET /api/contacts (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/contacts` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/contacts
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/contacts

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-040: JMeter: 1000 users, 30m, GET /api/contacts (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/contacts` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/contacts
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/contacts

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-041: JMeter: 50 users, 5m, GET /api/opportunities (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/opportunities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/opportunities
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/opportunities

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-042: JMeter: 100 users, 10m, GET /api/opportunities (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/opportunities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/opportunities
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/opportunities

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-043: JMeter: 500 users, 15m, GET /api/opportunities (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/opportunities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/opportunities
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/opportunities

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-044: JMeter: 1000 users, 30m, GET /api/opportunities (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/opportunities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/opportunities
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/opportunities

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-045: JMeter: 50 users, 5m, GET /api/quotes (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/quotes` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/quotes
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/quotes

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-046: JMeter: 100 users, 10m, GET /api/quotes (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/quotes` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/quotes
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/quotes

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-047: JMeter: 500 users, 15m, GET /api/quotes (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/quotes` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/quotes
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/quotes

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-048: JMeter: 1000 users, 30m, GET /api/quotes (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/quotes` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/quotes
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/quotes

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-049: JMeter: 50 users, 5m, GET /api/shipments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/shipments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/shipments
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/shipments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-050: JMeter: 100 users, 10m, GET /api/shipments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/shipments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/shipments
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/shipments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-051: JMeter: 500 users, 15m, GET /api/shipments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/shipments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/shipments
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/shipments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-052: JMeter: 1000 users, 30m, GET /api/shipments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/shipments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/shipments
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/shipments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-053: JMeter: 50 users, 5m, GET /api/campaigns (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/campaigns` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/campaigns
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/campaigns

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-054: JMeter: 100 users, 10m, GET /api/campaigns (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/campaigns` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/campaigns
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/campaigns

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-055: JMeter: 500 users, 15m, GET /api/campaigns (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/campaigns` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/campaigns
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/campaigns

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-056: JMeter: 1000 users, 30m, GET /api/campaigns (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/campaigns` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/campaigns
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/campaigns

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-057: JMeter: 50 users, 5m, GET /api/activities (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/activities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/activities
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/activities

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-058: JMeter: 100 users, 10m, GET /api/activities (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/activities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/activities
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/activities

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-059: JMeter: 500 users, 15m, GET /api/activities (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/activities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/activities
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/activities

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-060: JMeter: 1000 users, 30m, GET /api/activities (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/activities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/activities
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/activities

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-061: JMeter: 50 users, 5m, GET /api/notes (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/notes` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/notes
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/notes

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-062: JMeter: 100 users, 10m, GET /api/notes (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/notes` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/notes
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/notes

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-063: JMeter: 500 users, 15m, GET /api/notes (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/notes` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/notes
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/notes

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-064: JMeter: 1000 users, 30m, GET /api/notes (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/notes` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/notes
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/notes

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-065: JMeter: 50 users, 5m, GET /api/meetings (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/meetings` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/meetings
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/meetings

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-066: JMeter: 100 users, 10m, GET /api/meetings (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/meetings` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/meetings
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/meetings

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-067: JMeter: 500 users, 15m, GET /api/meetings (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/meetings` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/meetings
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/meetings

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-068: JMeter: 1000 users, 30m, GET /api/meetings (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/meetings` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/meetings
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/meetings

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-069: JMeter: 50 users, 5m, GET /api/calendarEvents (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/calendarEvents` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/calendarEvents
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/calendarEvents

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-070: JMeter: 100 users, 10m, GET /api/calendarEvents (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/calendarEvents` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/calendarEvents
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/calendarEvents

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-071: JMeter: 500 users, 15m, GET /api/calendarEvents (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/calendarEvents` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/calendarEvents
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/calendarEvents

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-072: JMeter: 1000 users, 30m, GET /api/calendarEvents (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/calendarEvents` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/calendarEvents
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/calendarEvents

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-073: JMeter: 50 users, 5m, GET /api/notifications (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/notifications` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/notifications
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/notifications

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-074: JMeter: 100 users, 10m, GET /api/notifications (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/notifications` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/notifications
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/notifications

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-075: JMeter: 500 users, 15m, GET /api/notifications (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/notifications` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/notifications
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/notifications

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-076: JMeter: 1000 users, 30m, GET /api/notifications (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/notifications` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/notifications
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/notifications

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-077: JMeter: 50 users, 5m, GET /api/comments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/comments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/comments
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/comments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-078: JMeter: 100 users, 10m, GET /api/comments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/comments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/comments
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/comments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-079: JMeter: 500 users, 15m, GET /api/comments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/comments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/comments
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/comments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-080: JMeter: 1000 users, 30m, GET /api/comments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/comments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/comments
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/comments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-081: JMeter: 50 users, 5m, GET /api/roles (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/roles` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/roles
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/roles

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-082: JMeter: 100 users, 10m, GET /api/roles (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/roles` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/roles
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/roles

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-083: JMeter: 500 users, 15m, GET /api/roles (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/roles` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/roles
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/roles

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-084: JMeter: 1000 users, 30m, GET /api/roles (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/roles` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/roles
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/roles

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-085: JMeter: 50 users, 5m, GET /api/permissions (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/permissions` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/permissions
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/permissions

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-086: JMeter: 100 users, 10m, GET /api/permissions (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/permissions` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/permissions
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/permissions

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-087: JMeter: 500 users, 15m, GET /api/permissions (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/permissions` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/permissions
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/permissions

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-088: JMeter: 1000 users, 30m, GET /api/permissions (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/permissions` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/permissions
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/permissions

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-089: JMeter: 50 users, 5m, GET /api/departments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/departments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/departments
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/departments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-090: JMeter: 100 users, 10m, GET /api/departments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/departments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/departments
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/departments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-091: JMeter: 500 users, 15m, GET /api/departments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/departments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/departments
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/departments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-092: JMeter: 1000 users, 30m, GET /api/departments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/departments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/departments
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/departments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-093: JMeter: 50 users, 5m, GET /api/teams (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/teams` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/teams
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/teams

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-094: JMeter: 100 users, 10m, GET /api/teams (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/teams` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/teams
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/teams

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-095: JMeter: 500 users, 15m, GET /api/teams (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/teams` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/teams
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/teams

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-096: JMeter: 1000 users, 30m, GET /api/teams (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/teams` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/teams
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/teams

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-097: JMeter: 50 users, 5m, GET /api/attachments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/attachments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/attachments
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/attachments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-098: JMeter: 100 users, 10m, GET /api/attachments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/attachments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/attachments
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/attachments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-099: JMeter: 500 users, 15m, GET /api/attachments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/attachments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/attachments
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/attachments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-100: JMeter: 1000 users, 30m, GET /api/attachments (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/attachments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/attachments
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/attachments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-101: JMeter: 50 users, 5m, GET /api/emailTemplates (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/emailTemplates` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/emailTemplates
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/emailTemplates

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-102: JMeter: 100 users, 10m, GET /api/emailTemplates (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/emailTemplates` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/emailTemplates
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/emailTemplates

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-103: JMeter: 500 users, 15m, GET /api/emailTemplates (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/emailTemplates` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/emailTemplates
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/emailTemplates

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-104: JMeter: 1000 users, 30m, GET /api/emailTemplates (Read-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/emailTemplates` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/emailTemplates
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/emailTemplates

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-105: JMeter: 50 users, 5m, GET /api/dashboard (Read-heavy (aggregation))

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for GET /api/dashboard
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/dashboard

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-106: JMeter: 100 users, 10m, GET /api/dashboard (Read-heavy (aggregation))

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for GET /api/dashboard
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/dashboard

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-107: JMeter: 500 users, 15m, GET /api/dashboard (Read-heavy (aggregation))

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for GET /api/dashboard
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/dashboard

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-108: JMeter: 1000 users, 30m, GET /api/dashboard (Read-heavy (aggregation))

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for GET /api/dashboard
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for GET /api/dashboard

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-109: JMeter: 50 users, 5m, POST /api/login (Auth-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for POST /api/login
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/login

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-110: JMeter: 100 users, 10m, POST /api/login (Auth-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for POST /api/login
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/login

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-111: JMeter: 500 users, 15m, POST /api/login (Auth-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for POST /api/login
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/login

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-112: JMeter: 1000 users, 30m, POST /api/login (Auth-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for POST /api/login
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/login

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-113: JMeter: 50 users, 5m, POST /api/customers (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for POST /api/customers
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/customers

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-114: JMeter: 100 users, 10m, POST /api/customers (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for POST /api/customers
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/customers

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-115: JMeter: 500 users, 15m, POST /api/customers (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for POST /api/customers
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/customers

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-116: JMeter: 1000 users, 30m, POST /api/customers (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for POST /api/customers
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/customers

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-117: JMeter: 50 users, 5m, POST /api/orders (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for POST /api/orders
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/orders

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-118: JMeter: 100 users, 10m, POST /api/orders (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for POST /api/orders
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/orders

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-119: JMeter: 500 users, 15m, POST /api/orders (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for POST /api/orders
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/orders

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-120: JMeter: 1000 users, 30m, POST /api/orders (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for POST /api/orders
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/orders

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-121: JMeter: 50 users, 5m, POST /api/leads (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for POST /api/leads
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/leads

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-122: JMeter: 100 users, 10m, POST /api/leads (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for POST /api/leads
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/leads

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-123: JMeter: 500 users, 15m, POST /api/leads (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for POST /api/leads
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/leads

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-124: JMeter: 1000 users, 30m, POST /api/leads (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for POST /api/leads
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/leads

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-125: JMeter: 50 users, 5m, POST /api/tickets (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for POST /api/tickets
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/tickets

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-126: JMeter: 100 users, 10m, POST /api/tickets (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for POST /api/tickets
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/tickets

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-127: JMeter: 500 users, 15m, POST /api/tickets (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for POST /api/tickets
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/tickets

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-128: JMeter: 1000 users, 30m, POST /api/tickets (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for POST /api/tickets
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/tickets

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-129: JMeter: 50 users, 5m, POST /api/invoices (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for POST /api/invoices
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/invoices

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-130: JMeter: 100 users, 10m, POST /api/invoices (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for POST /api/invoices
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/invoices

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-131: JMeter: 500 users, 15m, POST /api/invoices (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for POST /api/invoices
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/invoices

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-132: JMeter: 1000 users, 30m, POST /api/invoices (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for POST /api/invoices
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/invoices

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-133: JMeter: 50 users, 5m, POST /api/payments (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for POST /api/payments
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/payments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-134: JMeter: 100 users, 10m, POST /api/payments (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for POST /api/payments
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/payments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-135: JMeter: 500 users, 15m, POST /api/payments (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for POST /api/payments
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/payments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-136: JMeter: 1000 users, 30m, POST /api/payments (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for POST /api/payments
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/payments

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-137: JMeter: 50 users, 5m, POST /api/tasks (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for POST /api/tasks
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/tasks

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-138: JMeter: 100 users, 10m, POST /api/tasks (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for POST /api/tasks
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/tasks

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-139: JMeter: 500 users, 15m, POST /api/tasks (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for POST /api/tasks
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/tasks

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-140: JMeter: 1000 users, 30m, POST /api/tasks (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for POST /api/tasks
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for POST /api/tasks

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-141: JMeter: 50 users, 5m, PUT /api/customers/{id} (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `PUT /api/customers/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for PUT /api/customers/{id}
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for PUT /api/customers/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-142: JMeter: 100 users, 10m, PUT /api/customers/{id} (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `PUT /api/customers/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for PUT /api/customers/{id}
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for PUT /api/customers/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-143: JMeter: 500 users, 15m, PUT /api/customers/{id} (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `PUT /api/customers/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for PUT /api/customers/{id}
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for PUT /api/customers/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-144: JMeter: 1000 users, 30m, PUT /api/customers/{id} (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `PUT /api/customers/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for PUT /api/customers/{id}
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for PUT /api/customers/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-145: JMeter: 50 users, 5m, PUT /api/orders/{id} (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `PUT /api/orders/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for PUT /api/orders/{id}
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for PUT /api/orders/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-146: JMeter: 100 users, 10m, PUT /api/orders/{id} (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `PUT /api/orders/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for PUT /api/orders/{id}
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for PUT /api/orders/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-147: JMeter: 500 users, 15m, PUT /api/orders/{id} (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `PUT /api/orders/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for PUT /api/orders/{id}
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for PUT /api/orders/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-148: JMeter: 1000 users, 30m, PUT /api/orders/{id} (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `PUT /api/orders/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for PUT /api/orders/{id}
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for PUT /api/orders/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-149: JMeter: 50 users, 5m, PUT /api/tasks/{id} (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `PUT /api/tasks/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for PUT /api/tasks/{id}
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for PUT /api/tasks/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-150: JMeter: 100 users, 10m, PUT /api/tasks/{id} (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `PUT /api/tasks/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for PUT /api/tasks/{id}
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for PUT /api/tasks/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-151: JMeter: 500 users, 15m, PUT /api/tasks/{id} (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `PUT /api/tasks/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for PUT /api/tasks/{id}
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for PUT /api/tasks/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-152: JMeter: 1000 users, 30m, PUT /api/tasks/{id} (Write-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `PUT /api/tasks/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for PUT /api/tasks/{id}
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for PUT /api/tasks/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-153: JMeter: 50 users, 5m, DELETE /api/tasks/{id} (Delete-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `DELETE /api/tasks/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for DELETE /api/tasks/{id}
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for DELETE /api/tasks/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-154: JMeter: 100 users, 10m, DELETE /api/tasks/{id} (Delete-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `DELETE /api/tasks/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for DELETE /api/tasks/{id}
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for DELETE /api/tasks/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-155: JMeter: 500 users, 15m, DELETE /api/tasks/{id} (Delete-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `DELETE /api/tasks/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for DELETE /api/tasks/{id}
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for DELETE /api/tasks/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-156: JMeter: 1000 users, 30m, DELETE /api/tasks/{id} (Delete-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `DELETE /api/tasks/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for DELETE /api/tasks/{id}
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for DELETE /api/tasks/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-157: JMeter: 50 users, 5m, DELETE /api/notes/{id} (Delete-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Light Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `DELETE /api/notes/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 50 threads for DELETE /api/notes/{id}
2. Ramp up over 60s, sustain 5m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for DELETE /api/notes/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-158: JMeter: 100 users, 10m, DELETE /api/notes/{id} (Delete-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Medium Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `DELETE /api/notes/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 100 threads for DELETE /api/notes/{id}
2. Ramp up over 60s, sustain 10m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for DELETE /api/notes/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-159: JMeter: 500 users, 15m, DELETE /api/notes/{id} (Delete-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | Heavy Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `DELETE /api/notes/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 500 threads for DELETE /api/notes/{id}
2. Ramp up over 60s, sustain 15m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for DELETE /api/notes/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-LOAD-160: JMeter: 1000 users, 30m, DELETE /api/notes/{id} (Delete-heavy)

| Field | Value |
|-------|-------|
| **Module** | LOAD |
| **Sub Module** | High Load |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `DELETE /api/notes/{id}` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running; JMeter/Gatling installed

**Test Data:** JMeter script, monitoring tools

**Request Headers:** varies

**Steps:**
1. Configure JMeter with 1000 threads for DELETE /api/notes/{id}
2. Ramp up over 60s, sustain 30m
3. Monitor p50/p95/p99 response times, error rate, CPU/memory

**Expected Response:** p95 < 2000ms, error rate < 1%, CPU < 80%

**Expected DB State:** DB in consistent state during/after load

**Expected Business Result:** Performance baseline for DELETE /api/notes/{id}

**Cleanup:** Restore DB if needed

**Tags:** `performance,load`

---
### Performance-STRESS-161: API — GET /api/users: 5000 concurrent users, 15m

| Field | Value |
|-------|-------|
| **Module** | STRESS |
| **Sub Module** | Stress Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server with maximum dataset loaded

**Test Data:** JMeter stress script

**Request Headers:** varies

**Steps:**
1. Configure 5000 concurrent threads for GET /api/users
2. Ramp up and sustain for 15m
3. Identify breaking point, monitor error rate

**Expected Response:** System degrades gracefully, no crash

**Expected DB State:** DB consistent under stress

**Expected Business Result:** Stress tolerance baseline

**Cleanup:** Restore DB if needed

**Tags:** `performance,stress`

---
### Performance-STRESS-162: API — GET /api/customers: 10000 concurrent users, 20m

| Field | Value |
|-------|-------|
| **Module** | STRESS |
| **Sub Module** | Stress Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server with maximum dataset loaded

**Test Data:** JMeter stress script

**Request Headers:** varies

**Steps:**
1. Configure 10000 concurrent threads for GET /api/customers
2. Ramp up and sustain for 20m
3. Identify breaking point, monitor error rate

**Expected Response:** System degrades gracefully, no crash

**Expected DB State:** DB consistent under stress

**Expected Business Result:** Stress tolerance baseline

**Cleanup:** Restore DB if needed

**Tags:** `performance,stress`

---
### Performance-STRESS-163: API — GET /api/products: 10000 concurrent users, 20m

| Field | Value |
|-------|-------|
| **Module** | STRESS |
| **Sub Module** | Stress Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/products` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server with maximum dataset loaded

**Test Data:** JMeter stress script

**Request Headers:** varies

**Steps:**
1. Configure 10000 concurrent threads for GET /api/products
2. Ramp up and sustain for 20m
3. Identify breaking point, monitor error rate

**Expected Response:** System degrades gracefully, no crash

**Expected DB State:** DB consistent under stress

**Expected Business Result:** Stress tolerance baseline

**Cleanup:** Restore DB if needed

**Tags:** `performance,stress`

---
### Performance-STRESS-164: Audit — GET /api/audit-logs: 5000 concurrent users, 15m

| Field | Value |
|-------|-------|
| **Module** | STRESS |
| **Sub Module** | Stress Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/audit-logs` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server with maximum dataset loaded

**Test Data:** JMeter stress script

**Request Headers:** varies

**Steps:**
1. Configure 5000 concurrent threads for GET /api/audit-logs
2. Ramp up and sustain for 15m
3. Identify breaking point, monitor error rate

**Expected Response:** System degrades gracefully, no crash

**Expected DB State:** DB consistent under stress

**Expected Business Result:** Stress tolerance baseline

**Cleanup:** Restore DB if needed

**Tags:** `performance,stress`

---
### Performance-STRESS-165: Aggregation — GET /api/dashboard: 2000 concurrent users, 10m

| Field | Value |
|-------|-------|
| **Module** | STRESS |
| **Sub Module** | Stress Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server with maximum dataset loaded

**Test Data:** JMeter stress script

**Request Headers:** varies

**Steps:**
1. Configure 2000 concurrent threads for GET /api/dashboard
2. Ramp up and sustain for 10m
3. Identify breaking point, monitor error rate

**Expected Response:** System degrades gracefully, no crash

**Expected DB State:** DB consistent under stress

**Expected Business Result:** Stress tolerance baseline

**Cleanup:** Restore DB if needed

**Tags:** `performance,stress`

---
### Performance-STRESS-166: Auth — POST /api/login: 5000 concurrent users, 15m

| Field | Value |
|-------|-------|
| **Module** | STRESS |
| **Sub Module** | Stress Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server with maximum dataset loaded

**Test Data:** JMeter stress script

**Request Headers:** varies

**Steps:**
1. Configure 5000 concurrent threads for POST /api/login
2. Ramp up and sustain for 15m
3. Identify breaking point, monitor error rate

**Expected Response:** System degrades gracefully, no crash

**Expected DB State:** DB consistent under stress

**Expected Business Result:** Stress tolerance baseline

**Cleanup:** Restore DB if needed

**Tags:** `performance,stress`

---
### Performance-STRESS-167: Write — POST /api/customers: 1000 concurrent users, 10m

| Field | Value |
|-------|-------|
| **Module** | STRESS |
| **Sub Module** | Stress Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server with maximum dataset loaded

**Test Data:** JMeter stress script

**Request Headers:** varies

**Steps:**
1. Configure 1000 concurrent threads for POST /api/customers
2. Ramp up and sustain for 10m
3. Identify breaking point, monitor error rate

**Expected Response:** System degrades gracefully, no crash

**Expected DB State:** DB consistent under stress

**Expected Business Result:** Stress tolerance baseline

**Cleanup:** Restore DB if needed

**Tags:** `performance,stress`

---
### Performance-STRESS-168: Write — POST /api/leads: 1000 concurrent users, 10m

| Field | Value |
|-------|-------|
| **Module** | STRESS |
| **Sub Module** | Stress Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server with maximum dataset loaded

**Test Data:** JMeter stress script

**Request Headers:** varies

**Steps:**
1. Configure 1000 concurrent threads for POST /api/leads
2. Ramp up and sustain for 10m
3. Identify breaking point, monitor error rate

**Expected Response:** System degrades gracefully, no crash

**Expected DB State:** DB consistent under stress

**Expected Business Result:** Stress tolerance baseline

**Cleanup:** Restore DB if needed

**Tags:** `performance,stress`

---
### Performance-STRESS-169: Write — POST /api/orders: 500 concurrent users, 10m

| Field | Value |
|-------|-------|
| **Module** | STRESS |
| **Sub Module** | Stress Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server with maximum dataset loaded

**Test Data:** JMeter stress script

**Request Headers:** varies

**Steps:**
1. Configure 500 concurrent threads for POST /api/orders
2. Ramp up and sustain for 10m
3. Identify breaking point, monitor error rate

**Expected Response:** System degrades gracefully, no crash

**Expected DB State:** DB consistent under stress

**Expected Business Result:** Stress tolerance baseline

**Cleanup:** Restore DB if needed

**Tags:** `performance,stress`

---
### Performance-ENDURANCE-170: Read — GET /api/me: 100 concurrent users, 4h

| Field | Value |
|-------|-------|
| **Module** | ENDURANCE |
| **Sub Module** | Endurance/Soak Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/me` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running long-term

**Test Data:** JMeter endurance script

**Request Headers:** varies

**Steps:**
1. Run GET /api/me with 100 users for 4h
2. Monitor memory leak indicators
3. Monitor response time degradation over time

**Expected Response:** Stable response times over duration, no memory leak

**Expected DB State:** DB consistent after long-running load

**Expected Business Result:** No degradation under sustained load

**Cleanup:** Restore DB if needed

**Tags:** `performance,endurance`

---
### Performance-ENDURANCE-171: Health — GET /api/health: 50 concurrent users, 8h

| Field | Value |
|-------|-------|
| **Module** | ENDURANCE |
| **Sub Module** | Endurance/Soak Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/health` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running long-term

**Test Data:** JMeter endurance script

**Request Headers:** varies

**Steps:**
1. Run GET /api/health with 50 users for 8h
2. Monitor memory leak indicators
3. Monitor response time degradation over time

**Expected Response:** Stable response times over duration, no memory leak

**Expected DB State:** DB consistent after long-running load

**Expected Business Result:** No degradation under sustained load

**Cleanup:** Restore DB if needed

**Tags:** `performance,endurance`

---
### Performance-ENDURANCE-172: Read — GET /api/users: 200 concurrent users, 2h

| Field | Value |
|-------|-------|
| **Module** | ENDURANCE |
| **Sub Module** | Endurance/Soak Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running long-term

**Test Data:** JMeter endurance script

**Request Headers:** varies

**Steps:**
1. Run GET /api/users with 200 users for 2h
2. Monitor memory leak indicators
3. Monitor response time degradation over time

**Expected Response:** Stable response times over duration, no memory leak

**Expected DB State:** DB consistent after long-running load

**Expected Business Result:** No degradation under sustained load

**Cleanup:** Restore DB if needed

**Tags:** `performance,endurance`

---
### Performance-ENDURANCE-173: Write — POST /api/customers: 50 concurrent users, 2h

| Field | Value |
|-------|-------|
| **Module** | ENDURANCE |
| **Sub Module** | Endurance/Soak Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running long-term

**Test Data:** JMeter endurance script

**Request Headers:** varies

**Steps:**
1. Run POST /api/customers with 50 users for 2h
2. Monitor memory leak indicators
3. Monitor response time degradation over time

**Expected Response:** Stable response times over duration, no memory leak

**Expected DB State:** DB consistent after long-running load

**Expected Business Result:** No degradation under sustained load

**Cleanup:** Restore DB if needed

**Tags:** `performance,endurance`

---
### Performance-ENDURANCE-174: Aggregation — GET /api/dashboard: 100 concurrent users, 2h

| Field | Value |
|-------|-------|
| **Module** | ENDURANCE |
| **Sub Module** | Endurance/Soak Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running long-term

**Test Data:** JMeter endurance script

**Request Headers:** varies

**Steps:**
1. Run GET /api/dashboard with 100 users for 2h
2. Monitor memory leak indicators
3. Monitor response time degradation over time

**Expected Response:** Stable response times over duration, no memory leak

**Expected DB State:** DB consistent after long-running load

**Expected Business Result:** No degradation under sustained load

**Cleanup:** Restore DB if needed

**Tags:** `performance,endurance`

---
### Performance-SPIKE-175: Write — POST /api/customers: 0→200→0 in 2min

| Field | Value |
|-------|-------|
| **Module** | SPIKE |
| **Sub Module** | Spike Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running under normal load

**Test Data:** JMeter spike script

**Request Headers:** varies

**Steps:**
1. Establish baseline load on POST /api/customers
2. Spike to peak within 30s
3. Sustain peak for 30s, then drop
4. Verify system recovers

**Expected Response:** System handles spike, recovers to baseline

**Expected DB State:** No data corruption during spike

**Expected Business Result:** Spike resilience verified

**Cleanup:** Restore DB if needed

**Tags:** `performance,spike`

---
### Performance-SPIKE-176: Write — POST /api/orders: 0→100→0 in 2min

| Field | Value |
|-------|-------|
| **Module** | SPIKE |
| **Sub Module** | Spike Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running under normal load

**Test Data:** JMeter spike script

**Request Headers:** varies

**Steps:**
1. Establish baseline load on POST /api/orders
2. Spike to peak within 30s
3. Sustain peak for 30s, then drop
4. Verify system recovers

**Expected Response:** System handles spike, recovers to baseline

**Expected DB State:** No data corruption during spike

**Expected Business Result:** Spike resilience verified

**Cleanup:** Restore DB if needed

**Tags:** `performance,spike`

---
### Performance-SPIKE-177: Read — GET /api/users: 0→5000→0 in 3min

| Field | Value |
|-------|-------|
| **Module** | SPIKE |
| **Sub Module** | Spike Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running under normal load

**Test Data:** JMeter spike script

**Request Headers:** varies

**Steps:**
1. Establish baseline load on GET /api/users
2. Spike to peak within 30s
3. Sustain peak for 30s, then drop
4. Verify system recovers

**Expected Response:** System handles spike, recovers to baseline

**Expected DB State:** No data corruption during spike

**Expected Business Result:** Spike resilience verified

**Cleanup:** Restore DB if needed

**Tags:** `performance,spike`

---
### Performance-SPIKE-178: Auth — POST /api/login: 0→1000→0 in 2min

| Field | Value |
|-------|-------|
| **Module** | SPIKE |
| **Sub Module** | Spike Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running under normal load

**Test Data:** JMeter spike script

**Request Headers:** varies

**Steps:**
1. Establish baseline load on POST /api/login
2. Spike to peak within 30s
3. Sustain peak for 30s, then drop
4. Verify system recovers

**Expected Response:** System handles spike, recovers to baseline

**Expected DB State:** No data corruption during spike

**Expected Business Result:** Spike resilience verified

**Cleanup:** Restore DB if needed

**Tags:** `performance,spike`

---
### Performance-SPIKE-179: Write — POST /api/leads: 0→200→0 in 2min

| Field | Value |
|-------|-------|
| **Module** | SPIKE |
| **Sub Module** | Spike Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server running under normal load

**Test Data:** JMeter spike script

**Request Headers:** varies

**Steps:**
1. Establish baseline load on POST /api/leads
2. Spike to peak within 30s
3. Sustain peak for 30s, then drop
4. Verify system recovers

**Expected Response:** System handles spike, recovers to baseline

**Expected DB State:** No data corruption during spike

**Expected Business Result:** Spike resilience verified

**Cleanup:** Restore DB if needed

**Tags:** `performance,spike`

---
### Performance-SCALABILITY-180: GET /api/users at 50 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 50 concurrent users on GET /api/users
2. Measure throughput and response time at each level

**Expected Response:** System handles 50 concurrent users on GET /api/users

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-181: GET /api/users at 100 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 100 concurrent users on GET /api/users
2. Measure throughput and response time at each level

**Expected Response:** System handles 100 concurrent users on GET /api/users

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-182: GET /api/users at 200 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 200 concurrent users on GET /api/users
2. Measure throughput and response time at each level

**Expected Response:** System handles 200 concurrent users on GET /api/users

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-183: GET /api/users at 500 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 500 concurrent users on GET /api/users
2. Measure throughput and response time at each level

**Expected Response:** System handles 500 concurrent users on GET /api/users

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-184: GET /api/users at 1000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 1000 concurrent users on GET /api/users
2. Measure throughput and response time at each level

**Expected Response:** System handles 1000 concurrent users on GET /api/users

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-185: GET /api/users at 2000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 2000 concurrent users on GET /api/users
2. Measure throughput and response time at each level

**Expected Response:** System handles 2000 concurrent users on GET /api/users

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-186: GET /api/users at 5000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 5000 concurrent users on GET /api/users
2. Measure throughput and response time at each level

**Expected Response:** System handles 5000 concurrent users on GET /api/users

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-187: GET /api/users at 10000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 10000 concurrent users on GET /api/users
2. Measure throughput and response time at each level

**Expected Response:** System handles 10000 concurrent users on GET /api/users

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-188: GET /api/users at 20000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 20000 concurrent users on GET /api/users
2. Measure throughput and response time at each level

**Expected Response:** System handles 20000 concurrent users on GET /api/users

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-189: GET /api/users at 50000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 50000 concurrent users on GET /api/users
2. Measure throughput and response time at each level

**Expected Response:** System handles 50000 concurrent users on GET /api/users

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-190: GET /api/customers at 50 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 50 concurrent users on GET /api/customers
2. Measure throughput and response time at each level

**Expected Response:** System handles 50 concurrent users on GET /api/customers

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-191: GET /api/customers at 100 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 100 concurrent users on GET /api/customers
2. Measure throughput and response time at each level

**Expected Response:** System handles 100 concurrent users on GET /api/customers

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-192: GET /api/customers at 200 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 200 concurrent users on GET /api/customers
2. Measure throughput and response time at each level

**Expected Response:** System handles 200 concurrent users on GET /api/customers

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-193: GET /api/customers at 500 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 500 concurrent users on GET /api/customers
2. Measure throughput and response time at each level

**Expected Response:** System handles 500 concurrent users on GET /api/customers

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-194: GET /api/customers at 1000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 1000 concurrent users on GET /api/customers
2. Measure throughput and response time at each level

**Expected Response:** System handles 1000 concurrent users on GET /api/customers

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-195: GET /api/customers at 2000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 2000 concurrent users on GET /api/customers
2. Measure throughput and response time at each level

**Expected Response:** System handles 2000 concurrent users on GET /api/customers

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-196: GET /api/customers at 5000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 5000 concurrent users on GET /api/customers
2. Measure throughput and response time at each level

**Expected Response:** System handles 5000 concurrent users on GET /api/customers

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-197: GET /api/customers at 10000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 10000 concurrent users on GET /api/customers
2. Measure throughput and response time at each level

**Expected Response:** System handles 10000 concurrent users on GET /api/customers

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-198: GET /api/customers at 20000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 20000 concurrent users on GET /api/customers
2. Measure throughput and response time at each level

**Expected Response:** System handles 20000 concurrent users on GET /api/customers

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-199: GET /api/customers at 50000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 50000 concurrent users on GET /api/customers
2. Measure throughput and response time at each level

**Expected Response:** System handles 50000 concurrent users on GET /api/customers

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-200: GET /api/dashboard at 50 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 50 concurrent users on GET /api/dashboard
2. Measure throughput and response time at each level

**Expected Response:** System handles 50 concurrent users on GET /api/dashboard

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-201: GET /api/dashboard at 100 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 100 concurrent users on GET /api/dashboard
2. Measure throughput and response time at each level

**Expected Response:** System handles 100 concurrent users on GET /api/dashboard

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-202: GET /api/dashboard at 200 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 200 concurrent users on GET /api/dashboard
2. Measure throughput and response time at each level

**Expected Response:** System handles 200 concurrent users on GET /api/dashboard

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-203: GET /api/dashboard at 500 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 500 concurrent users on GET /api/dashboard
2. Measure throughput and response time at each level

**Expected Response:** System handles 500 concurrent users on GET /api/dashboard

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-204: GET /api/dashboard at 1000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 1000 concurrent users on GET /api/dashboard
2. Measure throughput and response time at each level

**Expected Response:** System handles 1000 concurrent users on GET /api/dashboard

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-205: GET /api/dashboard at 2000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 2000 concurrent users on GET /api/dashboard
2. Measure throughput and response time at each level

**Expected Response:** System handles 2000 concurrent users on GET /api/dashboard

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-206: GET /api/dashboard at 5000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 5000 concurrent users on GET /api/dashboard
2. Measure throughput and response time at each level

**Expected Response:** System handles 5000 concurrent users on GET /api/dashboard

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-207: GET /api/dashboard at 10000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 10000 concurrent users on GET /api/dashboard
2. Measure throughput and response time at each level

**Expected Response:** System handles 10000 concurrent users on GET /api/dashboard

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-208: GET /api/dashboard at 20000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 20000 concurrent users on GET /api/dashboard
2. Measure throughput and response time at each level

**Expected Response:** System handles 20000 concurrent users on GET /api/dashboard

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-209: GET /api/dashboard at 50000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 50000 concurrent users on GET /api/dashboard
2. Measure throughput and response time at each level

**Expected Response:** System handles 50000 concurrent users on GET /api/dashboard

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-210: GET /api/leads at 50 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 50 concurrent users on GET /api/leads
2. Measure throughput and response time at each level

**Expected Response:** System handles 50 concurrent users on GET /api/leads

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-211: GET /api/leads at 100 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 100 concurrent users on GET /api/leads
2. Measure throughput and response time at each level

**Expected Response:** System handles 100 concurrent users on GET /api/leads

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-212: GET /api/leads at 200 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 200 concurrent users on GET /api/leads
2. Measure throughput and response time at each level

**Expected Response:** System handles 200 concurrent users on GET /api/leads

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-213: GET /api/leads at 500 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 500 concurrent users on GET /api/leads
2. Measure throughput and response time at each level

**Expected Response:** System handles 500 concurrent users on GET /api/leads

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-214: GET /api/leads at 1000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 1000 concurrent users on GET /api/leads
2. Measure throughput and response time at each level

**Expected Response:** System handles 1000 concurrent users on GET /api/leads

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-215: GET /api/leads at 2000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 2000 concurrent users on GET /api/leads
2. Measure throughput and response time at each level

**Expected Response:** System handles 2000 concurrent users on GET /api/leads

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-216: GET /api/leads at 5000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 5000 concurrent users on GET /api/leads
2. Measure throughput and response time at each level

**Expected Response:** System handles 5000 concurrent users on GET /api/leads

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-217: GET /api/leads at 10000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 10000 concurrent users on GET /api/leads
2. Measure throughput and response time at each level

**Expected Response:** System handles 10000 concurrent users on GET /api/leads

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-218: GET /api/leads at 20000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 20000 concurrent users on GET /api/leads
2. Measure throughput and response time at each level

**Expected Response:** System handles 20000 concurrent users on GET /api/leads

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-219: GET /api/leads at 50000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 50000 concurrent users on GET /api/leads
2. Measure throughput and response time at each level

**Expected Response:** System handles 50000 concurrent users on GET /api/leads

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-220: POST /api/login at 50 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 50 concurrent users on POST /api/login
2. Measure throughput and response time at each level

**Expected Response:** System handles 50 concurrent users on POST /api/login

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-221: POST /api/login at 100 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 100 concurrent users on POST /api/login
2. Measure throughput and response time at each level

**Expected Response:** System handles 100 concurrent users on POST /api/login

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-222: POST /api/login at 200 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 200 concurrent users on POST /api/login
2. Measure throughput and response time at each level

**Expected Response:** System handles 200 concurrent users on POST /api/login

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-223: POST /api/login at 500 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 500 concurrent users on POST /api/login
2. Measure throughput and response time at each level

**Expected Response:** System handles 500 concurrent users on POST /api/login

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-224: POST /api/login at 1000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 1000 concurrent users on POST /api/login
2. Measure throughput and response time at each level

**Expected Response:** System handles 1000 concurrent users on POST /api/login

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-225: POST /api/login at 2000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 2000 concurrent users on POST /api/login
2. Measure throughput and response time at each level

**Expected Response:** System handles 2000 concurrent users on POST /api/login

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-226: POST /api/login at 5000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 5000 concurrent users on POST /api/login
2. Measure throughput and response time at each level

**Expected Response:** System handles 5000 concurrent users on POST /api/login

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-227: POST /api/login at 10000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 10000 concurrent users on POST /api/login
2. Measure throughput and response time at each level

**Expected Response:** System handles 10000 concurrent users on POST /api/login

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-228: POST /api/login at 20000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 20000 concurrent users on POST /api/login
2. Measure throughput and response time at each level

**Expected Response:** System handles 20000 concurrent users on POST /api/login

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-SCALABILITY-229: POST /api/login at 50000 concurrent users

| Field | Value |
|-------|-------|
| **Module** | SCALABILITY |
| **Sub Module** | Scalability Test |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | GET/POST |
| **Auto Candidate** | Yes |

**Preconditions:** Load testing tool ready

**Test Data:** JMeter scalability script

**Request Headers:** varies

**Steps:**
1. Gradually increase to 50000 concurrent users on POST /api/login
2. Measure throughput and response time at each level

**Expected Response:** System handles 50000 concurrent users on POST /api/login

**Expected DB State:** No data corruption at any load level

**Expected Business Result:** Scalability characteristics measured

**Cleanup:** None

**Tags:** `performance,scalability`

---
### Performance-RESPONSE-230: GET /api/users — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/users request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/users

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-231: GET /api/customers — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/customers request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/customers

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-232: GET /api/leads — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/leads request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/leads

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-233: GET /api/products — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/products` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/products request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/products

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-234: GET /api/tasks — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/tasks request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/tasks

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-235: GET /api/tickets — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/tickets request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/tickets

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-236: GET /api/orders — SLO: p95 < 300ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/orders request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 300ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/orders

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-237: GET /api/invoices — SLO: p95 < 300ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/invoices request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 300ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/invoices

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-238: GET /api/payments — SLO: p95 < 300ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/payments request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 300ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/payments

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-239: GET /api/contacts — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/contacts` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/contacts request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/contacts

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-240: GET /api/opportunities — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/opportunities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/opportunities request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/opportunities

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-241: GET /api/quotes — SLO: p95 < 300ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/quotes` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/quotes request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 300ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/quotes

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-242: GET /api/shipments — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/shipments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/shipments request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/shipments

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-243: GET /api/campaigns — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/campaigns` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/campaigns request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/campaigns

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-244: GET /api/activities — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/activities` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/activities request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/activities

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-245: GET /api/notes — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/notes` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/notes request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/notes

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-246: GET /api/meetings — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/meetings` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/meetings request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/meetings

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-247: GET /api/notifications — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/notifications` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/notifications request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/notifications

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-248: GET /api/comments — SLO: p95 < 200ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/comments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/comments request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 200ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/comments

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-249: GET /api/dashboard — SLO: p95 < 500ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/dashboard request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 500ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/dashboard

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-250: POST /api/customers — SLO: p95 < 500ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send POST /api/customers request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 500ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for POST /api/customers

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-251: POST /api/orders — SLO: p95 < 500ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/orders` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send POST /api/orders request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 500ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for POST /api/orders

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-252: POST /api/login — SLO: p95 < 300ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/login` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send POST /api/login request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 300ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for POST /api/login

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-253: POST /api/leads — SLO: p95 < 500ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/leads` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send POST /api/leads request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 500ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for POST /api/leads

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-254: POST /api/tickets — SLO: p95 < 500ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/tickets` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tickets request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 500ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for POST /api/tickets

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-255: POST /api/invoices — SLO: p95 < 500ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/invoices` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send POST /api/invoices request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 500ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for POST /api/invoices

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-256: POST /api/payments — SLO: p95 < 500ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/payments` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send POST /api/payments request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 500ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for POST /api/payments

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-257: POST /api/tasks — SLO: p95 < 500ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send POST /api/tasks request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 500ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for POST /api/tasks

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-RESPONSE-258: GET /api/customers/{id}/full-profile — SLO: p95 < 800ms

| Field | Value |
|-------|-------|
| **Module** | RESPONSE |
| **Sub Module** | Response Time SLO |
| **Priority** | P1 |
| **Severity** | Medium |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers/{id}/full-profile` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Server idle, minimal load

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Send GET /api/customers/{id}/full-profile request under no load 10 times
2. Record min/avg/max/p95 response time

**Expected Response:** p95 response time < 800ms

**Expected DB State:** No DB change

**Expected Business Result:** Response time SLO verified for GET /api/customers/{id}/full-profile

**Cleanup:** None

**Tags:** `performance,response-time`

---
### Performance-BULK-259: Bulk delete 100 resources

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk/Dataset Performance |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/bulk/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; large dataset seeded

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Execute performance scenario: Bulk delete 100 resources
2. Measure response time at 50/95/99 percentiles

**Expected Response:** Response time acceptable for dataset size

**Expected DB State:** DB consistent

**Expected Business Result:** Bulk/dataset performance measured

**Cleanup:** None

**Tags:** `performance,bulk`

---
### Performance-BULK-260: Bulk update 100 tasks

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk/Dataset Performance |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/bulk/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; large dataset seeded

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Execute performance scenario: Bulk update 100 tasks
2. Measure response time at 50/95/99 percentiles

**Expected Response:** Response time acceptable for dataset size

**Expected DB State:** DB consistent

**Expected Business Result:** Bulk/dataset performance measured

**Cleanup:** None

**Tags:** `performance,bulk`

---
### Performance-BULK-261: Bulk delete 1000 resources

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk/Dataset Performance |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/bulk/customers` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; large dataset seeded

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Execute performance scenario: Bulk delete 1000 resources
2. Measure response time at 50/95/99 percentiles

**Expected Response:** Response time acceptable for dataset size

**Expected DB State:** DB consistent

**Expected Business Result:** Bulk/dataset performance measured

**Cleanup:** None

**Tags:** `performance,bulk`

---
### Performance-BULK-262: Bulk update 1000 tasks

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk/Dataset Performance |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `POST /api/bulk/tasks` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; large dataset seeded

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Execute performance scenario: Bulk update 1000 tasks
2. Measure response time at 50/95/99 percentiles

**Expected Response:** Response time acceptable for dataset size

**Expected DB State:** DB consistent

**Expected Business Result:** Bulk/dataset performance measured

**Cleanup:** None

**Tags:** `performance,bulk`

---
### Performance-BULK-263: Pagination with 500000 audit log records

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk/Dataset Performance |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/audit-logs?page=100&size=50` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; large dataset seeded

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Execute performance scenario: Pagination with 500000 audit log records
2. Measure response time at 50/95/99 percentiles

**Expected Response:** Response time acceptable for dataset size

**Expected DB State:** DB consistent

**Expected Business Result:** Bulk/dataset performance measured

**Cleanup:** None

**Tags:** `performance,bulk`

---
### Performance-BULK-264: Search across 50000 audit logs

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk/Dataset Performance |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/audit-logs?action=CREATE` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; large dataset seeded

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Execute performance scenario: Search across 50000 audit logs
2. Measure response time at 50/95/99 percentiles

**Expected Response:** Response time acceptable for dataset size

**Expected DB State:** DB consistent

**Expected Business Result:** Bulk/dataset performance measured

**Cleanup:** None

**Tags:** `performance,bulk`

---
### Performance-BULK-265: Full-profile for customer with max relations

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk/Dataset Performance |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/customers/{id}/full-profile` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; large dataset seeded

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Execute performance scenario: Full-profile for customer with max relations
2. Measure response time at 50/95/99 percentiles

**Expected Response:** Response time acceptable for dataset size

**Expected DB State:** DB consistent

**Expected Business Result:** Bulk/dataset performance measured

**Cleanup:** None

**Tags:** `performance,bulk`

---
### Performance-BULK-266: Dashboard with max data

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk/Dataset Performance |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/dashboard` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; large dataset seeded

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Execute performance scenario: Dashboard with max data
2. Measure response time at 50/95/99 percentiles

**Expected Response:** Response time acceptable for dataset size

**Expected DB State:** DB consistent

**Expected Business Result:** Bulk/dataset performance measured

**Cleanup:** None

**Tags:** `performance,bulk`

---
### Performance-BULK-267: List all users with sort

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk/Dataset Performance |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/users?sort=firstName&order=asc` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; large dataset seeded

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Execute performance scenario: List all users with sort
2. Measure response time at 50/95/99 percentiles

**Expected Response:** Response time acceptable for dataset size

**Expected DB State:** DB consistent

**Expected Business Result:** Bulk/dataset performance measured

**Cleanup:** None

**Tags:** `performance,bulk`

---
### Performance-BULK-268: Load all products with pagination

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk/Dataset Performance |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/products?page=1&size=100` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; large dataset seeded

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Execute performance scenario: Load all products with pagination
2. Measure response time at 50/95/99 percentiles

**Expected Response:** Response time acceptable for dataset size

**Expected DB State:** DB consistent

**Expected Business Result:** Bulk/dataset performance measured

**Cleanup:** None

**Tags:** `performance,bulk`

---
### Performance-BULK-269: Search across all leads

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk/Dataset Performance |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/leads?search=a` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; large dataset seeded

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Execute performance scenario: Search across all leads
2. Measure response time at 50/95/99 percentiles

**Expected Response:** Response time acceptable for dataset size

**Expected DB State:** DB consistent

**Expected Business Result:** Bulk/dataset performance measured

**Cleanup:** None

**Tags:** `performance,bulk`

---
### Performance-BULK-270: Filter tickets by multiple criteria

| Field | Value |
|-------|-------|
| **Module** | BULK |
| **Sub Module** | Bulk/Dataset Performance |
| **Priority** | P2 |
| **Severity** | Low |
| **Test Type** | Performance |
| **Endpoint** | `GET /api/tickets?status=OPEN&priority=HIGH&category=BUG` |
| **Method** | varies |
| **Auto Candidate** | Yes |

**Preconditions:** Authenticated; large dataset seeded

**Test Data:** accessToken

**Request Headers:** Authorization:Bearer {token}

**Steps:**
1. Execute performance scenario: Filter tickets by multiple criteria
2. Measure response time at 50/95/99 percentiles

**Expected Response:** Response time acceptable for dataset size

**Expected DB State:** DB consistent

**Expected Business Result:** Bulk/dataset performance measured

**Cleanup:** None

**Tags:** `performance,bulk`

---
