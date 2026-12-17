# Project Specifications Guide

This document provides a complete navigation guide and structural overview of the `specs/` directory ecosystem.

---

## 1. Structure of `specs/`

The `specs/` directory serves as the single source of truth for requirements, architectural standards, engineering conventions, and testing specifications.

```text
specs/
├── constitution.md               # Core architectural invariants & non-negotiable rules
├── process.md                    # 6-phase SDD lifecycle, state machines & promotion gates
├── specifications_guide.md       # Structural index & directory guide (this document)
├── app_specification/             # Global product specifications (living vision)
│   ├── functional/               # Domain vision, glossary, workflows ("The What")
│   ├── technical/                # System architecture, data model ("The How")
│   └── interfaces/               # UI/UX, API, CLI, data contracts ("The Boundaries")
├── conventions/                  # Engineering conventions & quality guardrails
│   ├── git_workflow.md           # Git branches, commits, PR rules
│   ├── code_style.md             # Clean code, naming, formatting
│   ├── error_handling.md         # Error modeling & propagation
│   └── catalog/                  # Modular technology packs (React, Angular, Python)
├── skills/                       # Custom agent skills (invoked by AI coding assistants)
├── decisions/                    # Architecture Decision Records (ADR log)
│   └── adr_log.md                # Template and historical decision index
├── features/                     # Feature backlog & active feature epics
│   ├── features_state.md         # Central backlog progress tracker
│   └── <feature-name>/           # Scoped feature epics (spec.md, plan.md, tasks.md)
└── validation_and_testing/       # Requirements verification & testing assets
    ├── testing_strategy.md       # 3-tier testing model & tag routing
    ├── rules/                    # Centralized EARS requirement rules
    └── gherkin_scenarios/        # Centralized executable Gherkin feature files
```

---

## 2. Living Specifications Workflow

Specifications are living contracts designed to be maintained throughout development:

1. **Top-Level Baseline (`app_specification/`):** Maintain global architectural and functional realities. When domain concepts or architectural components shift, update these documents immediately.
2. **Feature Epics (`features/<feature-name>/`):** Created during feature design. Contains feature-scoped `spec.md`, `plan.md`, and `tasks.md`.
3. **Verification Assets (`validation_and_testing/`):** Centralizes all declarative EARS rules (`rules/`) and executable Gherkin scenarios (`gherkin_scenarios/`). Scenarios reference EARS IDs (e.g. `@REG-CORE-01`).
4. **Skills (`skills/`):** Custom operational workflows placed in `specs/skills/<skill-name>/SKILL.md` are automatically recognized and executed by AI coding assistants.

> ℹ️ **Directory Cleanup Rule:** Directory skeletons use `.gitkeep` files so Git tracks empty folders. As soon as a folder receives actual specification or implementation files, delete its `.gitkeep` file to keep the repository clean.
