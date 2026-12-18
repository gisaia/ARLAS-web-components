# Test Execution and Runner Setup Guide

This guide describes the test tools, directory layout, commands, and runner rules for the 3-layer testing strategy in `specs/validation_and_testing/testing_strategy.md`.

---

## 1. Test Layout and Configuration Files

```text
projects/arlas-visualisation-comparator/
├── vitest.unit.config.ts          # @unit runner config (environment: 'node', DOM-free)
├── vitest.integration.config.ts   # @integration runner config (environment: 'jsdom', TestBed + Fakes)
├── playwright.config.ts           # @e2e runner config (Chromium + SwiftShader + TEST_BASE_URL)
└── tests/
    ├── testing_guide.md           # Tool setup and run guide (this document)
    ├── unit/                      # @unit Gherkin step definitions and pure domain or store tests
    ├── integration/               # @integration step definitions and in-memory MapLibre/Swipe fakes
    ├── e2e/                       # @e2e Playwright step definitions and local page.route() mocks
    └── fixtures/                  # Typed builders, scenario presets, local map assets
```

- **Directory Cleanup Rule:** Delete the `.gitkeep` file in a subfolder (`unit/`, `integration/`, `e2e/`, or `fixtures/`) as soon as you add real files to it.

---

## 2. Tooling Stack and Tag Routing

Test runners run `.feature` scenarios in `specs/validation_and_testing/gherkin_scenarios/` across layers with no duplicate step definitions:

| Tag | Runner and Environment | Libraries and Helpers | Location |
| :--- | :--- | :--- | :--- |
| **`@unit`** | Vitest 4 (`environment: 'node'`) | `@amiceli/vitest-cucumber` (`includeTags: ['unit']`), `ajv`, `ajv-formats` (`ajv/dist/2020`) | `tests/unit/` |
| **`@integration`** | `@angular/build:unit-test` + Vitest (`environment: 'jsdom'`) | `@amiceli/vitest-cucumber` (`includeTags: ['integration']`), Angular `TestBed` (zoneless), CDK Harnesses, `InMemoryMapEngineAdapter`, `InMemorySwipeAdapter` | `tests/integration/` |
| **`@e2e`** | Playwright (`@playwright/test`) | `playwright-bdd` (`tags: '@e2e'`), headless Chromium (`--use-gl=angle --use-angle=swiftshader`), `page.route()` local mocks | `tests/e2e/` |

---

## 3. Running Tests

Run tests from the monorepo root with the npm scripts in the root `package.json`:

```json
{
  "test-comparator:unit": "vitest run --config projects/arlas-visualisation-comparator/vitest.unit.config.ts",
  "test-comparator:integration": "ng test arlas-visualisation-comparator --runner-config projects/arlas-visualisation-comparator/vitest.integration.config.ts",
  "test-comparator:e2e": "bddgen --config projects/arlas-visualisation-comparator/playwright.config.ts && playwright test --config projects/arlas-visualisation-comparator/playwright.config.ts --grep @e2e",
  "test-comparator:vitest": "npm run test-comparator:unit && npm run test-comparator:integration",
  "test-comparator:all": "npm run test-comparator:vitest && npm run test-comparator:e2e"
}
```

### Run by Layer
- **Unit (`@unit`):** `npm run test-comparator:unit`
- **Integration (`@integration`):** `npm run test-comparator:integration`
- **Fast WebGL-free CI suite (`@unit` and `@integration`):** `npm run test-comparator:vitest`
- **E2E (`@e2e`):**
  ```bash
  TEST_BASE_URL=http://localhost:4200/comparator-demo TEST_ENV=local npm run test-comparator:e2e
  ```

### Run by EARS Rule (`@REG-*`)
- **Vitest (`@unit` or `@integration`):** `npm run test-comparator:unit -- -t "@REG-ASSIGN-03"`
- **Playwright (`@e2e`):** `npm run test-comparator:e2e -- --grep "@REG-LAYOUT-02"`

---

## 4. Environment Configuration (`@e2e`)

E2E tests open the `/comparator-demo` route of `arlas-web-components-demo` using these environment variables:

```bash
# Target comparator demo URL (default: http://localhost:4200/comparator-demo)
export TEST_BASE_URL="http://localhost:4200/comparator-demo"

# Target environment name (default: local)
export TEST_ENV="local"
```

---

## 5. Runner Guardrails

- **Fail on Empty Suites or Missing Steps:** Set `passWithNoTests: false` in both Vitest configs. Set `missingSteps: 'fail-on-gen'` in `playwright-bdd`. These settings make the run fail immediately when steps are missing or filters match zero tests.
- **Test Independence:** Each test or scenario must create its own store and fixtures and clear its state after the run. All suites must run in any order with the same result.
