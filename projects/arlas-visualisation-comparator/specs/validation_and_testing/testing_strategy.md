# Multi-Layered Testing Strategy & Verification Architecture

This document defines the automated verification architecture for the project, establishing traceability from declarative EARS requirements to executable test suites within the Spec-Driven Development (SDD) process.

---

## 1. Traceability & The Gherkin Bridge

To maintain complete traceability between product specifications and executable tests:

1. **EARS Rules:** Declarative requirements are recorded as Easy Approach to Requirements Syntax (EARS) rules in `specs/validation_and_testing/rules/`. Each rule has an explicit status: `REG-<DOMAIN>-<NUM> [<STATUS>]`.
2. **Gherkin Scenarios:** Every EARS rule is mapped to one or more executable `.feature` files in `specs/validation_and_testing/gherkin_scenarios/`, tagged with `@REG-XX` and execution layer tags.
3. **Automated Step Definitions:** Test runners execute these Gherkin scenarios against the codebase. Step definitions must perform real runtime assertions.

---

## 2. Multi-Layered Testing Architecture

The test suite is structured into three classic tiers:

```text
  ┌─────────────────────────────────────────────────────────┐
  │                 Layer 3: E2E Tests                      │
  │     End-to-end user journeys, UI flows, CLI executions   │
  │                     (tests/e2e/)                        │
  └───────────────────────────┬─────────────────────────────┘
                              │
  ┌───────────────────────────▼─────────────────────────────┐
  │             Layer 2: Integration Tests                  │
  │    Subsystem boundaries, API endpoints, data persistence│
  │                 (tests/integration/)                    │
  └───────────────────────────┬─────────────────────────────┘
                              │
  ┌───────────────────────────▼─────────────────────────────┐
  │                Layer 1: Unit Tests                      │
  │     Isolated domain logic, algorithms, pure transforms  │
  │                    (tests/unit/)                        │
  └─────────────────────────────────────────────────────────┘
```

### Layer 1: Unit Tests (Fast & Isolated)
- **Scope:** Pure functions, domain calculations, schema validators, isolated utility helpers.
- **Constraints:** Zero network, filesystem, or database I/O. Must execute in milliseconds.
- **Location:** `tests/unit/` (or co-located with source components per conventions).

### Layer 2: Integration Tests (Boundaries & Contracts)
- **Scope:** API routes, database queries, message queues, external service adapters.
- **Execution:** Runs against real or containerized testing dependencies (test database, mock servers).
- **Location:** `tests/integration/`.

### Layer 3: End-to-End (E2E) Tests (System Verification)
- **Scope:** Full-stack user journeys in browser, complete batch pipeline executions, or CLI command invocations against running services.
- **Execution:** Black-box verification against integrated runtime environments.
- **Location:** `tests/e2e/`.

---

## 3. Tag-Based Routing & Runner Separation

To prevent redundant step definitions and eliminate empty stubs across test runners, Gherkin scenarios use standard layer tags:

| Tag | Target Layer | Runner Examples |
| :--- | :--- | :--- |
| **`@e2e`** | Full-system browser or CLI journeys | Playwright, Cypress, Cucumber.js, Pytest CLI runner |
| **`@integration`** | Subsystem & API endpoint contracts | Pytest-BDD, Supertest, Mocha |
| **`@unit`** | Isolated calculation or state logic | Vitest, Pytest, Jest |

Test runner scripts are configured to filter scenarios by tags (e.g. `--tags '@e2e'` or `-m "integration"`), avoiding the need to author empty step definitions for irrelevant layers.

---

## 4. Quality Invariants

- **Zero-Stub Testing:** Every step definition must execute real verification logic (checking HTTP status codes, DOM content, database rows, or process exit codes). Placeholder `pass` statements, empty blocks, or trivial assertions (`assert True`) are critical governance violations.
- **Environment-Driven Configuration:** All automated integration and E2E suites consume target endpoints via environment variables (e.g. `TEST_BASE_URL` defaulting to `http://localhost`).
