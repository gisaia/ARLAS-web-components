# Code Style & Quality Standards

This document defines language-agnostic standards for readability, structure, and simplicity.

---

## 1. Core Principles

- **Simplicity Over Cleverness:** Write code that is straightforward to read and debug. Avoid obscure language features or dense single-line expressions.
- **Guard Clauses & Early Returns:** Check preconditions, invalid parameters, and edge cases at the top of functions. Return or raise immediately to avoid deeply nested conditionals.
- **Single Responsibility:** Each function, class, or module must perform exactly one conceptual task well. If a function requires comments dividing multiple phases, decompose it into smaller helper functions.

---

## 2. Naming Conventions

- **Intention-Revealing:** Identifiers must clearly describe what a variable holds or what a function does. Avoid abbreviations (`usr`, `ctx_b`, `tmp_calc`).
- **Boolean Variables:** Prefix boolean names with helping verbs (`isValid`, `hasPermission`, `isCompleted`).
- **Domain Consistency:** Use the exact terminology defined in `specs/app_specification/functional/glossary.md`.

---

## 3. Formatting & Linting

- All code formatting must be enforced by automated tools (e.g. Prettier, Ruff, ESLint) integrated into CI.
- Never commit commented-out dead code. Rely on Git history for recovery.
- Keep comments focused on **why** non-obvious logic was implemented, not **what** the code is doing.
