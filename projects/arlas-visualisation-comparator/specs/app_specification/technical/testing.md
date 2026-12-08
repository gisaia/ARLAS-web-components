# 1. Testability Principles

**WebGL-free CI tests**: MapLibre and the swipe tool are isolated behind interfaces so they can be simulated in memory. CI thus verifies synchronisation, layers, opacity, Mercator projection, and swipe without a GPU or browser.  
**DOM-free unit tests**: The store (zoneless) and all domain logic (auto-assignment, UTC dates, union, view updates) are validated through fast, isolated tests.  
**Import/export reliability**: The saved state is validated by JSON schema, handles degraded cases without blocking, and guarantees an identical round-trip (export → import → re-export).  
**End-to-end tests**: Integration tests and a short smoke suite on a real browser validate multi-panel rendering, swipe handle dragging, and acceptance criteria.

---
