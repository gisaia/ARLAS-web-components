# Architecture Decision Records (ADR) Log

This log records significant, one-off, hard-to-reverse architectural and technical decisions.

---

## 1. ADR Template

When recording a new architectural decision, create a file named `NNNN-<short-title>.md` (e.g. `0001-postgresql-persistence.md`) in this directory using this template:

```markdown
# NNNN: [Title of Decision]

- **Date:** YYYY-MM-DD
- **Status:** proposed | accepted | superseded by NNNN

## Context
What problem or context prompted this decision? What constraints or alternatives were evaluated?

## Decision
What specific technology, architectural pattern, or standard was chosen?

## Consequences
What are the positive and negative tradeoffs? What does this choice make easier or harder going forward?
```

---

## 2. Decision Log

| Number | Date | Title | Status | Link |
| :---: | :---: | :--- | :---: | :--- |
| 0001 | 2026-12-02 | Reactive Local State Management with Angular Signals | proposed | [0001-angular-signals-local-state.md](0001-angular-signals-local-state.md) |
| 0002 | 2026-12-02 | Swipe Mode Based on Headless `maplibre-gl-swipe` | proposed | [0002-headless-maplibre-gl-swipe.md](0002-headless-maplibre-gl-swipe.md) |
