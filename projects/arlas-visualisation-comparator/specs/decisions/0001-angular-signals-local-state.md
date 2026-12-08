# 0001: Reactive Local State Management with Angular Signals

- **Date:** 2026-12-02
- **Status:** proposed

## Context

The comparison view runs full-screen in a standalone manner, agnostic of the calling application (FR-01). It orchestrates numerous interdependent synchronous derivations (item groups per panel, union and retention/recalculation of visualisations, time range calculation computed exclusively from items rendered on the map, incompatibility and error badges, Comparison State export) and targets Angular 21 with *zoneless* compatibility. Evaluated alternatives included an external global store (such as NgRx) or shared services based on RxJS `BehaviorSubject`.

## Decision

Manage the entire session state in a local store built on native Angular *Signals*, provided at the view's root container level (with a lifecycle strictly bounded by opening and closing the session), without any external state management dependency.

## Consequences

- **Positive:** Complete isolation between successive openings with no risk of unintended state persistence; fine-grained reactivity compatible with `OnPush` and *zoneless* change detection; direct unit testability without a DOM.
- **Negative / Tradeoffs:** State is discarded when the view closes (any persistence by the host application must go explicitly through the Comparison State export contract), and structuring deterministic state transitions relies on the store's internal discipline rather than an enforced external framework.
