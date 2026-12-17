# Angular Services & Dependency Injection Conventions

This catalog convention applies to Angular services and dependency injection.

---

## 1. Service Architecture

- **Root Provision:** Services that manage application-wide data or communication must declare `@Injectable({ providedIn: 'root' })`.
- **Feature Scope:** Services tied to a specific component lifecycle or route branch must be provided at the route or component provider level.
- **Modern DI:** Use the `inject()` function for dependency injection in constructors and property initializers rather than constructor parameter lists.

---

## 2. HTTP & Data Access

- Encapsulate all backend API communication inside dedicated service classes. Components must never make direct `HttpClient` calls.
- Use RxJS `pipe()` operations (`map`, `catchError`, `tap`) for data transformation and error interception inside services.
