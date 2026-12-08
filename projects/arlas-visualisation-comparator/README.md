# Specification-Driven Development (SDD) Project Template

A technology-agnostic project template for building software using **Specification-Driven Development (SDD)** with AI coding assistants.

---

## 1. Overview & Philosophy

This template establishes a disciplined, specification-first workflow where requirements, architectural contracts, and test criteria precede code implementation:

- **Spec Before Code:** Implementation begins only after domain rules, contracts, and test scenarios are authored.
- **Single Source of Truth:** Specifications live in `specs/`, tracking living architecture and functional rules.
- **Traceability:** Requirements (EARS syntax) map directly to executable acceptance scenarios (Gherkin syntax) and automated tests.
- **Zero-Stub Testing:** Every test asserts observable runtime behaviors (status codes, DOM content, database records, exit codes). Placeholder `pass` statements or empty mocks are strictly prohibited.
- **Technology Agnostic:** Works for frontend applications (Angular, React), backend APIs (Python, Node.js, Go), data processing pipelines, CLI tools, or full-stack architectures.

---

## 2. Directory Layout Tour

```text
├── AGENTS.md                                   # Canonical AI coding assistant progressive disclosure guide
├── README.md                                   # Root template onboarding & setup instructions (this file)
├── specs/
│   ├── constitution.md                         # Non-negotiable architectural invariants & quality gates
│   ├── process.md                              # 6-phase SDD lifecycle, state machine & promotion gates
│   ├── specifications_guide.md                 # Specifications directory map and reference
│   ├── app_specification/                      # Living product baseline
│   │   ├── functional/                         # overview.md, glossary.md, workflows.md
│   │   ├── technical/                          # architecture.md, data_model.md
│   │   └── interfaces/                         # ui_ux/, api/, cli/, data_contracts/
│   ├── conventions/                            # Active engineering rules (git, code style, error handling)
│   │   └── catalog/                            # Stack packs (frontend/react, frontend/angular, backend/python, data_processing/python)
│   ├── skills/                                 # Custom agent skills (specs/skills/<skill-name>/SKILL.md)
│   ├── decisions/                              # Architecture Decision Records (adr_log.md)
│   ├── features/                               # features_state.md backlog tracker & feature epics
│   └── validation_and_testing/                 # testing_strategy.md, rules/, gherkin_scenarios/
└── tests/
    ├── e2e/                                    # System & end-to-end user journeys
    ├── integration/                            # Subsystem & API contract tests
    ├── unit/                                   # Isolated logic & algorithm tests
    ├── fixtures/                               # Test data & mock payloads
    └── testing_guide.md                        # Runner setup & Gherkin tag execution guide
```

---

## 3. Bootstrapping a New Project

Follow these steps when starting a new project from this template:

### Step 1: Initialize Living Specifications
1. **Functional Scope:** Edit [`specs/app_specification/functional/overview.md`](specs/app_specification/functional/overview.md) with your project mission, actors, and scope boundaries.
2. **Domain Glossary:** Add core business terminology to [`specs/app_specification/functional/glossary.md`](specs/app_specification/functional/glossary.md).
3. **Workflows:** Document key interaction journeys in [`specs/app_specification/functional/workflows.md`](specs/app_specification/functional/workflows.md).
4. **Technical Architecture:** Define target components and topology in [`specs/app_specification/technical/architecture.md`](specs/app_specification/technical/architecture.md).
5. **Data Model:** Outline core entities and relationships in [`specs/app_specification/technical/data_model.md`](specs/app_specification/technical/data_model.md).

### Step 2: Activate Relevant Technology Conventions
Browse [`specs/conventions/catalog/`](specs/conventions/catalog/) for pre-configured conventions:
- **Frontend React:** Copy or link files from `specs/conventions/catalog/frontend/react/` into `specs/conventions/`.
- **Frontend Angular:** Copy or link files from `specs/conventions/catalog/frontend/angular/` into `specs/conventions/`.
- **Backend Python:** Copy or link files from `specs/conventions/catalog/backend/python/` into `specs/conventions/`.
- **Data Processing Python:** Copy or link files from `specs/conventions/catalog/data_processing/python/` into `specs/conventions/`.
- **Custom / Other Stacks:** Create new convention files in `specs/conventions/` following the existing format.

Declare the active convention paths in [`AGENTS.md`](AGENTS.md) Section 3 so AI assistants consult them automatically.

### Step 3: Scaffold Test Suites
Review [`tests/testing_guide.md`](tests/testing_guide.md) and set up your test runners:
- Initialize dependencies (`package.json`, `pyproject.toml`, or relevant manifest).
- Ensure runners support tag filtering (`@e2e`, `@integration`, `@unit`).

### Step 4: Directory Hygiene (`.gitkeep` Lifecycle)
Directories in `specs/` and `tests/` contain `.gitkeep` files so empty folders are tracked in Git.
> **Rule:** As soon as you add actual files to a directory, **delete its `.gitkeep` file** to keep the Git history clean.

### Step 5: Update the License
This template does not impose a license. If your project is open source or requires an internal copyright notice, update the `LICENSE` file at the root.

---

## 4. AI Assistant & Tooling Setup

This template is configured to work with any AI coding assistant (Kilo, Claude Code, Gemini CLI, Cursor, Copilot, ChatGPT).

### Spec Kit CLI Setup
If you use [Spec Kit](https://github.com/specifyapp/cli) for automated specification commands:
1. Install Spec Kit CLI according to your environment.
2. Initialize Spec Kit in the repository root.
3. Configure Spec Kit's constitution pointer to target the canonical constitution by creating `.specify/memory/constitution.md`:
   ```markdown
   # Architectural Constitution
   The Architectural Constitution is centralized in:
   👉 [`specs/constitution.md`](../../specs/constitution.md)
   ```

### Claude Code Setup
If using Claude Code, create a lightweight pointer file `CLAUDE.md` in the project root:
```markdown
# CLAUDE.md
See [AGENTS.md](AGENTS.md) for all architecture, conventions, and workflow rules. Read that file; nothing is duplicated here.
```

### Gemini CLI Setup
If using Gemini CLI, create a lightweight pointer file `GEMINI.md` in the project root:
```markdown
# GEMINI.md
See [AGENTS.md](AGENTS.md) for all architecture, conventions, and workflow rules. Read that file; nothing is duplicated here.
```

### Custom Agent Skills
To equip AI assistants with domain-specific skills:
1. Create a folder: `specs/skills/<skill-name>/`
2. Add a `SKILL.md` file following standard skill syntax (YAML frontmatter + Markdown instructions).
3. AI assistants reading [`AGENTS.md`](AGENTS.md) will inspect and execute these skills when tasks match their description.

---

## 5. Feature Delivery Lifecycle

Feature delivery follows the 6-phase SDD lifecycle detailed in [`specs/process.md`](specs/process.md):

1. **Backlog Registration:** Add feature to [`specs/features/features_state.md`](specs/features/features_state.md) with status `todo`.
2. **Specification:**
   - Author feature spec in `specs/features/<feature-name>/spec.md`.
   - Add EARS rules to `specs/validation_and_testing/rules/` (`[GHERKIN]`).
   - Add Gherkin scenarios to `specs/validation_and_testing/gherkin_scenarios/` with `@REG-XX` and layer tags (`@e2e`, `@integration`, `@unit`).
3. **Planning:** Write technical plan in `specs/features/<feature-name>/plan.md` checking active conventions and architectural contracts.
4. **Tasks:** Break down sequential tasks in `specs/features/<feature-name>/tasks.md`.
5. **Implementation:** Write code and zero-stub test step definitions strictly following active conventions.
6. **Verification & Promotion:**
   - Run the automated test suite (must pass 100% green).
   - Promote EARS rules from `[GHERKIN]` to `[IMPLEMENTED]`.
   - Update `specs/features/features_state.md` to `implemented` or `done`.
   - If domain models evolved during implementation, update `specs/app_specification/`.
