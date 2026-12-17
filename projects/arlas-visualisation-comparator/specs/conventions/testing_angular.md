# Angular Testing Conventions

This catalog convention applies to Angular component and service testing.

---

## 1. Test Harness & Framework

- **Test Runners:** Vitest, Jest, or Karma.
- **Component Harnesses:** Use Angular CDK Component Harnesses where available to query and interact with components in a stable, decoupled manner.

---

## 2. Testing Principles

- **Isolated Service Tests:** Test services without `TestBed` when possible by instantiating the service directly and passing mock dependencies.
- **Component DOM Verification:** Verify rendered DOM elements and emitted events rather than inspecting component private fields.
- **Zero-Stub Enforcement:** Every test must assert observable DOM states or emitted signal values.
