# Spec-Driven Development (SDD) Process & Lifecycle

This document defines the Spec-Driven Development (SDD) methodology, directory roles within `specs/`, and the feature delivery lifecycle.

---

## 1. Directory Roles in `specs/`

| Directory / File | Role | Primary Phase |
| :--- | :--- | :--- |
| **`specs/constitution.md`** | **Architectural Charter.** Supreme invariants, patterns, anti-patterns, and quality gates. | Continuous governance |
| **`specs/process.md`** | **Operational Lifecycle.** Feature phases, state machines, and promotion gates (this document). | Continuous workflow |
| **`specs/app_specification/functional/`** | **Domain Baseline ("The What").** System purpose, ubiquitous glossary, and core workflows. | Spec & refinement |
| **`specs/app_specification/technical/`** | **Architecture Baseline ("The How").** Component blueprints, runtime topologies, and data models. | Planning |
| **`specs/app_specification/interfaces/`** | **Boundaries & Touchpoints.** UI/UX, API, CLI, and data contract specifications. | Planning & interface sync |
| **`specs/conventions/`** | **Engineering Standards.** Shared guidelines and technology-specific catalog conventions. | Planning & Implementation |
| **`specs/skills/`** | **Agent Skills.** Custom operational skills loaded dynamically by AI assistants. | Planning & Execution |
| **`specs/decisions/adr_log.md`** | **Decisions (ADRs).** Context and rationale for one-off, hard-to-reverse architectural choices. | Planning & Arch Review |
| **`specs/features/features_state.md`** | **Central Backlog Tracker.** Inventory of planned, active, and completed features. | Lifecycle tracking |
| **`specs/features/<feature-name>/`** | **Feature Epics.** Scoped deliverables (`spec.md`, `plan.md`, `tasks.md`) for individual features. | Feature lifecycle |
| **`specs/validation_and_testing/`** | **Verification Assets.** Declarative EARS rules, executable Gherkin scenarios, and test strategy. | Verification & promotion |

> ℹ️ **Directory Cleanup Rule:** Directory skeletons use `.gitkeep` files so Git tracks empty folders. As soon as a folder receives actual specification or implementation files, delete its `.gitkeep` file to keep the repository clean.

---

## 2. End-to-End Feature Lifecycle

```text
  ┌─────────────────────────────────────────────────────────────┐
  │ 1. Upstream Preparation & Backlog Registration              │
  │    - Update specs/app_specification/ (if system-wide)       │
  │    - Register feature in specs/features/features_state.md   │
  └──────────────────────────────┬──────────────────────────────┘
                                 │
                                 ▼
  ┌─────────────────────────────────────────────────────────────┐
  │ 2. Feature Specification                                    │
  │    - Author requirements in specs/features/<slug>/spec.md   │
  │    - Add EARS rules to specs/validation_and_testing/rules/   │
  │    - Author Gherkin scenarios in .../gherkin_scenarios/     │
  └──────────────────────────────┬──────────────────────────────┘
                                 │
                                 ▼
  ┌─────────────────────────────────────────────────────────────┐
  │ 3. Technical Planning                                       │
  │    - Author specs/features/<slug>/plan.md                   │
  │    - Align against active conventions & app_specification/  │
  │    - Identify test layers, data contracts, and boundaries   │
  └──────────────────────────────┬──────────────────────────────┘
                                 │
                                 ▼
  ┌─────────────────────────────────────────────────────────────┐
  │ 4. Task Breakdown                                           │
  │    - Generate ordered checklist in .../<slug>/tasks.md      │
  └──────────────────────────────┬──────────────────────────────┘
                                 │
                                 ▼
  ┌─────────────────────────────────────────────────────────────┐
  │ 5. Implementation                                           │
  │    - Code changes strictly following active conventions     │
  │    - Author real test step definitions (Zero-Stub rule)     │
  └──────────────────────────────┬──────────────────────────────┘
                                 │
                                 ▼
  ┌─────────────────────────────────────────────────────────────┐
  │ 6. Automated Verification & Promotion                       │
  │    - Execute automated test suite (100% green pass)         │
  │    - Promote EARS rules: [GHERKIN] ──▶ [IMPLEMENTED]        │
  │    - Update features_state.md ──▶ [implemented] / [done]    │
  └─────────────────────────────────────────────────────────────┘
```

---

## 3. Requirement & Feature Lifecycle State Machines

### EARS Rule Lifecycle (`specs/validation_and_testing/rules/`)

Each requirement in `rules/` uses the tag `REG-<DOMAIN>-<NUM> [<STATUS>]`:

```text
  [DRAFT] ──────▶ [GHERKIN] ──────▶ [IMPLEMENTED] ──────▶ [OBSOLETE]
  Specified,      Gherkin           Code & real tests     Superceded or
  no scenario     scenario          pass 100% green       retired
  authored yet    written           (Zero-Stub)
```

- **`[DRAFT]`**: Requirement is written, but no Gherkin scenario exists yet.
- **`[GHERKIN]`**: Scenario authored and tagged (`@REG-XX`), tests/code pending.
- **`[IMPLEMENTED]`**: Real assertion tests pass green in target environment.
- **`[OBSOLETE]`**: Retired requirement kept temporarily for traceability.

> ⚠️ **Promotion Gate:** Transitioning any rule to `[IMPLEMENTED]` without passing automated test execution with real assertions is strictly prohibited.

### Feature Backlog Lifecycle (`specs/features/features_state.md`)

- **`todo`**: Feature is specified in product requirements; implementation has not started.
- **`in-progress`**: Feature epic is planned and actively being developed.
- **`implemented`**: Code is complete and automated tests pass green.
- **`done`**: Feature is fully verified in the integrated environment and ready for release.

---

## 4. Developer & Agent Checklist

When introducing a new capability or updating an existing one:

1. [ ] **Backlog Registration**: Add or update the entry in `specs/features/features_state.md` with status `todo`.
2. [ ] **Specification**: Write `specs/features/<slug>/spec.md`. Centralize functional rules in `rules/` (`[GHERKIN]`) and scenarios in `gherkin_scenarios/` tagged with `@REG-XX` and layer tags (`@e2e`, `@integration`, `@unit`).
3. [ ] **Planning**: Write `specs/features/<slug>/plan.md` checking active conventions and architecture contracts.
4. [ ] **Task Breakdown**: Write ordered tasks in `specs/features/<slug>/tasks.md`.
5. [ ] **Implementation**: Implement code and tests. Enforce the Zero-Stub rule (real runtime assertions, no dummy passes).
6. [ ] **Automated Test Run**: Execute test suites. Must pass 100% green.
7. [ ] **Promotion & Living Sync**: Promote EARS rules to `[IMPLEMENTED]`. Update `specs/features/features_state.md` to `implemented` or `done`. If domain models or architecture evolved, update `specs/app_specification/`.
8. [ ] **Directory Hygiene**: Delete `.gitkeep` from any folder that now contains files.
