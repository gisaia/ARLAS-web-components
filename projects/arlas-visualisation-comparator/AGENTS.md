# AI Agent Progressive Disclosure Guide (AGENTS.md)

This document is the canonical progressive disclosure index for AI coding assistants working in this repository. It directs agents to authoritative sources of truth to ensure architectural compliance, code consistency, and correct implementation boundaries.

---

## 1. Core Directives

> 🔴 **MANDATORY DIRECTIVE — CONSTITUTION & CONVENTIONS COMPLIANCE:**
> The Architectural Constitution ([`specs/constitution.md`](specs/constitution.md)) and all active conventions ([`specs/conventions/`](specs/conventions/)) MUST be strictly respected whenever any code, test, configuration, or specification is created, edited, or refactored.

> 🔴 **MANDATORY DIRECTIVE — ACTIVE CLARIFICATION & BIDIRECTIONAL SPEC SYNC:**
> 1. **Deep Exploration:** Before formulating plans or code, agents MUST thoroughly inspect existing specifications (`specs/app_specification/`), the Constitution, active conventions, and centralized EARS rules. Do NOT guess domain logic or architecture.
> 2. **Proactive Clarification:** When requirements, interfaces, or constraints are ambiguous, agents MUST ask targeted clarification questions with clear options and tradeoffs rather than making unverified assumptions.
> 3. **Bidirectional Spec Sync:** Specifications are living contracts. Whenever design choices or implementation discoveries alter domain models or system boundaries, agents MUST immediately update the corresponding files in `specs/app_specification/` and `specs/validation_and_testing/rules/`.
> 4. **Zero-Stub Testing:** Every test step definition must execute real functional assertions against runtime state, responses, or storage. Empty assertions, mock stubs verifying nothing, or `pass` placeholders are strict governance violations.

---

## 2. Verified Sources of Truth

All specifications, architectural principles, and operational rules live under `specs/`:

| Path | Role & Content |
| :--- | :--- |
| **[`specs/constitution.md`](specs/constitution.md)** | **Architectural Constitution:** Supreme non-negotiable invariants, imposed patterns, prohibited anti-patterns, and quality gates. |
| **[`specs/process.md`](specs/process.md)** | **SDD Process & Lifecycle:** 6-phase feature lifecycle, EARS state machine (`[DRAFT]` ➔ `[GHERKIN]` ➔ `[IMPLEMENTED]`), and promotion gates. |
| **[`specs/specifications_guide.md`](specs/specifications_guide.md)** | **Specifications Guide:** Complete directory map and structure overview. |
| **[`specs/app_specification/`](specs/app_specification/)** | **Living Product Baseline:** Global domain vision (`functional/overview.md`, `glossary.md`, `workflows.md`), architecture (`technical/architecture.md`, `data_model.md`), and interfaces (`interfaces/`). |
| **[`specs/conventions/`](specs/conventions/)** | **Active Conventions:** Core rules (`git_workflow.md`, `code_style.md`, `error_handling.md`) and stack conventions activated from `specs/conventions/catalog/`. |
| **[`specs/skills/`](specs/skills/)** | **Custom Agent Skills:** Dedicated directory for domain-specific agent skills (`specs/skills/<skill-name>/SKILL.md`). |
| **[`specs/decisions/adr_log.md`](specs/decisions/adr_log.md)** | **Decisions Log (ADR):** Context and rationale for one-off, hard-to-reverse architectural choices. |
| **[`specs/features/features_state.md`](specs/features/features_state.md)** | **Feature Backlog Tracker:** Inventory of all features and their status (`todo`, `in-progress`, `implemented`, `done`). |
| **[`specs/validation_and_testing/`](specs/validation_and_testing/)** | **Validation & Testing Assets:** Testing strategy (`testing_strategy.md`), EARS rules (`rules/`), and Gherkin scenarios (`gherkin_scenarios/`). |
| **[`tests/`](tests/)** | **Automated Test Suites:** Layered test directories (`e2e/`, `integration/`, `unit/`, `fixtures/`) and runner guide (`tests/testing_guide.md`). |

---

## 3. Technology Conventions & Catalog Activation

The template provides core generic conventions in `specs/conventions/` and modular, technology-specific conventions in `specs/conventions/catalog/`:

- **Active Core Conventions:**
  - `specs/conventions/git_workflow.md`: Branching, conventional commits, PR guidelines.
  - `specs/conventions/code_style.md`: Readability, guard clauses, single responsibility.
  - `specs/conventions/error_handling.md`: Explicit error modeling, prohibition of silent swallowing.
  - Angular: `specs/conventions/component_and_signals.md`, `specs/conventions/services_and_di.md`, `specs/conventions/testing_angular.md`.

---

## 4. Custom Agent Skills

Custom agent skills live in `specs/skills/<skill-name>/SKILL.md`:
- When an AI agent encounters a task matching a skill defined in `specs/skills/`, the agent must inspect and follow the instructions in that skill's `SKILL.md`.
- Skills follow standard Markdown skill structure with optional YAML frontmatter.

---

## 5. Development Lifecycle Summary

Feature development follows the 6-phase SDD lifecycle detailed in [`specs/process.md`](specs/process.md):

1. **Backlog Registration:** Register feature in `specs/features/features_state.md` with status `todo`.
2. **Specification:** Author EARS rules in `specs/validation_and_testing/rules/` (`[GHERKIN]`), Gherkin scenarios in `gherkin_scenarios/` tagged with `@REG-XX` and layer tags (`@e2e`, `@integration`, `@unit`), and feature epic in `specs/features/<slug>/spec.md`.
3. **Planning:** Formulate technical plan in `specs/features/<slug>/plan.md` checking active conventions and architectural contracts.
4. **Tasks:** Break down sequential tasks in `specs/features/<slug>/tasks.md`.
5. **Implementation:** Develop code and tests strictly adhering to active conventions and zero-stub testing rules.
6. **Verification & Promotion:** Execute the automated test suite (100% green pass), promote EARS rules to `[IMPLEMENTED]`, and update `specs/features/features_state.md` to `implemented` or `done`.
7. **Directory Hygiene:** Delete `.gitkeep` from any directory once actual files are added.
