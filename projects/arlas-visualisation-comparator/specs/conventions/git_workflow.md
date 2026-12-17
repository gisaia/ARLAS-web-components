# Git Workflow & Commit Conventions

This document establishes version control practices, branch management, and commit message formats.

---

## 1. Branching Strategy

- **Default Branch (`main`):** Production-ready, always passing automated tests. Direct commits are restricted.
- **Feature Branches (`feat/<feature-slug>`):** Isolated branch for developing a specific feature epic.
- **Bugfix Branches (`fix/<issue-slug>`):** Targeted branch resolving a defect.
- **Housekeeping Branches (`chore/<task-slug>`):** Upgrades, tooling, or documentation refactoring.

---

## 2. Conventional Commit Standards

All commit messages must follow the [Conventional Commits](https://www.conventionalcommits.org/) format:

```text
<type>(<scope>): <short imperative summary>

[optional body explaining why the change was made]

[optional footer(s) for issue references or breaking changes]
```

### Allowed Types
- **`feat`**: A new functional capability or user-facing feature.
- **`fix`**: A bug fix.
- **`test`**: Adding missing tests or correcting existing tests.
- **`refactor`**: Code changes that neither fix a bug nor add a feature.
- **`docs`**: Documentation updates or additions only.
- **`chore`**: Maintenance, dependency updates, or build configuration.
- **`ci`**: CI/CD pipeline configuration changes.

---

## 3. Pull Request & Merge Discipline

1. **Pre-Merge Validation:** The full automated test suite, linting, and type-checks must pass green.
2. **Review Gate:** Code changes must be reviewed against `specs/constitution.md` and the relevant feature spec.
3. **Clean History:** Avoid merge commits with clutter; rebase on `main` before merging or squash feature branches when appropriate.
