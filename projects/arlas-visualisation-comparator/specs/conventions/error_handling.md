# Error Handling & Resilience Conventions

This document defines standards for handling exceptions, operational errors, and resilience across components.

---

## 1. Explicit Error Hierarchy

- **Domain-Specific Errors:** Core business errors must be modeled explicitly (e.g. `NotFoundError`, `ValidationFailedError`, `ConflictError`).
- **Context Preservation:** When catching and transforming exceptions, always retain the original underlying cause and contextual parameters (e.g. entity ID, input payload).

---

## 2. Prohibited Practices

- **No Silent Swallowing:** Catching errors and ignoring them (e.g. empty catch block or `except Exception: pass`) is strictly prohibited.
- **No Vague Messages:** Error descriptions such as "Something went wrong" or "Operation failed" without specific diagnostic context are unacceptable.
- **No Leaking Internals:** External API consumers must receive structured, user-safe error objects; internal stack traces or database errors must not be exposed to external clients.

---

## 3. Boundary Error Handling Pattern

```text
  [External Call / Input]
             │
             ▼
      [Validate Input] ──(Invalid)──▶ Raise ValidationError with fields
             │
             ▼
      [Execute Logic]  ──(Domain Failure)──▶ Raise TypedDomainError
             │
             ▼
     [Gateway / Controller] ──▶ Translate TypedDomainError to standard HTTP/Exit code
```
