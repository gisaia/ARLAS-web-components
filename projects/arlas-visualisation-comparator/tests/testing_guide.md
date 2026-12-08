# Test Execution & Runner Setup Guide

This directory houses automated test suites across the 3-tier testing architecture defined in `specs/validation_and_testing/testing_strategy.md`.

---

## 1. Directory Structure

```text
tests/
├── e2e/              # End-to-end system tests (UI journeys, CLI runs, full pipeline executions)
├── integration/      # Subsystem tests, database queries, API route contracts
├── unit/             # Fast isolated logic tests (or co-located next to source files)
├── fixtures/         # Shared sample datasets, static mock payloads, configuration files
└── testing_guide.md  # Test runner instructions & execution conventions (this document)
```

> ℹ️ **Directory Cleanup Rule:** As soon as a test subfolder (`e2e/`, `integration/`, `unit/`, `fixtures/`) receives actual test files, delete its `.gitkeep` file.

---

## 2. Test Layer Routing & Gherkin Tags

Scenarios defined in `specs/validation_and_testing/gherkin_scenarios/` route to test suites based on Gherkin tags:

| Tag | Purpose | Suggested Tooling | Location |
| :--- | :--- | :--- | :--- |
| **`@e2e`** | Full-stack user journeys, browser flows, CLI executions | Playwright, Cucumber.js, Cypress, Pytest CLI | `tests/e2e/` |
| **`@integration`** | HTTP endpoints, database operations, external mocks | Pytest-BDD, Supertest, Mocha | `tests/integration/` |
| **`@unit`** | Isolated domain math, pure transforms, schema checks | Vitest, Pytest, Jest | `tests/unit/` (or co-located) |

---

## 3. Configuring Test Runners

This template is technology-agnostic. Connect your chosen language test framework following these conventions:

### Option A: Python (`pytest` + `pytest-bdd`)
1. Create `pyproject.toml` or `requirements.txt` in the project root with `pytest` and `pytest-bdd`.
2. Configure pytest markers in `pyproject.toml` or `tests/conftest.py` to recognize `@e2e`, `@integration`, and `@unit`.
3. Run tests by layer:
   ```bash
   pytest -m "e2e" tests/e2e/
   pytest -m "integration" tests/integration/
   pytest tests/unit/
   ```

### Option B: Node / TypeScript (`Playwright` + `@cucumber/cucumber` / `Vitest`)
1. Create `package.json` with test runner devDependencies.
2. In `tests/e2e/`, implement step definitions in TypeScript importing Gherkin scenarios with the tag filter:
   ```bash
   cucumber-js tests/e2e/steps/ --tags "@e2e" specs/validation_and_testing/gherkin_scenarios/*.feature
   ```
3. Run unit tests via Vitest:
   ```bash
   vitest run
   ```

---

## 4. Environment-Driven Configuration

All tests must accept target endpoints and credentials via environment variables with sane local defaults:

```bash
# Target base URL for API and E2E journeys (defaults to localhost:8080)
export TEST_BASE_URL="http://localhost:8080"

# Target environment name
export TEST_ENV="local"
```

---

## 5. Quality Invariants

- **Zero-Stub Testing:** Every test step definition must execute active assertion logic verifying HTTP responses, DOM content, database state, or exit codes. Empty blocks or placeholder `pass` statements are strictly prohibited.
- **Independence:** Individual tests must be idempotent and runnable in any sequence without relying on side effects from previous tests.
