# Architectural Constitution

Status: Ratified
Governance: Non-negotiable architectural charter

> Single canonical source of truth for project architectural invariants, required patterns, prohibited anti-patterns, and quality gates. All rule tags (`[INVARIANT]`, `[PATTERN]`, `[ANTI-PATTERN]`) are authoritative.

## 1. Rule Format

- `[INVARIANT]`: A non-negotiable system property or constraint that must always hold true.
- `[PATTERN]`: A mandatory implementation solution or design standard.
- `[ANTI-PATTERN]`: An explicitly prohibited implementation choice or practice.

## 2. Architecture & Boundaries

[INVARIANT] Explicit Boundaries: Systems, components, and modules must expose explicit interfaces, typed contracts, or schemas. Direct cross-boundary coupling, hidden internal reach-throughs, and circular dependencies are prohibited.

[INVARIANT] Single Source of Truth: Every domain entity, configuration value, and business rule has exactly one authoritative owner. Duplication of domain logic or contract definitions across modules is prohibited.

[PATTERN] Dependency Inversion: High-level business logic must depend on abstractions or explicit service boundaries rather than low-level concrete implementations, external drivers, or direct transport details.

## 3. Engineering Craft & Code Quality

[PATTERN] Guard Clauses: Functions and methods must use guard clauses and early returns to handle preconditions, validation checks, and edge cases, eliminating deeply nested control structures.

[PATTERN] Explicit Error Handling: Failures and operational errors must be surfaced through typed exceptions or structured result types. Errors must capture relevant context at the failure point.

[ANTI-PATTERN] Silent Failure Swallowing: Catching errors without logging, rethrowing, or handling them (e.g. empty catch/except blocks or generic ignores) is strictly forbidden.

[ANTI-PATTERN] Hardcoded Secrets: Committing passwords, API tokens, encryption keys, or environment-specific URLs is strictly prohibited. All sensitive values and deployment endpoints must be provided through external environment variables.

[ANTI-PATTERN] Unbounded Floating-Point Equality: Comparing floating-point numbers for direct equality is strictly prohibited. Computations must evaluate differences against explicit tolerance thresholds (epsilon) or use exact decimal representations.

## 4. Verification & Testing Standards

[INVARIANT] Requirements Traceability: Functional requirements must be recorded as declarative EARS rules in `specs/validation_and_testing/rules/` and bridged to executable acceptance scenarios in `specs/validation_and_testing/gherkin_scenarios/` tagged with the corresponding rule ID (e.g. `@REG-XX`).

[INVARIANT] Tag-Based Test Routing: Test scenarios must carry appropriate layer tags (`@e2e`, `@integration`, `@unit`) so that automated test runners execute only the relevant scenarios without duplicating step definitions.

[INVARIANT] Zero-Stub Testing: Every test step definition must execute active, functional verification logic against runtime state, HTTP responses, database records, UI output, or process exits. Empty assertions, placeholder `pass` blocks, and unresolved test stubs are critical governance violations.

[INVARIANT] Test Execution Gate: No code contribution, feature branch, or pull request may be validated or merged without a 100% green pass of the relevant automated test suite. Manual verification is never a substitute for automated tests.

## 5. SDD Governance & Living Specifications

[INVARIANT] Spec Before Code: Every non-trivial feature, architectural shift, or contract change must be preceded by a formal specification in `specs/features/<feature-name>/spec.md` or an update to `specs/app_specification/`.

[PATTERN] Living Specification Sync: Specifications are living contracts. When implementation discoveries, user feedback, or technical constraints alter business logic or data contracts, agents and developers must immediately update `specs/app_specification/` and relevant EARS rules.

[INVARIANT] Feature Backlog Tracking: The operational status of every application feature must be tracked in `specs/features/features_state.md` following the standard lifecycle (`todo` ➔ `in-progress` ➔ `implemented` ➔ `done`).

[INVARIANT] English Language Mandate: All specifications, code, comments, commit messages, identifiers, and tests must be written exclusively in English.
